import test from "node:test";
import assert from "node:assert/strict";
import { shouldShow } from "./announcement.js";

test("shown once, then only returns for new content", () => {
  assert.equal(shouldShow(1, null), true);
  assert.equal(shouldShow(1, 1), false);
  assert.equal(shouldShow(2, 1), true);
  assert.equal(shouldShow(null, null), false);
});
