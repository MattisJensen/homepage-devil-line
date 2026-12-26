export const mediaServices = ["youtube", "maps"] as const;
export type MediaService = (typeof mediaServices)[number];
export type MediaChoice = Record<MediaService, boolean> & { saved: number };

export const mediaStorageKey = "devil-line.media.v1";
export const denied: MediaChoice = { youtube: false, maps: false, saved: 0 };
const lifetime = 180 * 24 * 60 * 60 * 1000;

export function remainingConsentTime(saved: number, now = Date.now()) {
  const age = now - saved;
  return age >= 0 && age < lifetime ? lifetime - age : 0;
}

export function parseMediaChoice(value: string | null, now = Date.now()): MediaChoice {
  if (!value) return denied;
  try {
    const choice = JSON.parse(value);
    if (typeof choice?.youtube === "boolean" && typeof choice.maps === "boolean" &&
        Number.isFinite(choice.saved) && remainingConsentTime(choice.saved, now) > 0) {
      return { youtube: choice.youtube, maps: choice.maps, saved: choice.saved };
    }
  } catch {
    // Invalid saved settings default to no consent.
  }
  return denied;
}
