import assert from "node:assert/strict";
import test from "node:test";
import { hasMatchingApplication } from "../src/applicationDetails.ts";

const draft = { company: "Fictional Kite", role: "Lab Tester", date: "2026-12-28" };

test("matches the same application even after a status change", () => {
  const existing = { ...draft, status: "Interview", company: "Fictional   KITE" };
  assert.ok(hasMatchingApplication([existing], { ...draft, role: " lab  tester " }));
});

test("each field must match the same record", () => {
  const others = [
    { ...draft, company: "Fictional Reef" },
    { ...draft, role: "Senior Lab Tester" },
    { ...draft, date: "2026-12-27" },
  ];
  assert.equal(hasMatchingApplication(others, draft), false);
  assert.ok(hasMatchingApplication([...others, draft], draft));
  assert.equal(hasMatchingApplication([], draft), false);
});
