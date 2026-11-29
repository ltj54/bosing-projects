import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const home = readFileSync("out/index.html", "utf8");
const casePage = readFileSync("out/projects/middenmeer/index.html", "utf8");
for (const html of [home, casePage]) {
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /<html lang="en"/);
  assert.doesNotMatch(html, /<form\b/);
  assert.match(html, /<link rel="stylesheet" href="\/bosing-projects\/_next\//);
  for (const [, asset] of html.matchAll(/(?:href|src)="\/bosing-projects\/(_next\/[^"]+)"/g)) {
    assert.ok(existsSync(`out/${asset.split("?")[0]}`), asset);
  }
}
for (const id of ["main", "capabilities", "projects", "contact"]) {
  assert.ok(home.includes(`id="${id}"`), id);
}
assert.match(home, /href="\/bosing-projects\/projects\/middenmeer\/"/);
assert.match(home, /href="mailto:info@bosing-bv\.com"/);
assert.match(home, /<fieldset disabled="" aria-describedby="form-note"/);
assert.match(home, /<button type="button" disabled="">Send message<\/button>/);
assert.match(casePage, /href="\/bosing-projects\/#projects"/);
console.log("Both pages, paths, static assets, links, and robots metadata passed.");
