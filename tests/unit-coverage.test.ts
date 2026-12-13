import test from "node:test";
import assert from "node:assert/strict";
import {
  VERIFIED_RESOURCES,
  getResourceById,
  getResourcesByIds,
} from "../src/lib/resources.ts";
import { SEED_INCIDENTS } from "../src/lib/seed-data.ts";
import {
  AnalyzeOutputSchema,
  FusionOutputSchema,
  buildDeterministicAnalysis,
  getGeminiModel,
  hasGeminiKey,
} from "../src/lib/gemini.ts";

test("resources lookup returns official Indian helplines and fallback", () => {
  assert.equal(VERIFIED_RESOURCES.length, 6);
  const er = getResourceById("er-112");
  assert.equal(er?.number, "112");
  assert.equal(getResourceById("does-not-exist"), undefined);
  const matched = getResourcesByIds(["fire-101", "med-108"]);
  assert.equal(matched.length, 2);
  const fallback = getResourcesByIds(["unknown-id"]);
  assert.equal(fallback.length, 2);
  assert.equal(fallback[0].number, "112");
});

test("seed incidents maintain strict evidence separation", () => {
  assert.ok(SEED_INCIDENTS.length >= 4);
  for (const inc of SEED_INCIDENTS) {
    assert.ok(inc.userClaims.length >= 1, `${inc.id} missing userClaims`);
    assert.ok(
      inc.observableEvidence.length >= 1,
      `${inc.id} missing observableEvidence`
    );
    assert.ok(inc.aiInference.length >= 1, `${inc.id} missing aiInference`);
    assert.ok(
      inc.missingInformation.length >= 1,
      `${inc.id} missing missingInformation`
    );
    assert.equal(inc.isSimulatedData, true);
  }
});

test("buildDeterministicAnalysis covers fire, medical, road, flood, safety, and general", () => {
  const cases = [
    { desc: "Heavy black smoke and flame on 3rd floor, 2 trapped", cat: "Fire & Smoke", urg: "CRITICAL" },
    { desc: "Patient collapsed unconscious with chest pain and bleeding", cat: "Medical Emergency", urg: "CRITICAL" },
    { desc: "Scooter crash collision on highway, rider cannot move", cat: "Road Accident", urg: "CRITICAL" },
    { desc: "Road bike accident, minor injury", cat: "Road Accident", urg: "HIGH" },
    { desc: "Flood waterlog near clinic after heavy rain", cat: "Flood / Weather", urg: "MODERATE" },
    { desc: "Threat and harassment reported near bus stop", cat: "Personal Safety", urg: "HIGH" },
    { desc: "Unusual noise reported near warehouse", cat: "General Safety", urg: "MODERATE" },
  ];

  for (const c of cases) {
    const out = buildDeterministicAnalysis({
      description: c.desc,
      locationLabel: "Test Junction",
      language: "English",
      modalities: ["text", "image", "audio"],
    });
    assert.equal(out.analysisMode, "simulated_fallback");
    assert.equal(out.category, c.cat);
    assert.equal(out.urgency, c.urg);
    assert.ok(out.voiceTranscript);
    const parsed = AnalyzeOutputSchema.safeParse(out);
    assert.equal(parsed.success, true, `Schema failed for ${c.cat}`);
  }
});

test("buildDeterministicAnalysis handles blank location and text-only input", () => {
  const out = buildDeterministicAnalysis({
    description: "",
    modalities: ["text"],
  });
  assert.equal(out.analysisMode, "simulated_fallback");
  assert.equal(out.voiceTranscript, undefined);
  assert.ok(out.missingInformation.some((m) => m.includes("Exact street address")));
});

test("FusionOutputSchema validates structured comparison payload", () => {
  const parsed = FusionOutputSchema.safeParse({
    unifiedTitle: "Correlated smoke reports",
    unifiedCategory: "Fire & Smoke",
    urgency: "CRITICAL",
    urgencyRationale: "Unconfirmed trapped workers",
    summary: "Two reports describe dark smoke in the same block.",
    commonClaims: ["Dark smoke visible"],
    contradictions: ["3rd floor vs rear AC unit"],
    missingInformation: ["Headcount confirmation"],
    correlationNote: "Correlation is not independent verification.",
    recommendedActions: [
      { title: "Call 112", detail: "Relay both locations", priority: "IMMEDIATE" },
    ],
    dispatcherScript: "Two correlated smoke reports at 12th Main. Please inspect both.",
  });
  assert.equal(parsed.success, true);
});

test("Gemini config helpers return safe values", () => {
  assert.equal(typeof hasGeminiKey(), "boolean");
  assert.ok(getGeminiModel().length > 0);
});
