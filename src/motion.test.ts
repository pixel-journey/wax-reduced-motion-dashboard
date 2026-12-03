import { describe, expect, it } from "vitest";
import {
  durationSavedMs,
  framesSaved,
  motionDurationMs,
  motionFrames,
  motionPolicy,
} from "./motion";

describe("motion", () => {
  it("collapses frames and duration when reduced", () => {
    expect(motionFrames(12, false)).toBe(12);
    expect(motionFrames(12, true)).toBe(1);
    expect(motionDurationMs(400, true)).toBe(0);
    expect(framesSaved(12, true)).toBe(11);
    expect(framesSaved(12, false)).toBe(0);
    expect(durationSavedMs(400, true)).toBe(400);
    expect(durationSavedMs(400, false)).toBe(0);
  });

  it("policy disables parallax and autoplay when reduced", () => {
    const p = motionPolicy(12, 400, true);
    expect(p.frames).toBe(1);
    expect(p.durationMs).toBe(0);
    expect(p.allowParallax).toBe(false);
    expect(p.allowAutoplay).toBe(false);
  });
});
