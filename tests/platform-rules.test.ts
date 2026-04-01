import { describe, it, expect } from "vitest";
import { PLATFORM_RULES } from "@/lib/platform-rules";

describe("PLATFORM_RULES", () => {
  it("has a lastVerified date string", () => {
    expect(typeof PLATFORM_RULES.lastVerified).toBe("string");
    expect(PLATFORM_RULES.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  describe("instagram", () => {
    it("has maxChars of 2200", () => {
      expect(PLATFORM_RULES.instagram.maxChars).toBe(2200);
    });

    it("has visibleChars", () => {
      expect(PLATFORM_RULES.instagram.visibleChars).toBe(125);
    });

    it("has maxHashtags", () => {
      expect(PLATFORM_RULES.instagram.maxHashtags).toBe(5);
    });

    it("has truncateAtNewline", () => {
      expect(PLATFORM_RULES.instagram.truncateAtNewline).toBe(true);
    });

    it("has hookMaxChars", () => {
      expect(PLATFORM_RULES.instagram.hookMaxChars).toBe(125);
    });
  });

  describe("tiktok", () => {
    it("has maxChars of 4000", () => {
      expect(PLATFORM_RULES.tiktok.maxChars).toBe(4000);
    });

    it("has visibleChars", () => {
      expect(PLATFORM_RULES.tiktok.visibleChars).toBe(100);
    });

    it("has maxHashtags", () => {
      expect(PLATFORM_RULES.tiktok.maxHashtags).toBe(5);
    });
  });

  describe("youtube", () => {
    it("has titleMaxChars of 100", () => {
      expect(PLATFORM_RULES.youtube.titleMaxChars).toBe(100);
    });

    it("has descriptionMaxChars", () => {
      expect(PLATFORM_RULES.youtube.descriptionMaxChars).toBe(5000);
    });

    it("has maxHashtags", () => {
      expect(PLATFORM_RULES.youtube.maxHashtags).toBe(15);
    });

    it("has requiredTag", () => {
      expect(PLATFORM_RULES.youtube.requiredTag).toBe("#Shorts");
    });

    it("has titleVisibleChars", () => {
      expect(PLATFORM_RULES.youtube.titleVisibleChars).toBe(40);
    });
  });

  it("all platforms have required fields", () => {
    expect(PLATFORM_RULES.instagram.maxChars).toBeGreaterThan(0);
    expect(PLATFORM_RULES.tiktok.maxChars).toBeGreaterThan(0);
    expect(PLATFORM_RULES.youtube.titleMaxChars).toBeGreaterThan(0);
    expect(PLATFORM_RULES.instagram.maxHashtags).toBeGreaterThan(0);
    expect(PLATFORM_RULES.tiktok.maxHashtags).toBeGreaterThan(0);
    expect(PLATFORM_RULES.youtube.maxHashtags).toBeGreaterThan(0);
  });
});
