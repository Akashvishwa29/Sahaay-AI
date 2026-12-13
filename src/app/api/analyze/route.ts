import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeEmergency } from "@/lib/gemini";
import {
  PayloadTooLargeError,
  RateLimitError,
  ValidationError,
  toSafeErrorPayload,
} from "@/lib/errors";
import {
  MAX_TOTAL_MEDIA_BYTES,
  checkRateLimit,
  estimateBase64Bytes,
  getClientKey,
  isAllowedMediaMimeType,
  readJsonWithByteLimit,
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
  try {
    const clientKey = `analyze:${getClientKey(req.headers)}`;
    const rate = checkRateLimit(clientKey, { limit: 20, windowMs: 60_000 });
    if (!rate.allowed) {
      throw new RateLimitError(
        "Too many analysis requests. Please wait a minute or call 112 directly if urgent."
      );
    }

    const bodyResult = await readJsonWithByteLimit(req, 12 * 1024 * 1024);
    if (!bodyResult.ok) {
      if (bodyResult.reason === "too_large") {
        throw new PayloadTooLargeError(
          "Report payload exceeds the 12 MB request limit."
        );
      }
      throw new ValidationError("Malformed JSON request body.");
    }
    const parsed = RequestSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      throw new ValidationError("Invalid report payload.");
    }

    let totalMediaBytes = 0;
    for (const part of parsed.data.mediaParts ?? []) {
      if (!isAllowedMediaMimeType(part.mimeType)) {
        throw new ValidationError(`Unsupported media type: ${part.mimeType}`);
      }
      const partBytes = estimateBase64Bytes(part.data);
      totalMediaBytes += partBytes;
      if (totalMediaBytes > MAX_TOTAL_MEDIA_BYTES) {
        throw new ValidationError(
          "Combined media attachments exceed the 3 MB limit."
        );
      }
    }

    if (!parsed.data.description.trim() && !(parsed.data.mediaParts?.length)) {
      throw new ValidationError(
        "Please provide a description or attach at least one image or audio file."
      );
    }

    const result = await analyzeEmergency(parsed.data);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    safeLogError("api.analyze", err);
    const safe = toSafeErrorPayload(err);
    return NextResponse.json(safe.body, {
      status: safe.status,
      headers: { ...safe.headers, "Cache-Control": "no-store" },
    });
  }
}
