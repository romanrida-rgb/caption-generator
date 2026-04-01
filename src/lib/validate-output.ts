/**
 * Post-generation banned word validator.
 * Runs after Claude returns captions, before UI renders.
 * Never pass raw LLM output directly to the client.
 */

import { BANNED_WORDS } from "./brand-voice";
import type { CaptionsResult } from "./caption-schema";

export type ValidationResult = {
  output: CaptionsResult;
  violations: string[];
  passed: boolean;
};

export function validateOutput(captions: CaptionsResult): ValidationResult {
  const allText = [
    captions.instagram.caption,
    captions.tiktok.caption,
    captions.youtube.title,
    captions.youtube.description,
  ]
    .join(" ")
    .toLowerCase();

  const violations = BANNED_WORDS.filter((word) =>
    allText.includes(word.toLowerCase())
  );

  return {
    output: captions,
    violations: [...violations],
    passed: violations.length === 0,
  };
}
