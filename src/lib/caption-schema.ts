/**
 * Zod schema for Claude structured output.
 * Defines the shape of the captions response for all three platforms.
 *
 * NOTE: hookPreview is NOT in the schema — it is computed client-side
 * from the caption text using truncate-preview.ts.
 */

import { z } from "zod";

export const CaptionsSchema = z.object({
  instagram: z.object({
    caption: z.string(),
    hashtags: z.array(z.string()),
    charCount: z.number(),
  }),
  tiktok: z.object({
    caption: z.string(),
    hashtags: z.array(z.string()),
    charCount: z.number(),
  }),
  youtube: z.object({
    title: z.string(),
    description: z.string(),
    charCount: z.number(),
  }),
});

export type CaptionsResult = z.infer<typeof CaptionsSchema>;
