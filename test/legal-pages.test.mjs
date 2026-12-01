import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homepagePath = new URL("../docs/index.html", import.meta.url);
const privacyPath = new URL("../docs/privacy/index.html", import.meta.url);

async function readPage(path) {
  return readFile(path, "utf8");
}

test("homepage identifies 총총 브리핑 and links to the privacy policy", async () => {
  const html = await readPage(homepagePath);

  assert.match(html, /<html[^>]+lang="ko"/i);
  assert.match(html, /<title>총총 브리핑<\/title>/);
  assert.match(html, /Gmail API의 <code>gmail\.send<\/code> 권한만/);
  assert.match(html, /href="privacy\/"/);
  assert.doesNotMatch(html, /tjsdn0235@naver\.com/i);
});

test("privacy policy states the email-only scope and public contact address", async () => {
  const html = await readPage(privacyPath);

  assert.match(html, /<html[^>]+lang="ko"/i);
  assert.match(html, /<title>개인정보처리방침 · 총총 브리핑<\/title>/);
  assert.match(html, /gmail\.send/);
  assert.match(html, /tjsdn0235@gmail\.com/);
  assert.doesNotMatch(html, /gmail\.readonly|gmail\.modify|mail\.googleapis\.com/i);
  assert.doesNotMatch(html, /tjsdn0235@naver\.com/i);
});
