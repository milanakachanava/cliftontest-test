import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("contains the complete Human Operating System test", async () => {
  const [page, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.equal(page.match(/^    section:/gm)?.length, 48);
  assert.equal(page.match(/scale: "[a-z]+"/g)?.length, 192);
  assert.match(page, /Human Operating System \(Beta\)/);
  assert.match(page, /<h2>Strengths<\/h2>/);
  assert.match(page, /<h2>Blind spots<\/h2>/);
  assert.match(layout, /Human Operating System \(Beta\)/);
  assert.match(layout, /<html lang="en">/);
  assert.doesNotMatch(page + layout, /\p{Script=Cyrillic}/u);
  assert.doesNotMatch(page, /Gallup|CliftonStrengths/);
});
