import assert from "node:assert/strict";
import test from "node:test";
import { applicationsCsv } from "../src/applicationCsv.ts";

const row = {
  id: 42,
  company: "Lunar Finch",
  role: "Tester",
  date: "2026-11-03",
  status: "Offer",
};
const header = "Company,Role,Date applied,Status\r\n";

test("exports only dashboard fields in list order, including repeated applications", () => {
  assert.equal(applicationsCsv([]), header);
  assert.equal(
    applicationsCsv([row, { ...row, id: 43, status: "Rejected" }]),
    header +
      '"Lunar Finch","Tester","2026-11-03","Offer"\r\n' +
      '"Lunar Finch","Tester","2026-11-03","Rejected"\r\n'
  );
});

test("preserves Unicode, commas, quotes and line breaks in a single field", () => {
  const entry = { ...row, company: 'Café "Luna", Ltd', role: "Design\r\nIntern" };
  assert.equal(
    applicationsCsv([entry]),
    header + '"Café ""Luna"", Ltd","Design\r\nIntern","2026-11-03","Offer"\r\n'
  );
});

test("prefixes formula-like input in both company and role", () => {
  for (const input of ["=1+1", "+2", "-3", "@sum", "\t=4", " \r\n+5", "＝6"]) {
    const csv = applicationsCsv([{ ...row, company: input, role: input }]);
    const cell = `"'${input}"`;
    assert.equal(csv, header + `${cell},${cell},"2026-11-03","Offer"\r\n`);
  }
});
