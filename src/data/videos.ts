import { DOMParser, onErrorStopParsing, type Element } from "@xmldom/xmldom";

const channelId = "UCDpPQ_XZ_bVrc9BQRR8kLJg";
const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
export const youtubeChannelUrl = `https://www.youtube.com/channel/${channelId}`;

const atom = "http://www.w3.org/2005/Atom";
const youtube = "http://www.youtube.com/xml/schemas/2015";
const maxFeedVideos = 45;

interface Video {
  id: string;
  title: string;
  published: Date;
}

export interface VideoFeed {
  videos: Video[];
  feedAvailable: boolean;
}

const featuredVideo: Video = {
  id: "Odxan4VhoJQ",
  title: "Foiling Championships in Groß Wittensee - NDR Bericht",
  published: new Date("2023-09-30"),
};

const excludedIds = ["JRbOO_0Mosc", "rtZdHUEK-dQ"];

function childText(element: Element, namespace: string, name: string) {
  return Array.from(element.getElementsByTagNameNS(namespace, name))
    .find((child) => child.parentNode === element)
    ?.textContent?.trim();
}

function parseVideoFeed(xml: string): Video[] {
  const document = new DOMParser({ onError: onErrorStopParsing }).parseFromString(xml, "text/xml");
  const root = document.documentElement;
  if (document.doctype || !root || root.namespaceURI !== atom || root.localName !== "feed") {
    throw new Error("Expected a YouTube Atom feed");
  }

  const seenIds = new Set([featuredVideo.id, ...excludedIds]);
  const videos: Video[] = [];
  for (const entry of Array.from(root.getElementsByTagNameNS(atom, "entry"))) {
    if (entry.parentNode !== root) continue;

    const id = childText(entry, youtube, "videoId");
    const title = childText(entry, atom, "title");
    const date = childText(entry, atom, "published");
    if (!id || !/^[\w-]{11}$/.test(id) || seenIds.has(id) || !title || !date) continue;

    const published = new Date(date);
    if (Number.isNaN(published.getTime())) continue;

    videos.push({ id, title, published });
    seenIds.add(id);
    if (videos.length === maxFeedVideos) break;
  }
  return videos;
}

export async function loadVideoFeed(request: typeof fetch = fetch): Promise<VideoFeed> {
  try {
    const response = await request(feedUrl, { signal: AbortSignal.timeout(5_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    return {
      videos: [featuredVideo, ...parseVideoFeed(await response.text())],
      feedAvailable: true,
    };
  } catch (error) {
    console.warn("Could not load the YouTube feed:", error);
    return { videos: [featuredVideo], feedAvailable: false };
  }
}
