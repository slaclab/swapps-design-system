import { describe, it, expect } from "vitest";
import { timeSeriesOption } from "./timeSeries";
import { CHART_THEMES } from "./theme";
import type { TimeSeriesConfig } from "./timeSeries";

const theme = CHART_THEMES.light;

const basicConfig: TimeSeriesConfig = {
  series: [
    {
      name: "BPM X",
      data: [
        [1000, 0.5],
        [2000, 1.2],
        [3000, 0.8],
      ],
    },
  ],
};

describe("timeSeriesOption", () => {
  it("returns an option with time xAxis", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe("time");
  });

  it("returns an option with value yAxis", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.type).toBe("value");
  });

  it("sets background color from theme", () => {
    const option = timeSeriesOption(theme, basicConfig);
    expect(option.backgroundColor).toBe(theme.background);
  });

  it("maps series to line type", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
    expect(series[0].type).toBe("line");
    expect(series[0].name).toBe("BPM X");
  });

  it("hides symbols on series", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].showSymbol).toBe(false);
  });

  it("uses lttb sampling", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].sampling).toBe("lttb");
  });

  it("disables emphasis on series", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect((series[0].emphasis as Record<string, unknown>).disabled).toBe(true);
  });

  it("handles multiple series", () => {
    const config: TimeSeriesConfig = {
      series: [
        { name: "X", data: [[1000, 1]] },
        { name: "Y", data: [[1000, 2]] },
      ],
    };
    const option = timeSeriesOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
    expect(series[0].name).toBe("X");
    expect(series[1].name).toBe("Y");
  });

  it("applies custom colors", () => {
    const config: TimeSeriesConfig = {
      ...basicConfig,
      colors: ["#ff0000", "#00ff00"],
    };
    const option = timeSeriesOption(theme, config);
    expect(option.color).toEqual(["#ff0000", "#00ff00"]);
  });

  it("sets yAxisName when provided", () => {
    const config: TimeSeriesConfig = {
      ...basicConfig,
      yAxisName: "Position (mm)",
    };
    const option = timeSeriesOption(theme, config);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.name).toBe("Position (mm)");
  });

  it("does not include dataZoom by default", () => {
    const option = timeSeriesOption(theme, basicConfig);
    expect(option.dataZoom).toBeUndefined();
  });

  it("includes dataZoom when enabled", () => {
    const config: TimeSeriesConfig = { ...basicConfig, dataZoom: true };
    const option = timeSeriesOption(theme, config);
    const dz = option.dataZoom as Array<Record<string, unknown>>;
    expect(dz).toHaveLength(2);
    expect(dz[0].type).toBe("inside");
    expect(dz[1].type).toBe("slider");
  });

  it("sets xAxis window when provided", () => {
    const config: TimeSeriesConfig = {
      ...basicConfig,
      window: { min: 1000, max: 3000 },
    };
    const option = timeSeriesOption(theme, config);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.min).toBe(1000);
    expect(xAxis.max).toBe(3000);
  });

  it("does not set xAxis window when not provided", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.min).toBeUndefined();
    expect(xAxis.max).toBeUndefined();
  });

  it("works with dark theme", () => {
    const dark = CHART_THEMES.dark;
    const option = timeSeriesOption(dark, basicConfig);
    expect(option.backgroundColor).toBe(dark.background);
  });

  it("includes formatAxisTick on yAxis", () => {
    const option = timeSeriesOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, Record<string, unknown>>;
    expect(typeof yAxis.axisLabel.formatter).toBe("function");
  });
});
