import React, { useState, useMemo } from "react";
import {
  SWAPPSChart,
  useChartTheme,
  timeSeriesOption,
  waveformOption,
  scatterOption,
  eventOption,
  archiverOption,
  formulaSeriesConfig,
  CATEGORICAL_PALETTE,
  seriesColor,
} from "@swapps/charts";
import type {
  TimeSeriesConfig,
  WaveformConfig,
  ScatterConfig,
  EventConfig,
  ArchiverConfig,
} from "@swapps/charts";

type ChartType = "timeSeries" | "waveform" | "scatter" | "event" | "archiver";

const hintStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  lineHeight: 1.4,
  color: "var(--cds-text-secondary, #525252)",
  margin: "0 0 0.5rem",
};
const sectionStyle: React.CSSProperties = {
  padding: "0.75rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "4px",
};
const sectionTitleStyle: React.CSSProperties = {
  margin: "0 0 0.25rem",
  fontSize: "0.875rem",
  fontWeight: 600,
};
const presetBtnStyle: React.CSSProperties = {
  textAlign: "left" as const,
  padding: "0.5rem 0.75rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "4px",
  background: "var(--cds-layer-01, #f4f4f4)",
  color: "var(--cds-text-primary, #161616)",
  cursor: "pointer",
  width: "100%",
};
const controlGroupStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  marginBottom: "0.5rem",
};
const labelStyle: React.CSSProperties = {
  minWidth: "6rem",
  fontSize: "0.8125rem",
  fontWeight: 500,
};
const tabBarStyle: React.CSSProperties = {
  display: "flex",
  gap: "0.25rem",
  marginBottom: "1rem",
  borderBottom: "2px solid var(--cds-border-subtle, #e0e0e0)",
  paddingBottom: 0,
};

function tabStyle(active: boolean): React.CSSProperties {
  return {
    padding: "0.5rem 1rem",
    border: "none",
    borderBottom: active ? "2px solid var(--cds-interactive, #0f62fe)" : "2px solid transparent",
    background: "none",
    color: active ? "var(--cds-text-primary, #161616)" : "var(--cds-text-secondary, #525252)",
    fontWeight: active ? 600 : 400,
    fontSize: "0.8125rem",
    cursor: "pointer",
    marginBottom: "-2px",
  };
}

function generateSineData(
  points: number,
  freq: number,
  amplitude: number,
  offset: number,
  noise: number
): [number, number][] {
  const now = Date.now();
  return Array.from({ length: points }, (_, i) => {
    const t = now - (points - i) * 100;
    const v = amplitude * Math.sin((2 * Math.PI * freq * i) / points) + offset;
    return [t, v + (Math.random() - 0.5) * noise] as [number, number];
  });
}

function generateWaveform(
  points: number,
  fn: (x: number) => number
): number[] {
  return Array.from({ length: points }, (_, i) => fn(i / points));
}

function generateScatterData(
  count: number,
  xRange: [number, number],
  yRange: [number, number]
): number[][] {
  return Array.from({ length: count }, () => [
    xRange[0] + Math.random() * (xRange[1] - xRange[0]),
    yRange[0] + Math.random() * (yRange[1] - yRange[0]),
  ]);
}

const chartTypeLabels: Record<ChartType, string> = {
  timeSeries: "Time Series",
  waveform: "Waveform",
  scatter: "Scatter",
  event: "Event",
  archiver: "Archiver",
};

export default function SWAPPSChartDemo() {
  const theme = useChartTheme();
  const mode = theme.background === "#161616" ? "dark" : "light";
  const [chartType, setChartType] = useState<ChartType>("timeSeries");
  const [seriesCount, setSeriesCount] = useState(2);
  const [pointCount, setPointCount] = useState(200);
  const [dataZoom, setDataZoom] = useState(true);
  const [showFormula, setShowFormula] = useState(false);
  const [preset, setPreset] = useState("bpm");

  const palette = CATEGORICAL_PALETTE[mode];

  const option = useMemo(() => {
    switch (chartType) {
      case "timeSeries": {
        const configs: Record<string, TimeSeriesConfig> = {
          bpm: {
            series: Array.from({ length: seriesCount }, (_, i) => ({
              name: `BPM ${["X", "Y", "Z"][i] ?? i + 1}`,
              data: generateSineData(pointCount, 1 + i * 0.5, 0.3 + i * 0.1, i * 0.5, 0.05),
            })),
            colors: palette.slice(0, seriesCount) as string[],
            dataZoom,
            yAxisName: "Position (mm)",
          },
          vacuum: {
            series: [
              {
                name: "Gauge 1",
                data: generateSineData(pointCount, 0.3, 2e-9, 5e-9, 1e-10),
              },
              {
                name: "Gauge 2",
                data: generateSineData(pointCount, 0.5, 1e-9, 3e-9, 5e-11),
              },
            ].slice(0, seriesCount),
            colors: palette.slice(0, seriesCount) as string[],
            dataZoom,
            yAxisName: "Pressure (Torr)",
          },
          temperature: {
            series: Array.from({ length: seriesCount }, (_, i) => ({
              name: `Sensor ${i + 1}`,
              data: generateSineData(pointCount, 0.2, 2 + i, 20 + i * 5, 0.3),
            })),
            colors: palette.slice(0, seriesCount) as string[],
            dataZoom,
            yAxisName: "Temperature (K)",
          },
        };
        const cfg = configs[preset] ?? configs.bpm;
        const opt = timeSeriesOption(theme, cfg);

        if (showFormula && cfg.series.length > 0) {
          const avgData: [number, number][] = cfg.series[0].data.map(([t, v], idx) => {
            let sum = v;
            for (let s = 1; s < cfg.series.length; s++) {
              sum += cfg.series[s].data[idx]?.[1] ?? 0;
            }
            return [t, sum / cfg.series.length];
          });
          (opt.series as unknown[]).push(
            formulaSeriesConfig({ name: "Average", data: avgData, dashStyle: "dashed" })
          );
        }
        return opt;
      }
      case "waveform": {
        const configs: Record<string, WaveformConfig> = {
          sine: {
            series: Array.from({ length: seriesCount }, (_, i) => ({
              name: `Channel ${i + 1}`,
              data: generateWaveform(pointCount, (x) =>
                Math.sin(2 * Math.PI * (1 + i) * x) * (1 - i * 0.2)
              ),
            })),
            colors: palette.slice(0, seriesCount) as string[],
            xAxisName: "Sample",
            yAxisName: "Amplitude (V)",
          },
          rf: {
            series: [
              {
                name: "RF Cavity",
                data: generateWaveform(pointCount, (x) =>
                  Math.sin(2 * Math.PI * 5 * x) * Math.exp(-3 * x)
                ),
              },
            ],
            colors: [palette[0]] as string[],
            xAxisName: "Time (us)",
            yAxisName: "Field (MV/m)",
          },
        };
        return waveformOption(theme, configs[preset] ?? configs.sine);
      }
      case "scatter": {
        const configs: Record<string, ScatterConfig> = {
          correlation: {
            series: Array.from({ length: seriesCount }, (_, i) => ({
              name: `Run ${i + 1}`,
              data: generateScatterData(pointCount, [0, 10], [0, 10]),
            })),
            colors: palette.slice(0, seriesCount) as string[],
            xAxisName: "Energy (GeV)",
            yAxisName: "Current (mA)",
          },
          colormap: {
            series: [
              {
                name: "Phase space",
                data: Array.from({ length: pointCount }, () => {
                  const x = (Math.random() - 0.5) * 10;
                  const y = (Math.random() - 0.5) * 10;
                  return [x, y, Math.sqrt(x * x + y * y)];
                }),
              },
            ],
            visualMap: {
              dimension: 2,
              min: 0,
              max: 7,
              colors: ["#009d9a", "#f1c21b", "#da1e28"],
              label: "Radius",
            },
            xAxisName: "X (mm)",
            yAxisName: "Y (mm)",
          },
        };
        return scatterOption(theme, configs[preset] ?? configs.correlation);
      }
      case "event": {
        const now = Date.now();
        const configs: Record<string, EventConfig> = {
          operations: {
            events: [
              { time: now - 3600000, label: "Beam on", category: "Operations" },
              { time: now - 2400000, label: "Energy ramp", category: "Operations" },
              { time: now - 1800000, label: "RF trip", category: "Faults" },
              { time: now - 1200000, label: "RF restored", category: "Operations" },
              { time: now - 600000, label: "Vacuum spike", category: "Faults" },
              { time: now - 300000, label: "BPM recal", category: "Maintenance" },
              { time: now, label: "Stable beam", category: "Operations" },
            ],
            categories: ["Operations", "Faults", "Maintenance"],
            markLines: true,
            colors: palette.slice(0, 3) as string[],
          },
          minimal: {
            events: [
              { time: now - 2000000, label: "Start" },
              { time: now - 1000000, label: "Checkpoint" },
              { time: now, label: "End" },
            ],
            markLines: false,
          },
        };
        return eventOption(theme, configs[preset] ?? configs.operations);
      }
      case "archiver": {
        const now = Date.now();
        const configs: Record<string, ArchiverConfig> = {
          historical: {
            series: Array.from({ length: seriesCount }, (_, i) => {
              const data: [number, number][] = Array.from(
                { length: pointCount },
                (_, j) => {
                  const t = now - (pointCount - j) * 60000;
                  const v =
                    25 + i * 5 + Math.sin((j / 50) * (1 + i * 0.3)) * 2;
                  return [t, v + (Math.random() - 0.5) * 0.5];
                }
              );
              const bands: [number, number, number][] = data.map(([t, v]) => [
                t,
                v - 0.5 - Math.random() * 0.5,
                v + 0.5 + Math.random() * 0.5,
              ]);
              return {
                name: `PV:TEMP:${i + 1}`,
                data,
                bands,
              };
            }),
            colors: palette.slice(0, seriesCount) as string[],
            yAxisName: "Temperature (K)",
          },
          nobands: {
            series: [
              {
                name: "PV:CURRENT",
                data: Array.from({ length: pointCount }, (_, j) => {
                  const t = now - (pointCount - j) * 60000;
                  return [t, 250 + Math.sin(j / 30) * 10 + Math.random() * 2] as [number, number];
                }),
              },
            ],
            colors: [palette[0]] as string[],
            yAxisName: "Current (mA)",
          },
        };
        return archiverOption(theme, configs[preset] ?? configs.historical);
      }
    }
  }, [chartType, seriesCount, pointCount, dataZoom, showFormula, preset, theme, palette, mode]);

  const presetsForType: Record<ChartType, Array<{ id: string; label: string; description: string }>> = {
    timeSeries: [
      { id: "bpm", label: "BPM Readings", description: "Beam position monitor traces" },
      { id: "vacuum", label: "Vacuum Pressure", description: "Ion gauge readings" },
      { id: "temperature", label: "Temperature", description: "Cryostat sensors" },
    ],
    waveform: [
      { id: "sine", label: "Multi-channel Sine", description: "Overlaid sine waveforms" },
      { id: "rf", label: "RF Cavity Pulse", description: "Decaying RF field" },
    ],
    scatter: [
      { id: "correlation", label: "Correlation Plot", description: "Multi-run scatter data" },
      { id: "colormap", label: "Phase Space", description: "Color-mapped third dimension" },
    ],
    event: [
      { id: "operations", label: "Operations Log", description: "Categorized events with markLines" },
      { id: "minimal", label: "Simple Timeline", description: "Basic event markers" },
    ],
    archiver: [
      { id: "historical", label: "With Error Bands", description: "Binned historical data" },
      { id: "nobands", label: "Without Bands", description: "Plain historical trace" },
    ],
  };

  const handleTypeChange = (type: ChartType) => {
    setChartType(type);
    const firstPreset = presetsForType[type][0];
    if (firstPreset) setPreset(firstPreset.id);
    if (type === "event") setSeriesCount(1);
  };

  return (
    <div>
      <h1>SWAPPSChart</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        ECharts wrapper component with theme-aware styling, chart-type factories,
        and categorical palettes from Carbon data-viz tokens.
      </p>

      <div style={tabBarStyle}>
        {(Object.keys(chartTypeLabels) as ChartType[]).map((type) => (
          <button key={type} style={tabStyle(type === chartType)} onClick={() => handleTypeChange(type)}>
            {chartTypeLabels[type]}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0, position: "sticky", top: "4.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div
            style={{
              border: "1px solid var(--cds-border-subtle, #e0e0e0)",
              borderRadius: "4px",
              padding: "1rem",
              height: "400px",
              background: "var(--cds-layer-01, #f4f4f4)",
            }}
          >
            <SWAPPSChart option={option} ariaLabel={`${chartTypeLabels[chartType]} chart demo`} />
          </div>

          <div style={{ ...sectionStyle, fontSize: "0.75rem" }}>
            <h3 style={sectionTitleStyle}>Palette Preview</h3>
            <div style={{ display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
              {CATEGORICAL_PALETTE[mode].map((color, i) => (
                <div
                  key={i}
                  title={`${color} (index ${i})`}
                  style={{
                    width: "2rem",
                    height: "1.25rem",
                    background: color,
                    borderRadius: "2px",
                    border: `1px solid ${theme.gridLine}`,
                  }}
                />
              ))}
            </div>
            <p style={{ ...hintStyle, marginTop: "0.5rem" }}>
              {mode} mode — 14 categorical colors from Carbon data-viz tokens.
              Use <code style={{ fontSize: "0.6875rem" }}>seriesColor(index, "{mode}")</code> to cycle.
            </p>
          </div>
        </div>

        <div style={{ width: 300, flexShrink: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Presets</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              {presetsForType[chartType].map((p) => (
                <button key={p.id} style={presetBtnStyle} onClick={() => setPreset(p.id)}>
                  <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{p.label}</div>
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)" }}>
                    {p.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Data Controls</h3>
            {chartType !== "event" && (
              <div style={controlGroupStyle}>
                <label style={labelStyle} htmlFor="chart-series">Series</label>
                <input
                  id="chart-series"
                  type="range"
                  min={1}
                  max={5}
                  value={seriesCount}
                  onChange={(e) => setSeriesCount(Number(e.target.value))}
                  style={{ flex: 1 }}
                />
                <span style={{ minWidth: "1.5rem", textAlign: "right", fontFamily: "monospace", fontSize: "0.8125rem" }}>
                  {seriesCount}
                </span>
              </div>
            )}
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="chart-points">Points</label>
              <input
                id="chart-points"
                type="range"
                min={50}
                max={1000}
                step={50}
                value={pointCount}
                onChange={(e) => setPointCount(Number(e.target.value))}
                style={{ flex: 1 }}
              />
              <span style={{ minWidth: "2.5rem", textAlign: "right", fontFamily: "monospace", fontSize: "0.8125rem" }}>
                {pointCount}
              </span>
            </div>
            {(chartType === "timeSeries" || chartType === "archiver") && (
              <div style={controlGroupStyle}>
                <label style={labelStyle}>DataZoom</label>
                <input type="checkbox" checked={dataZoom} onChange={(e) => setDataZoom(e.target.checked)} />
              </div>
            )}
            {chartType === "timeSeries" && (
              <div style={controlGroupStyle}>
                <label style={labelStyle}>Formula overlay</label>
                <input type="checkbox" checked={showFormula} onChange={(e) => setShowFormula(e.target.checked)} />
              </div>
            )}
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Usage</h3>
            <pre
              style={{
                fontSize: "0.6875rem",
                lineHeight: 1.5,
                background: "var(--cds-layer-02, #e0e0e0)",
                padding: "0.5rem",
                borderRadius: "4px",
                overflow: "auto",
                margin: 0,
              }}
            >
              {chartType === "timeSeries"
                ? `import { SWAPPSChart, useChartTheme,
  timeSeriesOption } from '@swapps/charts';

const theme = useChartTheme();
const option = timeSeriesOption(theme, {
  series: [{ name: 'BPM X', data }],
  dataZoom: true,
});

<SWAPPSChart option={option} />`
                : chartType === "waveform"
                ? `import { SWAPPSChart, useChartTheme,
  waveformOption } from '@swapps/charts';

const theme = useChartTheme();
const option = waveformOption(theme, {
  series: [{ name: 'Ch1', data: samples }],
  xAxisName: 'Sample',
});

<SWAPPSChart option={option} />`
                : chartType === "scatter"
                ? `import { SWAPPSChart, useChartTheme,
  scatterOption } from '@swapps/charts';

const theme = useChartTheme();
const option = scatterOption(theme, {
  series: [{ name: 'Run 1', data }],
  xAxisName: 'Energy (GeV)',
});

<SWAPPSChart option={option} />`
                : chartType === "event"
                ? `import { SWAPPSChart, useChartTheme,
  eventOption } from '@swapps/charts';

const theme = useChartTheme();
const option = eventOption(theme, {
  events: [
    { time: ts, label: 'Trip', category: 'Faults' },
  ],
  markLines: true,
});

<SWAPPSChart option={option} />`
                : `import { SWAPPSChart, useChartTheme,
  archiverOption } from '@swapps/charts';

const theme = useChartTheme();
const option = archiverOption(theme, {
  series: [{ name: 'PV:TEMP', data, bands }],
  yAxisName: 'Temperature (K)',
});

<SWAPPSChart option={option} />`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
