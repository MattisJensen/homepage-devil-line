import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

for (const lang of ["de", "en"]) {
  for (const route of ["spots", "videos", "privacy-policy", ""]) {
    test(`${lang}/${route} has no automatic third-party media requests`, async () => {
      const html = await readFile(`dist/${lang}/${route}/index.html`, "utf8");
      const automatic = /\s(?:src|srcset|poster)=["'](?:https?:)?\/\//i;
      assert.equal(automatic.test(html), false);
      assert.ok(html.includes('id="media-settings"'));
      assert.equal(html.match(/type="checkbox"/g)?.length, 2);
      assert.equal(/<input[^>]*(?=[^>]*type="checkbox")[^>]* checked/.test(html), false);
      if (route === "privacy-policy") {
        assert.match(html, /<article[^>]*>[^]*?<button[^>]*data-media-settings[^]*?<\/article>/);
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
