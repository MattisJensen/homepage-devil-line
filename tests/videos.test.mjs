import assert from "node:assert/strict";
import { test } from "node:test";
import { loadVideoFeed } from "../src/data/videos.ts";

function entry(id, title, published = "2026-01-15T08:00:00Z") {
  return `<entry><title>${title}</title><published>${published}</published><video:videoId>${id}</video:videoId></entry>`;
}

function feed(entries) {
  return `<feed xmlns="http://www.w3.org/2005/Atom" xmlns:video="http://www.youtube.com/xml/schemas/2015">${entries.join("")}</feed>`;
}

test("renders valid videos in feed order and keeps the featured video first", async () => {
  const xml = feed([
    entry("Odxan4VhoJQ", "Already featured"),
    entry("JRbOO_0Mosc", "Excluded"),
    entry("aBcd1234-56", "Wind &amp; water &#8211; Wittensee"),
    entry("aBcd1234-56", "Duplicate"),
    entry("bad/id", "Invalid ID"),
    entry("aBcd1234-78", "Invalid date", "not a date"),
    entry("aBcd1234-90", "Next video"),
  ]);

  const result = await loadVideoFeed(async (_url, { signal }) => {
    assert.ok(signal instanceof AbortSignal);
    return new Response(xml);
  });

  assert.equal(result.feedAvailable, true);
  assert.deepEqual(result.videos.map(({ id }) => id), ["Odxan4VhoJQ", "aBcd1234-56", "aBcd1234-90"]);
  assert.equal(result.videos[1].title, "Wind & water – Wittensee");
  assert.equal(result.videos[1].published.toISOString(), "2026-01-15T08:00:00.000Z");
});

test("limits the number of feed videos while keeping the featured video", async () => {
  const xml = feed(Array.from({ length: 46 }, (_, index) =>
    entry(`video${String(index).padStart(6, "0")}`, `Video ${index}`),
  ));
  const result = await loadVideoFeed(async () => new Response(xml));

  assert.equal(result.feedAvailable, true);
  assert.equal(result.videos.length, 46);
  assert.equal(result.videos.at(-1).title, "Video 44");
});

test("keeps the featured video when the feed fails", async (t) => {
  const warning = t.mock.method(console, "warn", () => {});
  const responses = [
    async () => new Response(null, { status: 503 }),
    async () => new Response("<html></html>"),
    async () => new Response(feed([entry("aBcd1234-56", "Unclosed &")]) + "<entry>"),
    async () => { throw new DOMException("Timed out", "TimeoutError"); },
  ];

  for (const response of responses) {
    const result = await loadVideoFeed(response);
    assert.equal(result.feedAvailable, false);
    assert.deepEqual(result.videos.map(({ id }) => id), ["Odxan4VhoJQ"]);
  }
  assert.equal(warning.mock.callCount(), responses.length);
});
