import test from "node:test";
import assert from "node:assert/strict";
import { filterCompanies } from "./companySearch.js";

const list = [
  { name: "Example Bakery (Pty) Ltd", number: "0000/000001/07" },
  { name: "Sample Solar Ltd", number: "0000/000002/07" },
];
const names = (query) => filterCompanies(list, query).map((company) => company.name);

test("matches name or number, ignoring case and outer spaces", () => {
  assert.deepEqual(names("  BAKERY "), ["Example Bakery (Pty) Ltd"]);
  assert.deepEqual(names("000002"), ["Sample Solar Ltd"]);
});

test("needs two characters, and treats symbols as plain text", () => {
  assert.deepEqual(names("a"), []);
  assert.deepEqual(names("   "), []);
  assert.deepEqual(names("(p"), ["Example Bakery (Pty) Ltd"]);
  assert.deepEqual(names("zzz"), []);
});
