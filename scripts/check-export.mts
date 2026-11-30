import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const basePath = "/bosing-projects";
const projectSlugs = ["middenmeer", "krimpen", "limburg", "rozenburg-zuid", "oirschot", "capelle", "vlaardingen", "antwerp", "archive"];
const serviceIds = ["engineering", "manufacturing", "installation", "project-management"];
const testRecipient = process.env.BOSING_FORMSUBMIT_TEST_RECIPIENT;

function checkPage(path: string, language: string, otherPath: string) {
  const html = readFileSync(`out${path}index.html`, "utf8");
  assert.doesNotMatch(html, /bosing-bv\.net/i, path);
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /href="#main"/);
  assert.match(html, /<main id="main" tabindex="-1">/i);
  assert.equal(Array.from(html.matchAll(/<main\b/g)).length, 1, path);
  assert.ok(html.includes(`<html lang="${language}"`), path);
  assert.match(html, /<link rel="icon" href="\/bosing-projects\/favicon\.ico(?:\?[^"]*)?"/);
  assert.match(html, /<link rel="stylesheet" href="\/bosing-projects\/_next\//);
  assert.ok(html.includes(`href="${basePath}${otherPath}"`), path);
  assert.match(html, /KvK 61162124/);
  const contactDialog = /<dialog\b[^>]*id="contact-dialog"[^>]*>([\s\S]*?)<\/dialog>/.exec(html)?.[1];
  assert.ok(contactDialog, `contact dialog on ${path}`);
  assert.match(contactDialog, /href="mailto:info@bosing-bv\.com"/);
  assert.match(contactDialog, /href="tel:\+31102239603"/);
  assert.ok(contactDialog.includes('href="https://www.linkedin.com/company/bosing-engineers-%26-consultants/"'));
  assert.ok(contactDialog.includes('href="https://www.facebook.com/people/Bosing/100063630910390/"'));
  checkContactForm(contactDialog);
  assert.doesNotMatch(html.replace(contactDialog, ""), /<form\b/);
  for (const [, asset] of html.matchAll(/(?:href|src)="\/bosing-projects\/(_next\/[^"]+)"/g)) {
    assert.ok(existsSync(`out/${asset.split("?")[0]}`), asset);
  }
  return html;
}

function checkContactForm(html: string) {
  if (testRecipient) {
    const form = /<form\b[^>]*\baction="([^"]+)"[^>]*\bmethod="post"/i.exec(html);
    assert.equal(form?.[1], `https://formsubmit.co/${testRecipient}`, "preview form destination");
    assert.match(html, /<details\b[^>]*\bopen=""[^>]*><summary>/);
    for (const name of ["company", "phone"]) {
      assert.ok(html.includes(`name="${name}"`), name);
    }
  } else {
    assert.doesNotMatch(html, /<form\b/);
  }
}

assert.ok(existsSync("out/favicon.ico"), "favicon.ico");
for (const language of ["en", "nl"]) {
  const prefix = language === "nl" ? "/nl" : "";
  const otherPrefix = language === "nl" ? "" : "/nl";
  const home = checkPage(`${prefix}/`, language, `${otherPrefix}/`);
  const about = checkPage(`${prefix}/about/`, language, `${otherPrefix}/about/`);
  const portfolio = checkPage(`${prefix}/projects/`, language, `${otherPrefix}/projects/`);
  const contact = checkPage(`${prefix}/contact/`, language, `${otherPrefix}/contact/`);
  const services = checkPage(`${prefix}/services/`, language, `${otherPrefix}/services/`);
  assert.ok(services.includes(`href="${basePath}${prefix}/contact/"`));
  assert.ok(services.includes(`href="${basePath}${prefix}/projects/archive/#synres-almoco"`));
  assert.ok(home.includes(`class="text-link feature-cta" aria-haspopup="dialog" href="${basePath}${prefix}/contact/"`));
  assert.ok(home.includes(`href="${basePath}${prefix}/about/#quality"`));
  assert.ok(home.includes(`href="${basePath}${prefix}/projects/limburg/"`));
  assert.ok(home.includes(`href="${basePath}${prefix}/projects/oirschot/"`));
  assert.ok(about.includes('id="quality"'));
  assert.match(about, /04189148/);
  assert.match(about, /08050109/);
  assert.match(contact, /href="mailto:amir@bosing-bv\.com"/);
  for (const id of serviceIds) {
    assert.ok(home.includes(`href="${basePath}${prefix}/services/#${id}"`), id);
    assert.ok(services.includes(`href="#${id}"`), id);
    assert.ok(services.includes(`id="${id}"`), id);
  }
  const mobilePhoto = /srcSet="\/bosing-projects\/(_next\/static\/media\/krimpen-site-480[^"]*\.webp)"/i.exec(home);
  assert.ok(mobilePhoto && existsSync(`out/${mobilePhoto[1]}`), "mobile Krimpen photo");

  for (const id of ["main", "about", "capabilities", "quality", "projects", "contact"]) {
    assert.ok(home.includes(`id="${id}"`), id);
  }
  for (const slug of projectSlugs) {
    const suffix = `/projects/${slug}/`;
    assert.ok(portfolio.includes(`href="${basePath}${prefix}${suffix}"`), slug);
    const project = checkPage(prefix + suffix, language, otherPrefix + suffix);
    if (slug === "archive") {
      assert.ok(project.includes('id="synres-almoco"'));
    }
    for (const section of ["projects", "contact"]) {
      assert.ok(project.includes(`href="${basePath}${prefix}/${section}/"`), slug);
    }
  }
}
console.log("English and Dutch pages, routes, static assets, links, and form configuration passed.");
