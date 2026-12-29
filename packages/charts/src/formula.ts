export interface FormulaSeriesConfig {
  name: string;
  data: [number, number][];
  dashStyle?: "dashed" | "dotted" | "solid";
}

export function formulaSeriesConfig(config: FormulaSeriesConfig) {
  return {
    name: config.name,
    type: "line" as const,
    data: config.data,
    showSymbol: false,
    lineStyle: {
      type: (config.dashStyle ?? "dashed") as "dashed" | "dotted" | "solid",
    },
  };
}
