import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeEmergency } from "@/lib/gemini";
import {
  MAX_MEDIA_BYTES,
  checkRateLimit,
  estimateBase64Bytes,
  getClientKey,
  isAllowedMediaMimeType,
  safeLogError,
} from "@/lib/security";

const RequestSchema = z.object({
  description: z.string().max(4000).default(""),
  locationLabel: z.string().max(240).optional(),
  language: z.string().max(40).optional(),
  modalities: z
    .array(z.enum(["text", "image", "screenshot", "audio"]))
    .default(["text"]),
  mediaParts: z
    .array(
      z.object({
        mimeType: z.string().max(100),
        data: z.string().max(10_000_000),
      })
    )
    .max(6)
    .optional(),
});

export async function POST(req: NextRequest) {
  const clientKey = `analyze:${getClientKey(req.headers)}`;
  const rate = checkRateLimit(clientKey, { limit: 20, windowMs: 60_000 });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many analysis requests. Please wait a minute or call 112 directly if urgent." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  try {
    const json = await req.json();
    const parsed = RequestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid report payload", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    for (const part of parsed.data.mediaParts ?? []) {
      if (!isAllowedMediaMimeType(part.mimeType)) {
        return NextResponse.json(
          { error: `Unsupported media type: ${part.mimeType}` },
          { status: 400 }
        );
      }
      if (estimateBase64Bytes(part.data) > MAX_MEDIA_BYTES) {
        return NextResponse.json(
          { error: "Attached media file exceeds the 4 MB limit." },
          { status: 400 }
        );
      }
    }

    if (!parsed.data.description.trim() && !(parsed.data.mediaParts?.length)) {
      return NextResponse.json(
        { error: "Please provide a description or attach at least one image or audio file." },
        { status: 400 }
      );
    }

    const result = await analyzeEmergency(parsed.data);
    return NextResponse.json(result);
  } catch (err) {
    safeLogError("api.analyze", err);
    return NextResponse.json(
      { error: "Failed to analyze emergency report. Please call 112 directly if urgent." },
      { status: 500 }
    );
  }
}
