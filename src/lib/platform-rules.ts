/**
 * Platform-specific rules for caption generation.
 * Single source of truth for character limits, hashtag limits, and truncation behavior.
 * Referenced by: system prompt, validator, UI character counters, truncation preview.
 *
 * Verify quarterly against platform documentation.
 */
export const PLATFORM_RULES = {
  lastVerified: "2026-03-31",

  instagram: {
    maxChars: 2200,
    visibleChars: 125, // chars shown before "more" tap
    truncateAtNewline: true, // line break triggers early truncation
    maxHashtags: 5, // recommended; 30 technically allowed but penalized
    hookMaxChars: 125,
  },

  tiktok: {
    maxChars: 4000, // updated 2024 from 2200
    visibleChars: 100,
    truncateAtNewline: false,
    maxHashtags: 5,
    hookMaxChars: 100,
  },

  youtube: {
    titleMaxChars: 100,
    titleVisibleChars: 40, // visible in Shorts player
    descriptionMaxChars: 5000,
    requiredTag: "#Shorts",
    maxHashtags: 15, // shown above description in Shorts
  },
} as const;

export type PlatformKey = keyof Omit<typeof PLATFORM_RULES, "lastVerified">;
