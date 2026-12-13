import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { compareReportsForFusion } from "@/lib/gemini";
import {
  checkRateLimit,
  getClientKey,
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
  const clientKey = `fusion:${getClientKey(req.headers)}`;
  const rate = checkRateLimit(clientKey, { limit: 20, windowMs: 60_000 });
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many fusion requests. Please wait a minute and retry." },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  try {
    const json = await req.json();
    const parsed = RequestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Select at least 2 valid reports to compare." },
        { status: 400 }
      );
    }
    const result = await compareReportsForFusion(parsed.data.reports);
    return NextResponse.json(result);
  } catch (err) {
    safeLogError("api.fusion", err);
    return NextResponse.json(
      { error: "Incident Fusion comparison failed." },
      { status: 500 }
    );
  }
}
