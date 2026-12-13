import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { compareReportsForFusion } from "@/lib/gemini";
import {
  PayloadTooLargeError,
  RateLimitError,
  ValidationError,
  toSafeErrorPayload,
} from "@/lib/errors";
import {
  checkRateLimit,
  getClientKey,
  readJsonWithByteLimit,
  safeLogError,
} from "@/lib/security";

const RequestSchema = z.object({
  reports: z
    .array(
      z.object({
        id: z.string().max(40),
        title: z.string().max(200),
        category: z.string().max(80),
        urgency: z.enum(["CRITICAL", "HIGH", "MODERATE", "LOW"]),
        locationLabel: z.string().max(240),
        createdAt: z.string().max(60),
        rawDescription: z.string().max(4000),
        userClaims: z.array(z.string().max(500)).max(20),
        observableEvidence: z.array(z.string().max(500)).max(20),
      })
    )
    .min(2, "Select at least two reports to run Incident Fusion.")
    .max(6),
});

export async function POST(req: NextRequest) {
  try {
    const clientKey = `fusion:${getClientKey(req.headers)}`;
    const rate = checkRateLimit(clientKey, { limit: 20, windowMs: 60_000 });
    if (!rate.allowed) {
      throw new RateLimitError(
        "Too many fusion requests. Please wait a minute and retry."
      );
    }

    const bodyResult = await readJsonWithByteLimit(req, 2 * 1024 * 1024);
    if (!bodyResult.ok) {
      if (bodyResult.reason === "too_large") {
        throw new PayloadTooLargeError(
          "Fusion payload exceeds the 2 MB request limit."
        );
      }
      throw new ValidationError("Malformed JSON request body.");
    }
    const parsed = RequestSchema.safeParse(bodyResult.data);
    if (!parsed.success) {
      throw new ValidationError("Select at least 2 valid reports to compare.");
    }

    const result = await compareReportsForFusion(parsed.data.reports);
    return NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    safeLogError("api.fusion", err);
    const safe = toSafeErrorPayload(err);
    return NextResponse.json(safe.body, {
      status: safe.status,
      headers: { ...safe.headers, "Cache-Control": "no-store" },
    });
  }
}
