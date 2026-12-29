import { describe, it, expect } from "vitest";
import { formulaSeriesConfig } from "./formula";

describe("formulaSeriesConfig", () => {
  const sampleData: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 4],
  ];

  it("returns a line series config", () => {
    const result = formulaSeriesConfig({ name: "avg", data: sampleData });
    expect(result.type).toBe("line");
  });

  it("sets the name from config", () => {
    const result = formulaSeriesConfig({ name: "Formula A", data: sampleData });
    expect(result.name).toBe("Formula A");
  });

  it("passes data through", () => {
    const result = formulaSeriesConfig({ name: "f", data: sampleData });
    expect(result.data).toBe(sampleData);
  });

  it("hides symbols", () => {
    const result = formulaSeriesConfig({ name: "f", data: sampleData });
    expect(result.showSymbol).toBe(false);
  });

  it("defaults to dashed line style", () => {
    const result = formulaSeriesConfig({ name: "f", data: sampleData });
    expect(result.lineStyle.type).toBe("dashed");
  });

  it("uses dotted style when specified", () => {
    const result = formulaSeriesConfig({
      name: "f",
      data: sampleData,
      dashStyle: "dotted",
    });
    expect(result.lineStyle.type).toBe("dotted");
  });

  it("uses solid style when specified", () => {
    const result = formulaSeriesConfig({
      name: "f",
      data: sampleData,
      dashStyle: "solid",
    });
    expect(result.lineStyle.type).toBe("solid");
  });

  it("works with empty data array", () => {
    const result = formulaSeriesConfig({ name: "f", data: [] });
    expect(result.data).toEqual([]);
    expect(result.type).toBe("line");
  });
});
