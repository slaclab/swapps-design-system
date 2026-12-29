import { describe, it, expect } from "vitest";
import { eventOption } from "./event";
import { CHART_THEMES } from "./theme";
import type { EventConfig, EventEntry } from "./event";

const theme = CHART_THEMES.light;

const basicEvents: EventEntry[] = [
  { time: 1000, label: "Start" },
  { time: 2000, label: "Stop" },
];

const basicConfig: EventConfig = { events: basicEvents };

describe("eventOption", () => {
  it("returns an option with time xAxis", () => {
    const option = eventOption(theme, basicConfig);
    const xAxis = option.xAxis as Record<string, unknown>;
    expect(xAxis.type).toBe("time");
  });

  it("hides the yAxis", () => {
    const option = eventOption(theme, basicConfig);
    const yAxis = option.yAxis as Record<string, unknown>;
    expect(yAxis.show).toBe(false);
  });

  it("maps events to scatter series", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
    expect(series[0].type).toBe("scatter");
  });

  it("uses default category name 'Events' when no category", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].name).toBe("Events");
  });

  it("uses diamond symbol by default", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbol).toBe("diamond");
  });

  it("uses custom symbol when provided", () => {
    const config: EventConfig = { events: basicEvents, symbol: "circle" };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbol).toBe("circle");
  });

  it("uses default symbolSize of 10", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbolSize).toBe(10);
  });

  it("uses custom symbolSize when provided", () => {
    const config: EventConfig = { events: basicEvents, symbolSize: 20 };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].symbolSize).toBe(20);
  });

  it("maps event data to [time, 0] pairs", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    const data = series[0].data as number[][];
    expect(data).toEqual([
      [1000, 0],
      [2000, 0],
    ]);
  });

  it("converts Date objects to timestamps", () => {
    const date = new Date("2026-01-15T00:00:00Z");
    const config: EventConfig = {
      events: [{ time: date, label: "Event" }],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const data = series[0].data as number[][];
    expect(data[0][0]).toBe(date.getTime());
  });

  it("passes string timestamps through", () => {
    const config: EventConfig = {
      events: [{ time: "2026-01-15", label: "Event" }],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const data = series[0].data as unknown[][];
    expect(data[0][0]).toBe("2026-01-15");
  });

  it("groups events by category", () => {
    const config: EventConfig = {
      events: [
        { time: 1000, category: "Faults", label: "Trip" },
        { time: 2000, category: "Operations", label: "Start" },
        { time: 3000, category: "Faults", label: "Reset" },
      ],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(2);
    expect(series[0].name).toBe("Faults");
    expect(series[1].name).toBe("Operations");
    const faultData = series[0].data as number[][];
    expect(faultData).toHaveLength(2);
    const opsData = series[1].data as number[][];
    expect(opsData).toHaveLength(1);
  });

  it("respects explicit categories order", () => {
    const config: EventConfig = {
      events: [
        { time: 1000, category: "B", label: "b" },
        { time: 2000, category: "A", label: "a" },
      ],
      categories: ["A", "B"],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].name).toBe("A");
    expect(series[1].name).toBe("B");
  });

  it("does not include markLines by default", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series[0].markLine).toBeUndefined();
  });

  it("includes markLines when enabled", () => {
    const config: EventConfig = { events: basicEvents, markLines: true };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const markLine = series[0].markLine as Record<string, unknown>;
    expect(markLine).toBeDefined();
    expect(markLine.silent).toBe(true);
    expect(markLine.symbol).toBe("none");
    const mlData = markLine.data as Array<Record<string, unknown>>;
    expect(mlData).toHaveLength(2);
    expect(mlData[0].xAxis).toBe(1000);
    expect(mlData[1].xAxis).toBe(2000);
  });

  it("applies custom colors", () => {
    const config: EventConfig = {
      events: basicEvents,
      colors: ["#ff0000"],
    };
    const option = eventOption(theme, config);
    expect(option.color).toEqual(["#ff0000"]);
  });

  it("handles empty events array", () => {
    const config: EventConfig = { events: [] };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(0);
  });

  it("sets label show and color", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    const label = series[0].label as Record<string, unknown>;
    expect(label.show).toBe(true);
    expect(label.color).toBe(theme.textPrimary);
  });

  it("label formatter returns event label for valid dataIndex", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    const label = series[0].label as Record<string, unknown>;
    const formatter = label.formatter as (params: { dataIndex: number }) => string;
    expect(formatter({ dataIndex: 0 })).toBe("Start");
    expect(formatter({ dataIndex: 1 })).toBe("Stop");
  });

  it("label formatter returns empty string for missing label", () => {
    const config: EventConfig = {
      events: [{ time: 1000 }],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const label = series[0].label as Record<string, unknown>;
    const formatter = label.formatter as (params: { dataIndex: number }) => string;
    expect(formatter({ dataIndex: 0 })).toBe("");
  });

  it("label formatter returns empty string for out-of-bounds dataIndex", () => {
    const option = eventOption(theme, basicConfig);
    const series = option.series as Array<Record<string, unknown>>;
    const label = series[0].label as Record<string, unknown>;
    const formatter = label.formatter as (params: { dataIndex: number }) => string;
    expect(formatter({ dataIndex: 99 })).toBe("");
  });

  it("markLines convert Date objects to timestamps", () => {
    const date1 = new Date("2026-01-15T00:00:00Z");
    const date2 = new Date("2026-01-16T00:00:00Z");
    const config: EventConfig = {
      events: [
        { time: date1, label: "A" },
        { time: date2, label: "B" },
      ],
      markLines: true,
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    const markLine = series[0].markLine as Record<string, unknown>;
    const mlData = markLine.data as Array<Record<string, unknown>>;
    expect(mlData[0].xAxis).toBe(date1.getTime());
    expect(mlData[1].xAxis).toBe(date2.getTime());
  });

  it("silently drops events whose category is not in explicit categories list", () => {
    const config: EventConfig = {
      events: [
        { time: 1000, category: "A", label: "a" },
        { time: 2000, category: "Unknown", label: "dropped" },
      ],
      categories: ["A"],
    };
    const option = eventOption(theme, config);
    const series = option.series as Array<Record<string, unknown>>;
    expect(series).toHaveLength(1);
    expect(series[0].name).toBe("A");
    const data = series[0].data as number[][];
    expect(data).toHaveLength(1);
  });
});
