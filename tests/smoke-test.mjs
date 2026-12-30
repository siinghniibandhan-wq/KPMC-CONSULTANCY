import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url).pathname, "utf8");
for (const file of ["../index.html", "../styles.css", "../script.js", "../favicon.svg", "../privacy.html", "../terms.html", "../404.html"]) {
  assert.ok(existsSync(new URL(file, import.meta.url)), `Missing required file: ${file}`);
}
const html = read("../index.html");
const js = read("../script.js");
const css = read("../styles.css");
assert.match(html, /<html lang="en">/);
assert.match(html, /id="main-content"/);
assert.match(html, /id="enquiry"/);
assert.match(html, /href="privacy.html"/);
assert.match(html, /href="terms.html"/);
assert.match(html, /href="favicon.svg"/);
assert.match(html, /kpmcenterprise@gmail\.com/);
assert.match(html, /Razorpay/);
assert.match(html, /Online payments are not enabled/i);
assert.match(html, /KPMC Enterprises/);
assert.match(js, /ENQUIRY_EMAIL/);
assert.match(js, /kpmcenterprise@gmail\.com/);
assert.doesNotMatch(js, /REPLACE_WITH_VERIFIED_BUSINESS_EMAIL/);
assert.match(js, /form\.reportValidity/);
assert.match(js, /Escape/);
assert.match(css, /:focus-visible/);
assert.match(css, /prefers-reduced-motion/);
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, "Duplicate HTML id attributes found");
const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
for (const anchor of anchors) assert.ok(ids.includes(anchor), `Broken in-page anchor: #${anchor}`);
console.log("KPMC Consultancy smoke checks passed.");
