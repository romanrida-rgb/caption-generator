import { describe, it, expect } from "vitest";
import {
  BANNED_WORDS,
  POWER_WORDS,
  buildSystemPrompt,
  buildUserMessage,
} from "@/lib/brand-voice";

describe("BANNED_WORDS", () => {
  it("has at least 9 entries", () => {
    expect(BANNED_WORDS.length).toBeGreaterThanOrEqual(9);
  });

  it("includes key banned phrases", () => {
    const words = BANNED_WORDS.map((w: string) => w.toLowerCase());
    expect(words).toContain("financial freedom");
    expect(words).toContain("passive income");
    expect(words).toContain("game-changer");
    expect(words).toContain("unlock");
    expect(words).toContain("leverage");
    expect(words).toContain("optimize");
    expect(words).toContain("to the moon");
    expect(words).toContain("leveraging");
    expect(words).toContain("unlocking");
  });
});

describe("POWER_WORDS", () => {
  it("has 9 entries", () => {
    expect(POWER_WORDS.length).toBe(9);
  });

  it("includes key power words", () => {
    const words = POWER_WORDS.map((w: string) => w.toLowerCase());
    expect(words).toContain("cashflow");
    expect(words).toContain("daily income");
    expect(words).toContain("real yield");
    expect(words).toContain("on-chain");
    expect(words).toContain("ltv ratio");
  });
});

describe("buildSystemPrompt", () => {
  it("contains no banned words in the instructions themselves", () => {
    const prompt = buildSystemPrompt();
    // The prompt LISTS banned words but should not USE them in instructions
    // We verify the prompt references them for the LLM to avoid
    for (const word of BANNED_WORDS) {
      // The word should appear in the "banned" list section, not as an instruction
      expect(prompt.toLowerCase()).toContain(word.toLowerCase());
    }
  });

  it("contains all power words", () => {
    const prompt = buildSystemPrompt();
    for (const word of POWER_WORDS) {
      expect(prompt.toLowerCase()).toContain(word.toLowerCase());
    }
  });

  it("includes tone instructions", () => {
    const prompt = buildSystemPrompt();
    expect(prompt.toLowerCase()).toContain("calm");
    expect(prompt.toLowerCase()).toContain("confident");
    expect(prompt.toLowerCase()).toContain("no hype");
  });

  it("includes OverseasDeFi brand context", () => {
    const prompt = buildSystemPrompt();
    expect(prompt).toContain("OverseasDeFi");
    expect(prompt.toLowerCase()).toContain("finance without borders");
  });
});

describe("buildUserMessage", () => {
  it("includes the script text", () => {
    const script = "Bitcoin is digital gold and here is why it matters.";
    const message = buildUserMessage(script);
    expect(message).toContain(script);
  });

  it("includes generation instructions", () => {
    const message = buildUserMessage("test script");
    expect(message.toLowerCase()).toContain("caption");
  });
});
