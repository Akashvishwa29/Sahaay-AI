import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE = "http://localhost:3000";

test("verified emergency resources file contains all official Indian numbers", () => {
  const src = fs.readFileSync(
    path.join(process.cwd(), "src/lib/resources.ts"),
    "utf8"
  );
  for (const num of ["112", "108", "101", "100", "1078", "1091"]) {
    assert.match(src, new RegExp(`number:\\s*"${num}"`), `Missing official helpline ${num}`);
  }
});

test("all primary SSR routes return HTTP 200", async () => {
  for (const route of [
    "/",
    "/dashboard",
    "/report",
    "/fusion",
    "/incidents/INC-2401",
  ]) {
    const res = await fetch(`${BASE}${route}`);
    assert.equal(res.status, 200, `Expected 200 for ${route}`);
    const html = await res.text();
    assert.ok(html.length > 500, `Expected non-empty HTML for ${route}`);
  }
});

test("GET /api/status reports Gemini configuration without leaking key", async () => {
  const res = await fetch(`${BASE}/api/status`);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.doesNotMatch(text, /AQ\.Ab8|GEMINI_API_KEY=/);
  const data = JSON.parse(text);
  assert.equal(typeof data.geminiConfigured, "boolean");
  assert.equal(typeof data.model, "string");
});

test("POST /api/analyze rejects empty payload with 400", async () => {
  const res = await fetch(`${BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description: "", modalities: ["text"] }),
  });
  assert.equal(res.status, 400);
});

test("POST /api/analyze returns evidence-separated triage report for English", async () => {
  const res = await fetch(`${BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      description:
        "Heavy dark smoke from a 3rd-floor commercial window near Indiranagar metro. People are evacuating.",
      locationLabel: "Indiranagar Metro",
      language: "English",
      modalities: ["text"],
    }),
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.title);
  assert.ok(["CRITICAL", "HIGH", "MODERATE", "LOW"].includes(data.urgency));
  assert.ok(Array.isArray(data.userClaims) && data.userClaims.length >= 1);
  assert.ok(Array.isArray(data.observableEvidence) && data.observableEvidence.length >= 1);
  assert.ok(Array.isArray(data.aiInference) && data.aiInference.length >= 1);
  assert.ok(Array.isArray(data.missingInformation) && data.missingInformation.length >= 1);
  assert.ok(typeof data.dispatcherScript === "string" && data.dispatcherScript.length > 15);
  assert.ok(["live_gemini", "simulated_fallback"].includes(data.analysisMode));
});

test("POST /api/fusion rejects fewer than 2 reports with 400", async () => {
  const res = await fetch(`${BASE}/api/fusion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      reports: [{ id: "INC-2401" }],
    }),
  });
  assert.equal(res.status, 400);
});

test("POST /api/fusion compares two reports and preserves correlation disclaimer", async () => {
  const res = await fetch(`${BASE}/api/fusion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      reports: [
        {
          id: "INC-2401",
          title: "Smoke 3rd floor",
          category: "Fire & Smoke",
          urgency: "CRITICAL",
          locationLabel: "Indiranagar 12th Main",
          createdAt: "2026-12-13T09:12:00.000Z",
          rawDescription: "Dark smoke from 3rd floor window above pharmacy.",
          userClaims: ["Two workers may be inside"],
          observableEvidence: ["Dark smoke visible"],
        },
        {
          id: "INC-2404",
          title: "Smoke rear alley",
          category: "Fire & Smoke",
          urgency: "HIGH",
          locationLabel: "Indiranagar East Alley",
          createdAt: "2026-12-13T09:16:00.000Z",
          rawDescription: "Grey smoke drifting near outdoor AC unit in rear alley.",
          userClaims: ["Popping sound heard near AC"],
          observableEvidence: ["Smoke in east alley"],
        },
      ],
    }),
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.ok(data.unifiedTitle);
  assert.ok(Array.isArray(data.commonClaims));
  assert.ok(Array.isArray(data.contradictions));
  assert.ok(typeof data.correlationNote === "string" && data.correlationNote.length > 0);
  assert.deepEqual(data.sourceIds, ["INC-2401", "INC-2404"]);
});
