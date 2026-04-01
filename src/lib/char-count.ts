/**
 * Character count status utilities for platform captions.
 * Returns ok/near/over status based on platform-specific limits.
 * Includes hashtags in the total count for Instagram and TikTok.
 */

import { PLATFORM_RULES } from "./platform-rules";

export type CharCountStatus = "ok" | "near" | "over";

function computeStatus(count: number, max: number): CharCountStatus {
  if (count > max) return "over";
  if (count > max * 0.8) return "near";
  return "ok";
}

export function getCharCountStatus(
  text: string,
  platform: "instagram" | "tiktok",
  hashtags?: string[]
): { count: number; max: number; status: CharCountStatus } {
  const max = PLATFORM_RULES[platform].maxChars;

  let count = text.length;
  if (hashtags && hashtags.length > 0) {
    const hashtagString = hashtags.map((h) => `#${h}`).join(" ");
    count += 1 + hashtagString.length; // +1 for the space before hashtags
  }

  return { count, max, status: computeStatus(count, max) };
}

export function getYouTubeCharCountStatus(
  title: string,
  description: string
): {
  titleCount: number;
  titleMax: number;
  titleStatus: CharCountStatus;
  descCount: number;
  descMax: number;
  descStatus: CharCountStatus;
} {
  const titleMax = PLATFORM_RULES.youtube.titleMaxChars;
  const descMax = PLATFORM_RULES.youtube.descriptionMaxChars;

  return {
    titleCount: title.length,
    titleMax,
    titleStatus: computeStatus(title.length, titleMax),
    descCount: description.length,
    descMax,
    descStatus: computeStatus(description.length, descMax),
  };
}
