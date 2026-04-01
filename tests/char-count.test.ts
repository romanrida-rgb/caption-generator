import { describe, it, expect } from "vitest";
import {
  getCharCountStatus,
  getYouTubeCharCountStatus,
} from "@/lib/char-count";

describe("getCharCountStatus", () => {
  it("returns 'ok' when under 80% of max for instagram", () => {
    // Instagram max is 2200, 80% is 1760
    const result = getCharCountStatus("A".repeat(500), "instagram");
    expect(result.status).toBe("ok");
    expect(result.count).toBe(500);
    expect(result.max).toBe(2200);
  });

  it("returns 'near' when 80-100% of max for instagram", () => {
    const result = getCharCountStatus("A".repeat(1800), "instagram");
    expect(result.status).toBe("near");
  });

  it("returns 'over' when exceeding max for instagram", () => {
    const result = getCharCountStatus("A".repeat(2300), "instagram");
    expect(result.status).toBe("over");
  });

  it("works for tiktok (max 4000)", () => {
    const result = getCharCountStatus("A".repeat(100), "tiktok");
    expect(result.max).toBe(4000);
    expect(result.status).toBe("ok");
  });

  it("includes hashtags in total count for instagram", () => {
    const text = "A".repeat(100);
    const hashtags = ["DeFi", "Crypto", "Bitcoin"];
    const result = getCharCountStatus(text, "instagram", hashtags);
    // text (100) + " #DeFi #Crypto #Bitcoin" (23) = 123
    expect(result.count).toBeGreaterThan(100);
  });

  it("includes hashtags in total count for tiktok", () => {
    const text = "A".repeat(100);
    const hashtags = ["DeFi"];
    const result = getCharCountStatus(text, "tiktok", hashtags);
    expect(result.count).toBeGreaterThan(100);
  });
});

describe("getYouTubeCharCountStatus", () => {
  it("returns title and description status", () => {
    const result = getYouTubeCharCountStatus(
      "Short Title",
      "A short description."
    );
    expect(result.titleStatus).toBe("ok");
    expect(result.descStatus).toBe("ok");
    expect(result.titleMax).toBe(100);
    expect(result.descMax).toBe(5000);
  });

  it("marks title as 'over' when exceeding 100 chars", () => {
    const result = getYouTubeCharCountStatus("A".repeat(110), "desc");
    expect(result.titleStatus).toBe("over");
    expect(result.titleCount).toBe(110);
  });

  it("marks description as 'near' when 80-100% of 5000", () => {
    const result = getYouTubeCharCountStatus("title", "A".repeat(4500));
    expect(result.descStatus).toBe("near");
  });
});
