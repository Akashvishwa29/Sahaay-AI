import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { compareReportsForFusion } from "@/lib/gemini";

const RequestSchema = z.object({
  reports: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        category: z.string(),
        urgency: z.enum(["CRITICAL", "HIGH", "MODERATE", "LOW"]),
        locationLabel: z.string(),
        createdAt: z.string(),
        rawDescription: z.string(),
        userClaims: z.array(z.string()),
        observableEvidence: z.array(z.string()),
      })
    )
    .min(2, "Select at least two reports to run Incident Fusion.")
    .max(6),
});

export async function POST(req: NextRequest) {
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
    console.error("/api/fusion error:", err);
    return NextResponse.json(
      { error: "Incident Fusion comparison failed." },
      { status: 500 }
    );
  }
}
