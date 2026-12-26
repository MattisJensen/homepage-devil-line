import type { APIRoute, InferGetStaticPropsType } from "astro";
import { getInstagramPreviews } from "~/data/instagram";

export async function getStaticPaths() {
  const previews = await getInstagramPreviews();
  return previews.map(({ id, bytes }) => ({
    params: { id },
    props: { bytes },
  }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props }) =>
  new Response(new Uint8Array(props.bytes), {
    headers: { "Content-Type": "image/webp" },
  });
