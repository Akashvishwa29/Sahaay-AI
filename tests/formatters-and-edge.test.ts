import test from "node:test";
import assert from "node:assert/strict";
import { safeHref } from "../src/lib/security.ts";
import {
  buildMergedIncident,
  formatReportSummary,
  formatTimer,
  measureScriptReadTime,
} from "../src/lib/formatters.ts";
import { SEED_INCIDENTS } from "../src/lib/seed-data.ts";
import { VERIFIED_RESOURCES } from "../src/lib/resources.ts";

test("safeHref allows https and tel links and rejects dangerous schemes", () => {
  assert.equal(safeHref("https://112.gov.in"), "https://112.gov.in");
  assert.equal(safeHref("tel:112"), "tel:112");
  assert.equal(safeHref("javascript:alert(1)"), "#");
  assert.equal(safeHref("data:text/html,<script>alert(1)</script>"), "#");
  assert.equal(safeHref("http://insecure.example"), "#");
});

test("formatReportSummary produces clean shareable plain-text output", () => {
  const inc = SEED_INCIDENTS[0];
  const text = formatReportSummary(inc, "Dispatch 101 and 108 to 12th Main.");
  assert.match(text, /Sahaay AI Emergency Report — INC-2401/);
  assert.match(text, /Dispatcher Script \(112\):/);
  assert.match(text, /Dispatch 101 and 108/);
});

test("formatTimer and measureScriptReadTime handle edge cases cleanly", () => {
  assert.equal(formatTimer(0), "00:00");
  assert.equal(formatTimer(-5), "00:00");
  assert.equal(formatTimer(65), "01:05");
  assert.deepEqual(measureScriptReadTime(""), { wordCount: 0, estSeconds: 8 });
  const measured = measureScriptReadTime(
    "Emergency at 12th Main smoke from third floor requesting fire and ambulance immediately"
  );
  assert.equal(measured.wordCount, 13);
  assert.ok(measured.estSeconds >= 8);
});

test("buildMergedIncident preserves source report IDs, raw text, and evidence", () => {
  const [a, b] = [SEED_INCIDENTS[0], SEED_INCIDENTS[3]];
  const merged = buildMergedIncident(
    "INC-9999",
    {
      unifiedTitle: "Fused Smoke Incident",
      unifiedCategory: "Fire & Smoke",
      urgency: "CRITICAL",
      urgencyRationale: "Highest severity preserved",
      summary: "Two correlated reports.",
      commonClaims: ["Smoke visible near 12th Main"],
      contradictions: ["3rd floor vs rear AC unit"],
      missingInformation: ["Headcount"],
      correlationNote: "Correlation is NOT independent verification.",
      recommendedActions: [
        { title: "Inspect both", detail: "Check facade and alley", priority: "IMMEDIATE" },
      ],
      dispatcherScript: "Inspect both locations on 12th Main.",
      analysisMode: "simulated_fallback",
      sourceIds: [a.id, b.id],
    },
    [a, b]
  );
  assert.equal(merged.id, "INC-9999");
  assert.deepEqual(merged.fusedFromIds, [a.id, b.id]);
  assert.ok(merged.rawDescription.includes(`[${a.id}]`));
  assert.ok(merged.rawDescription.includes(`[${b.id}]`));
  assert.equal(merged.evidenceItems.length, a.evidenceItems.length + b.evidenceItems.length);
  assert.ok(merged.contradictions?.length === 1);
});

test("every verified emergency resource defines geographic coverage applicability", () => {
  for (const res of VERIFIED_RESOURCES) {
    assert.ok(res.coverage && res.coverage.length > 0, `Missing coverage for ${res.id}`);
    assert.equal(safeHref(res.sourceUrl), res.sourceUrl);
  }
});
