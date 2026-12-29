import { describe, it, expect } from "vitest";
import { archiverOption } from "./archiver";
import { CHART_THEMES } from "./theme";
import type { ArchiverConfig, ArchiverSeries } from "./archiver";

const theme = CHART_THEMES.light;

const basicSeries: ArchiverSeries = {
  name: "PV:Temp",
  data: [
    [1000, 25.0],
    [2000, 25.5],
    [3000, 26.0],
  ],
};

const basicConfig: ArchiverConfig = {
  series: [basicSeries],
};

describe("archiverOption", () => {
  it("returns an option with time xAxis", () => {
    const option = archiverOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe("time");
  });

  it("returns an option with value yAxis", () => {
    const option = archiverOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.type).toBe("value");
  });

  it("sets yAxisName when provided", () => {
    const config: ArchiverConfig = {
      ...basicConfig,
      yAxisName: "Temperature (K)",
    };
    const option = archiverOption(theme, config);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.name).toBe("Temperature (K)");
  });

  it("maps series to line type", () => {
    const option = archiverOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].type).toBe("line");
    expect(series[0].name).toBe("PV:Temp");
  });

  it("hides symbols on series", () => {
    const option = archiverOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].showSymbol).toBe(false);
  });

  it("uses lttb sampling", () => {
    const option = archiverOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].sampling).toBe("lttb");
  });

  it("includes dataZoom by default", () => {
    const option = archiverOption(theme, basicConfig);
    const dz = option.dataZoom as Array<Record<string, unknown>>;
    expect(dz).toBeDefined();
    expect(dz).toHaveLength(2);
    expect(dz[0].type).toBe("inside");
    expect(dz[1].type).toBe("slider");
  });

  it("disables dataZoom when explicitly set to false", () => {
    const config: ArchiverConfig = { ...basicConfig, dataZoom: false };
    const option = archiverOption(theme, config);
    expect(option.dataZoom).toBeUndefined();
  });

  it("produces only the main series when no bands", () => {
    const option = archiverOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
  });

  it("adds lower and upper band series when bands are provided", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [
        [1000, 25.0],
        [2000, 25.5],
      ],
      bands: [
        [1000, 24.0, 26.0],
        [2000, 24.5, 26.5],
      ],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(3);
    expect(series[0].name).toBe("PV:Temp");
    expect(series[1].name).toBe("PV:Temp (lower)");
    expect(series[2].name).toBe("PV:Temp (upper)");
  });

  it("band series are silent", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[1].silent).toBe(true);
    expect(series[2].silent).toBe(true);
  });

  it("band series have zero-width lines", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(
      (series[1].lineStyle as Record<string, unknown>).width
    ).toBe(0);
    expect(
      (series[2].lineStyle as Record<string, unknown>).width
    ).toBe(0);
  });

  it("lower band maps min values directly", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const lowerData = series[1].data as number[][];
    expect(lowerData[0]).toEqual([1000, 24.0]);
  });

  it("upper band maps (max - min) for correct stack rendering", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const upperData = series[2].data as number[][];
    expect(upperData[0]).toEqual([1000, 2.0]);
  });

  it("band series use matching stack names", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[1].stack).toBe("PV:Temp-band");
    expect(series[2].stack).toBe("PV:Temp-band");
  });

  it("band series suppress tooltip", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect((series[1].tooltip as Record<string, unknown>).show).toBe(false);
    expect((series[2].tooltip as Record<string, unknown>).show).toBe(false);
  });

  it("lower band has transparent areaStyle, upper band has visible areaStyle", () => {
    const seriesWithBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [[1000, 24.0, 26.0]],
    };
    const config: ArchiverConfig = { series: [seriesWithBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect((series[1].areaStyle as Record<string, unknown>).opacity).toBe(0);
    expect((series[2].areaStyle as Record<string, unknown>).opacity).toBe(0.15);
  });

  it("main series disables emphasis", () => {
    const option = archiverOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect((series[0].emphasis as Record<string, unknown>).disabled).toBe(true);
  });

  it("handles mixed series with and without bands", () => {
    const config: ArchiverConfig = {
      series: [
        {
          name: "A",
          data: [[1000, 1]],
          bands: [[1000, 0.5, 1.5]],
        },
        {
          name: "B",
          data: [[1000, 2]],
        },
      ],
    };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(4);
    expect(series[0].name).toBe("A");
    expect(series[1].name).toBe("A (lower)");
    expect(series[2].name).toBe("A (upper)");
    expect(series[3].name).toBe("B");
  });

  it("handles empty bands array (does not produce band series)", () => {
    const seriesWithEmptyBands: ArchiverSeries = {
      name: "PV:Temp",
      data: [[1000, 25.0]],
      bands: [],
    };
    const config: ArchiverConfig = { series: [seriesWithEmptyBands] };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
  });

  it("handles multiple archiver series", () => {
    const config: ArchiverConfig = {
      series: [
        { name: "A", data: [[1000, 1]] },
        { name: "B", data: [[1000, 2]] },
      ],
    };
    const option = archiverOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
    expect(series[0].name).toBe("A");
    expect(series[1].name).toBe("B");
  });

  it("applies custom colors", () => {
    const config: ArchiverConfig = {
      ...basicConfig,
      colors: ["#ff0000"],
    };
    const option = archiverOption(theme, config);
    expect(option.color).toEqual(["#ff0000"]);
  });

  it("includes formatAxisTick on yAxis", () => {
    const option = archiverOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, Record<string, unknown>>;
    expect(typeof yAxis.axisLabel.formatter).toBe("function");
  });

  it("works with dark theme", () => {
    const dark = CHART_THEMES.dark;
    const option = archiverOption(dark, basicConfig);
    expect(option.backgroundColor).toBe(dark.background);
  });
});
