import { describe, it, expect } from "vitest";
import { getHookPreview } from "@/lib/truncate-preview";

describe("getHookPreview", () => {
  it("truncates at newline before char limit", () => {
    // Newline at position 60, Instagram visibleChars is 125
    const caption = "This is the hook line that ends here.\nAnd this is the rest of the caption that goes on and on and on for a while longer than the limit.";
    const preview = getHookPreview(caption, "instagram");
    expect(preview).toBe("This is the hook line that ends here....");
    expect(preview.length).toBeLessThan(125);
  });

  it("truncates at char limit when no newline", () => {
    // Long single-line caption exceeding visibleChars
    const caption = "A".repeat(200);
    const preview = getHookPreview(caption, "instagram");
    // Should be 125 chars + "..."
    expect(preview).toBe("A".repeat(125) + "...");
  });

  it("returns full text if shorter than limit", () => {
    const caption = "Short caption.";
    const preview = getHookPreview(caption, "instagram");
    expect(preview).toBe("Short caption.");
  });

  it("appends '...' when truncated", () => {
    const caption = "A".repeat(200);
    const preview = getHookPreview(caption, "tiktok");
    expect(preview.endsWith("...")).toBe(true);
  });

  it("uses tiktok visibleChars (100) for tiktok platform", () => {
    const caption = "B".repeat(200);
    const preview = getHookPreview(caption, "tiktok");
    expect(preview).toBe("B".repeat(100) + "...");
  });

  it("handles caption that is exactly at the limit", () => {
    const caption = "C".repeat(125);
    const preview = getHookPreview(caption, "instagram");
    // Exactly at limit — not truncated
    expect(preview).toBe("C".repeat(125));
  });
});
