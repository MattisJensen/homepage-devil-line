import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts } from "~/data/instagram.mjs";

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return posts.map(({ id, bytes }) => ({
    params: { id },
    props: { bytes },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(new Uint8Array(props.bytes), {
    headers: { "Content-Type": "image/webp" },
  });
