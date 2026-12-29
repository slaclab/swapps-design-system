import { describe, it, expect } from "vitest";
import { formatAxisTick, formatValue } from "./format";

describe("formatAxisTick", () => {
  it("returns '0' for zero", () => {
    expect(formatAxisTick(0)).toBe("0");
  });

  it("returns exponential for values >= 1e6", () => {
    expect(formatAxisTick(1e6)).toBe("1.0e+6");
    expect(formatAxisTick(2.5e9)).toBe("2.5e+9");
  });

  it("returns exponential for negative values with abs >= 1e6", () => {
    expect(formatAxisTick(-1e6)).toBe("-1.0e+6");
  });

  it("returns exponential for values < 1e-3", () => {
    expect(formatAxisTick(0.0001)).toBe("1.0e-4");
    expect(formatAxisTick(5e-7)).toBe("5.0e-7");
  });

  it("returns exponential for negative values with abs < 1e-3", () => {
    expect(formatAxisTick(-0.0001)).toBe("-1.0e-4");
  });

  it("returns integer string for whole numbers", () => {
    expect(formatAxisTick(42)).toBe("42");
    expect(formatAxisTick(1000)).toBe("1000");
  });

  it("returns fixed(0) for abs >= 100", () => {
    expect(formatAxisTick(100.7)).toBe("101");
    expect(formatAxisTick(999.4)).toBe("999");
  });

  it("returns fixed(1) for abs >= 1", () => {
    expect(formatAxisTick(1.23)).toBe("1.2");
    expect(formatAxisTick(99.99)).toBe("100.0");
  });

  it("returns fixed(3) for values between 1e-3 and 1", () => {
    expect(formatAxisTick(0.123)).toBe("0.123");
    expect(formatAxisTick(0.001)).toBe("0.001");
  });

  it("handles negative values in mid-range", () => {
    expect(formatAxisTick(-42)).toBe("-42");
    expect(formatAxisTick(-1.5)).toBe("-1.5");
  });
});

describe("formatValue", () => {
  it("returns '0' for zero", () => {
    expect(formatValue(0)).toBe("0");
  });

  it("formats with default 4 significant digits", () => {
    expect(formatValue(3.14159)).toBe("3.142");
    expect(formatValue(12345.6)).toBe("1.235e+4");
  });

  it("formats with custom significant digits", () => {
    expect(formatValue(3.14159, 2)).toBe("3.1");
    expect(formatValue(3.14159, 6)).toBe("3.14159");
  });

  it("returns 'Infinity' for Infinity", () => {
    expect(formatValue(Infinity)).toBe("Infinity");
  });

  it("returns '-Infinity' for -Infinity", () => {
    expect(formatValue(-Infinity)).toBe("-Infinity");
  });

  it("returns 'NaN' for NaN", () => {
    expect(formatValue(NaN)).toBe("NaN");
  });

  it("handles very small numbers", () => {
    const result = formatValue(1.23e-10, 3);
    expect(result).toBe("1.23e-10");
  });

  it("handles negative values", () => {
    expect(formatValue(-42.567, 4)).toBe("-42.57");
  });
});
