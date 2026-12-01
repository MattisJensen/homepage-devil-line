import assert from "node:assert/strict";
import { test } from "node:test";
import { getStaticLangPaths, localizedPath, switchLanguagePath } from "../src/i18n/routes.ts";

test("generates both languages with matching route parameters and page props", () => {
  assert.deepEqual(getStaticLangPaths(), [
    { params: { lang: "de" }, props: { lang: "de" } },
    { params: { lang: "en" }, props: { lang: "en" } },
  ]);
});

test("switches languages on home and nested routes", () => {
  assert.equal(localizedPath("de"), "/de");
  assert.equal(localizedPath("en", "events/"), "/en/events");
  assert.equal(switchLanguagePath("/en/", "de"), "/de");
  assert.equal(switchLanguagePath("/de/events/fjord-opening/2022/", "en"), "/en/events/fjord-opening/2022");
});

test("links to the target homepage from pages outside a language route", () => {
  assert.equal(switchLanguagePath("/404.html", "en"), "/en");
  assert.equal(switchLanguagePath("/desktop", "en"), "/en");
});
