import assert from "node:assert/strict";
import test from "node:test";
import sharp from "sharp";
import { fetchPosts } from "../src/data/instagram.mjs";

const post = {
  id: "123",
  username: "teamdevilline",
  media_type: "IMAGE",
  permalink: "https://www.instagram.com/p/ABC/",
  media_url: "https://example.cdninstagram.com/photo?signature=test",
};

test("a missing or invalid token keeps the profile-only fallback", async () => {
  let calls = 0;
  const request = async () => {
    calls++;
    return new Response(null, { status: 401 });
  };
  assert.deepEqual(await fetchPosts("", request), []);
  assert.equal(calls, 0);
  assert.deepEqual(await fetchPosts("invalid", request), []);
  assert.equal(calls, 1);
});

test("serve local image and Reel previews, skipping untrusted or broken entries", async () => {
  const data = [
    post,
    { ...post, id: "124", media_type: "VIDEO", thumbnail_url: "https://example.fbcdn.net/thumb" },
    { ...post, media_url: "https://example.cdninstagram.com.invalid/photo" },
    { ...post, permalink: "javascript:alert(1)" },
    { ...post, username: "unrelated" },
    { ...post, media_url: "https://example.cdninstagram.com/broken" },
  ];
  const image = await sharp({ create: { width: 10, height: 8, channels: 3, background: "red" } }).png().toBuffer();
  const calls = [];
  const posts = await fetchPosts("secret", async (url, options) => {
    calls.push({ url, options });
    if (url.hostname === "graph.instagram.com") return Response.json({ data });
    return new Response(url.pathname === "/broken" ? "broken" : image);
  });

  assert.equal(calls[0].options.headers.Authorization, "Bearer secret");
  assert.ok(calls.slice(1).every(call => !call.options.headers));
  assert.ok(calls.every(call => call.options.redirect === "error"));
  assert.deepEqual(calls.map(call => call.url.pathname), ["/v25.0/me/media", "/photo", "/thumb", "/broken"]);
  assert.deepEqual(posts.map(p => p.id), ["123", "124"]);
  assert.equal(posts[1].video, true);
  const metadata = await sharp(posts[0].bytes).metadata();
  assert.equal(metadata.format, "webp");
  assert.equal(metadata.width, 480);
  assert.equal(metadata.height, 480);
});
