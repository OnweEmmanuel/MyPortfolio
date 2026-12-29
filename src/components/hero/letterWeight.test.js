import test from "node:test";
import assert from "node:assert/strict";
import { letterWeight } from "./letterWeight.js";
import { editorSnippets } from "../../data.js";

test("letters go from 600 to 900 as the cursor gets closer", () => {
  assert.equal(letterWeight(0, 200), 900);
  assert.equal(letterWeight(100, 200), 750);
  assert.equal(letterWeight(200, 200), 600);
  assert.equal(letterWeight(999, 200), 600);
});

test("the hero code tab shows the real function", () => {
  const shown = editorSnippets
    .find((snippet) => snippet.file === "letterWeight.js")
    .tokens.map(([, text]) => text)
    .join("");
  assert.equal(shown.replace("export ", "").trim(), letterWeight.toString());
});
