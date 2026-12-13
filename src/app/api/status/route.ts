import { NextResponse } from "next/server";
import { getGeminiModel, hasGeminiKey } from "@/lib/gemini";

export async function GET() {
  return NextResponse.json({
    geminiConfigured: hasGeminiKey(),
    model: hasGeminiKey() ? getGeminiModel() : "deterministic-fallback",
    timestamp: new Date().toISOString(),
  });
}
