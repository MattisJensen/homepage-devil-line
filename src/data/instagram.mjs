import sharp from "sharp";

export const instagramUsername = "teamdevilline";
export const instagramProfileUrl = `https://www.instagram.com/${instagramUsername}/`;

const endpoint = new URL("https://graph.instagram.com/v25.0/me/media");
endpoint.searchParams.set("fields", "id,username,media_type,media_url,thumbnail_url,permalink,caption");
endpoint.searchParams.set("limit", "6");

async function getPreview(post, request) {
  if (!/^\d{1,32}$/.test(post.id) || post.username !== instagramUsername) return;
  const link = new URL(post.permalink);
  if (link.origin !== "https://www.instagram.com" ||
      !/^\/(?:[\w.]+\/)?(?:p|reel|tv)\/[\w-]+\/?$/.test(link.pathname)) return;

  const video = post.media_type === "VIDEO";
  const image = new URL(video ? post.thumbnail_url : post.media_url);
  if (image.protocol !== "https:" || image.port || image.username || image.password ||
      !/\.(cdninstagram\.com|fbcdn\.net)$/.test(image.hostname)) return;

  const response = await request(image, { redirect: "error", signal: AbortSignal.timeout(8000) });
  if (!response.ok || !response.body) return;
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 8 * 1024 * 1024) return;
    chunks.push(chunk);
  }
  const bytes = await sharp(Buffer.concat(chunks), { limitInputPixels: 24_000_000 })
    .autoOrient().resize(480, 480).webp({ quality: 80 }).toBuffer();
  return {
    id: post.id,
    url: link.origin + link.pathname,
    caption: typeof post.caption === "string" ? post.caption.slice(0, 180) : "",
    video,
    bytes,
  };
}

export async function fetchPosts(token, request = fetch) {
  if (!token) return [];
  try {
    const response = await request(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error();
    const { data } = await response.json();
    const results = await Promise.allSettled(data.slice(0, 6).map(post => getPreview(post, request)));
    const posts = results.flatMap(result =>
      result.status === "fulfilled" && result.value ? [result.value] : []);
    if (posts.length < results.length) console.warn("Instagram: skipped unavailable previews.");
    return posts;
  } catch {
    // Never log provider errors, signed URLs or credentials.
    console.warn("Instagram unavailable. Check the account token. Showing the profile link.");
    return [];
  }
}

// Both language pages and the static image routes use the same build snapshot.
/** @type {ReturnType<typeof fetchPosts> | undefined} */
let snapshot;
export function getPosts() {
  return snapshot ??= fetchPosts(process.env.INSTAGRAM_ACCESS_TOKEN);
}
