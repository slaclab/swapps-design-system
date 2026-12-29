import { describe, it, expect } from "vitest";
import { waveformOption } from "./waveform";
import { CHART_THEMES } from "./theme";
import type { WaveformConfig } from "./waveform";

const theme = CHART_THEMES.light;

describe("waveformOption", () => {
  it("returns an option with value xAxis", () => {
    const config: WaveformConfig = {
      series: [{ name: "Waveform", data: [1, 2, 3] }],
    };
    const option = waveformOption(theme, config);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe("value");
  });

  it("returns an option with value yAxis", () => {
    const config: WaveformConfig = {
      series: [{ name: "Waveform", data: [1, 2, 3] }],
    };
    const option = waveformOption(theme, config);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.type).toBe("value");
  });

  it("normalizes plain number arrays to [index, value] pairs", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [10, 20, 30] }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].data).toEqual([
      [0, 10],
      [1, 20],
      [2, 30],
    ]);
  });

  it("passes [x, y] pair data through unchanged", () => {
    const pairData: [number, number][] = [
      [0.5, 10],
      [1.5, 20],
    ];
    const config: WaveformConfig = {
      series: [{ name: "W", data: pairData }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].data).toEqual(pairData);
  });

  it("handles empty data arrays", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [] }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].data).toEqual([]);
  });

  it("sets xAxisName when provided", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
      xAxisName: "Sample Index",
    };
    const option = waveformOption(theme, config);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.name).toBe("Sample Index");
  });

  it("sets yAxisName when provided", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
      yAxisName: "Amplitude (V)",
    };
    const option = waveformOption(theme, config);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.name).toBe("Amplitude (V)");
  });

  it("maps series to line type", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1, 2] }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].type).toBe("line");
  });

  it("hides symbols", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].showSymbol).toBe(false);
  });

  it("uses lttb sampling", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].sampling).toBe("lttb");
  });

  it("handles multiple series", () => {
    const config: WaveformConfig = {
      series: [
        { name: "A", data: [1, 2] },
        { name: "B", data: [3, 4] },
      ],
    };
    const option = waveformOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
  });

  it("applies custom colors", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
      colors: ["#ff0000"],
    };
    const option = waveformOption(theme, config);
    expect(option.color).toEqual(["#ff0000"]);
  });

  it("includes formatAxisTick on both axes", () => {
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1] }],
    };
    const option = waveformOption(theme, config);
    const xAxis = option.xAxis as Record<string, Record<string, unknown>>;
    const yAxis = option.yAxis as Record<string, Record<string, unknown>>;
    expect(typeof xAxis.axisLabel.formatter).toBe("function");
    expect(typeof yAxis.axisLabel.formatter).toBe("function");
  });

  it("works with dark theme", () => {
    const dark = CHART_THEMES.dark;
    const config: WaveformConfig = {
      series: [{ name: "W", data: [1, 2] }],
    };
    const option = waveformOption(dark, config);
    expect(option.backgroundColor).toBe(dark.background);
  });
});
