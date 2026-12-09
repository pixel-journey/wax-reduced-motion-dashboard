import { describe, expect, it } from "vitest";
import { isAnimated, isStatic } from "./motion";

describe("isAnimated", () => {
  it("is true only when reduced is false and frames stay above 1", () => {
    expect(isStatic(12, 400, true)).toBe(true);
    expect(isAnimated(12, 400, true)).toBe(false);
    expect(isStatic(12, 400, false)).toBe(false);
    expect(isAnimated(12, 400, false)).toBe(true);
  });
});
