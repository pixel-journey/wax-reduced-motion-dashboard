import { describe, expect, it } from "vitest";
import { isStatic, motionPolicy } from "./motion";

describe("isStatic", () => {
  it("is true only when reduced collapses motion", () => {
    expect(isStatic(12, 400, true)).toBe(true);
    expect(motionPolicy(12, 400, true)).toEqual({
      frames: 1,
      durationMs: 0,
      allowParallax: false,
      allowAutoplay: false,
    });
    expect(isStatic(12, 400, false)).toBe(false);
  });
});
