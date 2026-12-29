import assert from "node:assert/strict";
import test from "node:test";
import { GAP, STRIP, foldStack } from "./foldStack.js";

test("cards rest one strip apart when they fit the window", () => {
  const { rests, tops } = foldStack([675, 453, 409], 900);
  assert.deepEqual(tops, rests);
  assert.equal(tops[1] - tops[0], STRIP);
});

test("a card taller than the window only holds once its end is visible", () => {
  const { rests, tops } = foldStack([787, 500, 454], 768);
  assert.ok(tops[0] < rests[0]);
  assert.ok(tops[0] + 787 < 768);
});

test("margins keep the normal gap and let the whole stack leave together", () => {
  const heights = [675, 453, 409];
  const { tops, below, above } = foldStack(heights, 900);
  for (let i = 0; i < 2; i++) assert.equal(below[i] + above[i + 1], GAP);
  const leavesAt = heights.map((height, i) => tops[i] + height + below[i]);
  assert.equal(new Set(leavesAt).size, 1);
});
