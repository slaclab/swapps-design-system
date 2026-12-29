import { describe, it, expect } from "vitest";
import { scatterOption } from "./scatter";
import { CHART_THEMES } from "./theme";
import type { ScatterConfig } from "./scatter";

const theme = CHART_THEMES.light;

const basicConfig: ScatterConfig = {
  series: [
    {
      name: "Points",
      data: [
        [1, 2],
        [3, 4],
        [5, 6],
      ],
    },
  ],
};

describe("scatterOption", () => {
  it("returns an option with value xAxis", () => {
    const option = scatterOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe("value");
  });

  it("returns an option with value yAxis", () => {
    const option = scatterOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.type).toBe("value");
  });

  it("uses item tooltip trigger", () => {
    const option = scatterOption(theme, basicConfig);
    const tooltip = option.tooltip as Record<string, unknown>;
    expect(tooltip.trigger).toBe("item");
  });

  it("maps series to scatter type", () => {
    const option = scatterOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].type).toBe("scatter");
    expect(series[0].name).toBe("Points");
  });

  it("passes data through", () => {
    const option = scatterOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].data).toEqual(basicConfig.series[0].data);
  });

  it("defaults symbolSize to 4", () => {
    const option = scatterOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbolSize).toBe(4);
  });

  it("uses custom symbolSize when provided", () => {
    const config: ScatterConfig = { ...basicConfig, symbolSize: 10 };
    const option = scatterOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbolSize).toBe(10);
  });

  it("sets xAxisName when provided", () => {
    const config: ScatterConfig = {
      ...basicConfig,
      xAxisName: "Energy (GeV)",
    };
    const option = scatterOption(theme, config);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.name).toBe("Energy (GeV)");
  });

  it("sets yAxisName when provided", () => {
    const config: ScatterConfig = {
      ...basicConfig,
      yAxisName: "Current (mA)",
    };
    const option = scatterOption(theme, config);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.name).toBe("Current (mA)");
  });

  it("does not include visualMap by default", () => {
    const option = scatterOption(theme, basicConfig);
    expect(option.visualMap).toBeUndefined();
  });

  it("includes visualMap when configured", () => {
    const config: ScatterConfig = {
      series: [{ name: "P", data: [[1, 2, 50]] }],
      visualMap: {
        dimension: 2,
        min: 0,
        max: 100,
        colors: ["#blue", "#red"],
        label: "Temperature",
      },
    };
    const option = scatterOption(theme, config);
    const vm = option.visualMap as Array<Record<string, unknown>>;
    expect(vm).toBeDefined();
    expect(vm).toHaveLength(1);
    expect(vm[0].dimension).toBe(2);
    expect(vm[0].min).toBe(0);
    expect(vm[0].max).toBe(100);
  });

  it("includes label text in visualMap when provided", () => {
    const config: ScatterConfig = {
      series: [{ name: "P", data: [[1, 2, 50]] }],
      visualMap: {
        dimension: 2,
        min: 0,
        max: 100,
        colors: ["#0000ff", "#ff0000"],
        label: "Temp",
      },
    };
    const option = scatterOption(theme, config);
    const vm = option.visualMap as Array<Record<string, unknown>>;
    expect(vm[0].text).toEqual(["Temp"]);
  });

  it("omits visualMap text when no label", () => {
    const config: ScatterConfig = {
      series: [{ name: "P", data: [[1, 2, 50]] }],
      visualMap: {
        dimension: 2,
        min: 0,
        max: 100,
        colors: ["#0000ff", "#ff0000"],
      },
    };
    const option = scatterOption(theme, config);
    const vm = option.visualMap as Array<Record<string, unknown>>;
    expect(vm[0].text).toBeUndefined();
  });

  it("handles multiple series", () => {
    const config: ScatterConfig = {
      series: [
        { name: "A", data: [[1, 2]] },
        { name: "B", data: [[3, 4]] },
      ],
    };
    const option = scatterOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
  });

  it("applies custom colors", () => {
    const config: ScatterConfig = {
      ...basicConfig,
      colors: ["#ff0000"],
    };
    const option = scatterOption(theme, config);
    expect(option.color).toEqual(["#ff0000"]);
  });

  it("includes formatAxisTick on both axes", () => {
    const option = scatterOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, Record<string, unknown>>;
    const yAxis = option.yAxis as Record<string, Record<string, unknown>>;
    expect(typeof xAxis.axisLabel.formatter).toBe("function");
    expect(typeof yAxis.axisLabel.formatter).toBe("function");
  });

  it("visualMap inRange carries the provided colors", () => {
    const colors = ["#0000ff", "#ff0000"];
    const config: ScatterConfig = {
      series: [{ name: "P", data: [[1, 2, 50]] }],
      visualMap: { dimension: 2, min: 0, max: 100, colors },
    };
    const option = scatterOption(theme, config);
    const vm = option.visualMap as Array<Record<string, unknown>>;
    const inRange = vm[0].inRange as Record<string, unknown>;
    expect(inRange.color).toEqual(colors);
  });

  it("visualMap textStyle uses theme secondary color", () => {
    const config: ScatterConfig = {
      series: [{ name: "P", data: [[1, 2, 50]] }],
      visualMap: {
        dimension: 2,
        min: 0,
        max: 100,
        colors: ["#0000ff", "#ff0000"],
      },
    };
    const option = scatterOption(theme, config);
    const vm = option.visualMap as Array<Record<string, unknown>>;
    const textStyle = vm[0].textStyle as Record<string, unknown>;
    expect(textStyle.color).toBe(theme.textSecondary);
  });
});
