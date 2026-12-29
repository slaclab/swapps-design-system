import { describe, it, expect, vi } from "vitest";
import {
  CHART_THEMES,
  chartThemeFor,
  baseChartOption,
  chartAxisStyle,
  useChartTheme,
} from "./theme";
import type { ChartTheme } from "./theme";
import { renderHook } from "@testing-library/react";

describe("CHART_THEMES", () => {
  it("has light and dark themes", () => {
    expect(CHART_THEMES).toHaveProperty("light");
    expect(CHART_THEMES).toHaveProperty("dark");
  });

  it("is frozen", () => {
    expect(Object.isFrozen(CHART_THEMES)).toBe(true);
  });

  const expectedKeys: (keyof ChartTheme)[] = [
    "background",
    "textPrimary",
    "textSecondary",
    "axisLine",
    "axisTick",
    "gridLine",
    "tooltipBg",
    "tooltipText",
    "tooltipBorder",
    "crosshair",
    "legendText",
    "danger",
    "success",
    "warning",
    "selection",
    "highlight",
  ];

  it("light theme has all required color tokens", () => {
    for (const key of expectedKeys) {
      expect(CHART_THEMES.light[key]).toBeDefined();
      expect(typeof CHART_THEMES.light[key]).toBe("string");
    }
  });

  it("dark theme has all required color tokens", () => {
    for (const key of expectedKeys) {
      expect(CHART_THEMES.dark[key]).toBeDefined();
      expect(typeof CHART_THEMES.dark[key]).toBe("string");
    }
  });

  it("light and dark backgrounds differ", () => {
    expect(CHART_THEMES.light.background).not.toBe(
      CHART_THEMES.dark.background
    );
  });

  it("light theme has light background", () => {
    expect(CHART_THEMES.light.background).toBe("#ffffff");
  });

  it("dark theme has dark background", () => {
    expect(CHART_THEMES.dark.background).toBe("#161616");
  });
});

describe("chartThemeFor", () => {
  it("returns the light theme for 'light'", () => {
    expect(chartThemeFor("light")).toBe(CHART_THEMES.light);
  });

  it("returns the dark theme for 'dark'", () => {
    expect(chartThemeFor("dark")).toBe(CHART_THEMES.dark);
  });
});

describe("baseChartOption", () => {
  const theme = CHART_THEMES.light;

  it("returns an object with animation disabled", () => {
    const option = baseChartOption(theme);
    expect(option.animation).toBe(false);
  });

  it("sets background color from theme", () => {
    const option = baseChartOption(theme);
    expect(option.backgroundColor).toBe(theme.background);
  });

  it("includes grid with standard margins", () => {
    const option = baseChartOption(theme);
    expect(option.grid).toBeDefined();
    expect((option.grid as Record<string, number>).top).toBe(40);
    expect((option.grid as Record<string, number>).bottom).toBe(60);
    expect((option.grid as Record<string, number>).left).toBe(70);
    expect((option.grid as Record<string, number>).right).toBe(20);
  });

  it("sets IBM Plex Sans font family in textStyle", () => {
    const option = baseChartOption(theme);
    expect(
      (option.textStyle as Record<string, string>).fontFamily
    ).toContain("IBM Plex Sans");
  });

  it("configures tooltip with theme colors", () => {
    const option = baseChartOption(theme);
    const tooltip = option.tooltip as Record<string, unknown>;
    expect(tooltip.backgroundColor).toBe(theme.tooltipBg);
    expect(tooltip.borderColor).toBe(theme.tooltipBorder);
  });

  it("sets legend text color", () => {
    const option = baseChartOption(theme);
    const legend = option.legend as Record<string, Record<string, string>>;
    expect(legend.textStyle.color).toBe(theme.legendText);
  });

  it("includes xAxis and yAxis", () => {
    const option = baseChartOption(theme);
    expect(option.xAxis).toBeDefined();
    expect(option.yAxis).toBeDefined();
  });

  it("applies custom colors when provided", () => {
    const colors = ["#ff0000", "#00ff00"];
    const option = baseChartOption(theme, { colors });
    expect(option.color).toEqual(colors);
  });

  it("does not set colors when not provided", () => {
    const option = baseChartOption(theme);
    expect(option.color).toBeUndefined();
  });

  it("works with dark theme", () => {
    const dark = CHART_THEMES.dark;
    const option = baseChartOption(dark);
    expect(option.backgroundColor).toBe(dark.background);
  });
});

describe("chartAxisStyle", () => {
  const theme = CHART_THEMES.light;

  it("returns axisLabel with theme text color", () => {
    const style = chartAxisStyle(theme);
    expect(style.axisLabel.color).toBe(theme.textSecondary);
  });

  it("returns axisLabel with IBM Plex Sans font", () => {
    const style = chartAxisStyle(theme);
    expect(style.axisLabel.fontFamily).toContain("IBM Plex Sans");
  });

  it("returns axisLabel with 11px font size", () => {
    const style = chartAxisStyle(theme);
    expect(style.axisLabel.fontSize).toBe(11);
  });

  it("returns axisLine with theme color", () => {
    const style = chartAxisStyle(theme);
    expect(style.axisLine.lineStyle.color).toBe(theme.axisLine);
  });

  it("returns axisTick with theme color", () => {
    const style = chartAxisStyle(theme);
    expect(style.axisTick.lineStyle.color).toBe(theme.axisTick);
  });

  it("returns splitLine with dashed grid lines", () => {
    const style = chartAxisStyle(theme);
    expect(style.splitLine.lineStyle.color).toBe(theme.gridLine);
    expect(style.splitLine.lineStyle.type).toBe("dashed");
  });

  it("returns nameTextStyle with theme secondary color", () => {
    const style = chartAxisStyle(theme);
    expect(style.nameTextStyle.color).toBe(theme.textSecondary);
  });

  it("works with dark theme", () => {
    const dark = CHART_THEMES.dark;
    const style = chartAxisStyle(dark);
    expect(style.axisLabel.color).toBe(dark.textSecondary);
    expect(style.axisLine.lineStyle.color).toBe(dark.axisLine);
  });
});

vi.mock("@swapps/ui", () => ({
  useSWAPPSAppearance: vi.fn(() => "light"),
}));

describe("useChartTheme", () => {
  it("returns the light theme when appearance is light", async () => {
    const { useSWAPPSAppearance } = await import("@swapps/ui");
    (useSWAPPSAppearance as ReturnType<typeof vi.fn>).mockReturnValue("light");
    const { result } = renderHook(() => useChartTheme());
    expect(result.current).toBe(CHART_THEMES.light);
  });

  it("returns the dark theme when appearance is dark", async () => {
    const { useSWAPPSAppearance } = await import("@swapps/ui");
    (useSWAPPSAppearance as ReturnType<typeof vi.fn>).mockReturnValue("dark");
    const { result } = renderHook(() => useChartTheme());
    expect(result.current).toBe(CHART_THEMES.dark);
  });

  it("defaults to light theme for non-dark appearances", async () => {
    const { useSWAPPSAppearance } = await import("@swapps/ui");
    (useSWAPPSAppearance as ReturnType<typeof vi.fn>).mockReturnValue("system");
    const { result } = renderHook(() => useChartTheme());
    expect(result.current).toBe(CHART_THEMES.light);
  });
});
