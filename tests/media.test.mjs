import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { parseMediaChoice } from "../src/data/media.ts";

test("saved choices expire after 180 days and invalid values grant no access", () => {
  const saved = 1_700_000_000_000;
  const expiry = saved + 180 * 24 * 60 * 60 * 1000;
  const choice = { youtube: true, maps: false, saved };
  const stored = JSON.stringify(choice);
  assert.deepEqual(parseMediaChoice(stored, expiry - 1), choice);
  for (const [value, now] of [
    [stored, expiry],
    [stored, saved - 1],
    [null, saved],
    ["{", saved],
    [JSON.stringify({ ...choice, maps: "false" }), saved],
    [JSON.stringify({ ...choice, saved: String(saved) }), saved],
  ]) {
    assert.deepEqual(parseMediaChoice(value, now), { youtube: false, maps: false, saved: 0 });
  }
});

for (const lang of ["de", "en"]) {
  for (const route of ["spots", "videos", "privacy-policy", ""]) {
    test(`${lang}/${route} has no automatic third-party media requests`, async () => {
      const html = await readFile(`dist/${lang}/${route}/index.html`, "utf8");
      const automatic = /\s(?:src|srcset|poster)=["'](?:https?:)?\/\//i;
      assert.equal(automatic.test(html), false);
      assert.equal(html.match(/id="media-settings"/g)?.length, 1);
      assert.equal(html.match(/type="checkbox"/g)?.length, 2);
      assert.equal(/<input[^>]*(?=[^>]*type="checkbox")[^>]* checked/.test(html), false);
      if (route === "privacy-policy") {
        assert.match(html, /<article[^>]*>[^]*?<button[^>]*data-media-settings[^]*?<\/article>/);
        const section = html.match(/href="\/[^/]+\/privacy-policy\/#([^"]+)"/)?.[1];
        assert.ok(section && html.includes(`id="${section}"`));
      }
      if (route === "videos" || route === "spots") {
        const embeds = html.match(/data-service="/g)?.length;
        assert.equal(html.match(/<p[^>]*data-media-hint/g)?.length, embeds);
        assert.equal(html.match(/<button[^>]*data-media-settings/g)?.length, embeds + 1);
        assert.ok(html.includes('data-service="youtube"'));
        assert.ok(html.includes('data-src="https://www.youtube-nocookie.com/embed/'));
      }
      if (route === "spots") {
        assert.equal(html.match(/data-service="maps"/g)?.length, 2);
      }
    });
  }
}
