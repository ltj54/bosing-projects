import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const home = readFileSync("out/index.html", "utf8");
const middenmeer = readFileSync("out/projects/middenmeer/index.html", "utf8");
const krimpen = readFileSync("out/projects/krimpen/index.html", "utf8");
for (const html of [home, middenmeer, krimpen]) {
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /<html lang="en"/);
  assert.doesNotMatch(html, /<form\b/);
  assert.match(html, /<link rel="icon" href="\/bosing-projects\/favicon\.ico(?:\?[^"]*)?"/);
  assert.match(html, /<link rel="stylesheet" href="\/bosing-projects\/_next\//);
  for (const [, asset] of html.matchAll(/(?:href|src)="\/bosing-projects\/(_next\/[^"]+)"/g)) {
    assert.ok(existsSync(`out/${asset.split("?")[0]}`), asset);
  }
}
assert.ok(existsSync("out/favicon.ico"), "favicon.ico");
const mobilePhoto = /srcSet="\/bosing-projects\/(_next\/static\/media\/krimpen-site-480[^"]*\.webp)"/i.exec(home);
assert.ok(mobilePhoto && existsSync(`out/${mobilePhoto[1]}`), "mobile Krimpen photo");
for (const id of ["main", "capabilities", "projects", "contact"]) {
  assert.ok(home.includes(`id="${id}"`), id);
}
assert.match(home, /href="\/bosing-projects\/projects\/middenmeer\/"/);
assert.match(home, /href="\/bosing-projects\/projects\/krimpen\/"/);
assert.match(home, /href="mailto:info@bosing-bv\.com"/);
for (const html of [middenmeer, krimpen]) {
  assert.match(html, /href="\/bosing-projects\/#projects"/);
  assert.match(html, /href="\/bosing-projects\/#contact"/);
}
console.log("All pages, paths, static assets, links, and robots metadata passed.");
