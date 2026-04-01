/**
 * Line-break-aware hook truncation preview.
 * Simulates what users see on Instagram/TikTok before tapping "more."
 *
 * Truncation logic:
 * - Find first newline index
 * - Truncate at min(visibleChars, newlineIdx) if newline exists before limit
 * - Append "..." if truncated
 * - Return full text if shorter than limit
 */

import { PLATFORM_RULES } from "./platform-rules";

export function getHookPreview(
  caption: string,
  platform: "instagram" | "tiktok"
): string {
  const rules = PLATFORM_RULES[platform];
  const visibleChars = rules.visibleChars;
  const newlineIdx = caption.indexOf("\n");

  const truncateAt =
    newlineIdx > 0
      ? Math.min(visibleChars, newlineIdx)
      : visibleChars;

  if (caption.length <= truncateAt) {
    return caption;
  }

  const preview = caption.slice(0, truncateAt);
  return `${preview}...`;
}
