import { describe, it, expect } from "vitest";
import { validateOutput, ValidationResult } from "@/lib/validate-output";
import { CaptionsResult } from "@/lib/caption-schema";

function makeCaptions(overrides?: Partial<{
  igCaption: string;
  tkCaption: string;
  ytTitle: string;
  ytDescription: string;
}>): CaptionsResult {
  return {
    instagram: {
      caption: overrides?.igCaption ?? "Turn your idle BTC into daily cashflow.",
      hashtags: ["#DeFi", "#Crypto"],
      charCount: 40,
    },
    tiktok: {
      caption: overrides?.tkCaption ?? "Your crypto can pay you every single day.",
      hashtags: ["#DeFi", "#Crypto"],
      charCount: 42,
    },
    youtube: {
      title: overrides?.ytTitle ?? "How Your Crypto Pays You Daily",
      description: overrides?.ytDescription ?? "Step-by-step guide to earning real yield from idle crypto.",
      charCount: 56,
    },
  };
}

describe("validateOutput", () => {
  it("catches 'passive income' in instagram caption", () => {
    const result = validateOutput(
      makeCaptions({ igCaption: "Earn passive income from your crypto holdings." })
    );
    expect(result.passed).toBe(false);
    expect(result.violations).toContain("passive income");
  });

  it("catches 'financial freedom' in youtube description", () => {
    const result = validateOutput(
      makeCaptions({ ytDescription: "Achieve financial freedom with DeFi strategies." })
    );
    expect(result.passed).toBe(false);
    expect(result.violations).toContain("financial freedom");
  });

  it("returns passed=true when no banned words", () => {
    const result = validateOutput(makeCaptions());
    expect(result.passed).toBe(true);
    expect(result.violations).toHaveLength(0);
  });

  it("returns violations array with matched phrases", () => {
    const result = validateOutput(
      makeCaptions({
        igCaption: "Unlock passive income and achieve financial freedom!",
      })
    );
    expect(result.passed).toBe(false);
    expect(result.violations).toContain("passive income");
    expect(result.violations).toContain("financial freedom");
    expect(result.violations).toContain("unlock");
  });

  it("handles compound phrases like 'leveraging'", () => {
    const result = validateOutput(
      makeCaptions({ tkCaption: "Start leveraging your crypto today." })
    );
    expect(result.passed).toBe(false);
    expect(result.violations).toContain("leveraging");
  });

  it("preserves the original output in the result", () => {
    const captions = makeCaptions();
    const result = validateOutput(captions);
    expect(result.output).toEqual(captions);
  });
});
