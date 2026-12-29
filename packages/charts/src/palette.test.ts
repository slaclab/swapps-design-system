import { describe, it, expect } from "vitest";
import { CATEGORICAL_PALETTE, seriesColor } from "./palette";

describe("CATEGORICAL_PALETTE", () => {
  it("has a light palette with 14 colors", () => {
    expect(CATEGORICAL_PALETTE.light).toHaveLength(14);
  });

  it("has a dark palette with 14 colors", () => {
    expect(CATEGORICAL_PALETTE.dark).toHaveLength(14);
  });

  it("contains valid hex color strings in light palette", () => {
    for (const color of CATEGORICAL_PALETTE.light) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("contains valid hex color strings in dark palette", () => {
    for (const color of CATEGORICAL_PALETTE.dark) {
      expect(color).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("has different palettes for light and dark", () => {
    expect(CATEGORICAL_PALETTE.light).not.toEqual(CATEGORICAL_PALETTE.dark);
  });

  it("is frozen and immutable", () => {
    expect(Object.isFrozen(CATEGORICAL_PALETTE)).toBe(true);
  });
});

describe("seriesColor", () => {
  it("returns the first light color for index 0", () => {
    expect(seriesColor(0)).toBe(CATEGORICAL_PALETTE.light[0]);
  });

  it("returns the correct color for a given index", () => {
    expect(seriesColor(5)).toBe(CATEGORICAL_PALETTE.light[5]);
  });

  it("cycles back to the beginning after 14 colors", () => {
    expect(seriesColor(14)).toBe(CATEGORICAL_PALETTE.light[0]);
    expect(seriesColor(15)).toBe(CATEGORICAL_PALETTE.light[1]);
  });

  it("handles large indices by cycling", () => {
    expect(seriesColor(28)).toBe(CATEGORICAL_PALETTE.light[0]);
    expect(seriesColor(100)).toBe(CATEGORICAL_PALETTE.light[100 % 14]);
  });

  it("defaults to light mode", () => {
    expect(seriesColor(0)).toBe(CATEGORICAL_PALETTE.light[0]);
  });

  it("returns light colors when mode is 'light'", () => {
    expect(seriesColor(0, "light")).toBe(CATEGORICAL_PALETTE.light[0]);
  });

  it("returns dark colors when mode is 'dark'", () => {
    expect(seriesColor(0, "dark")).toBe(CATEGORICAL_PALETTE.dark[0]);
  });

  it("returns different colors for light vs dark", () => {
    expect(seriesColor(0, "light")).not.toBe(seriesColor(0, "dark"));
  });
});
