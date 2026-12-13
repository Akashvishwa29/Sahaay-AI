import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { analyzeEmergency } from "@/lib/gemini";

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
    const json = await req.json();
    const parsed = RequestSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid report payload", details: parsed.error.flatten() },
        { status: 400 }
      );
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
    console.error("/api/analyze error:", err);
    return NextResponse.json(
      { error: "Failed to analyze emergency report. Please call 112 directly if urgent." },
      { status: 500 }
    );
  }
}
