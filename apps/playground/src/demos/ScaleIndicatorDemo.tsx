import React, { useState } from "react";
import { ScaleIndicator } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

interface ThresholdState {
  lolo?: number;
  low?: number;
  high?: number;
  hihi?: number;
}

const scenarios = [
  {
    id: "temperature",
    label: "Temperature",
    description: "Coolant temperature with alarm limits.",
    state: { value: 72.5, min: 0, max: 150, units: "°C", orientation: "horizontal" as const, showValue: true, showTicks: true, tickCount: 5, thresholds: { lolo: 10, low: 30, high: 100, hihi: 130 } as ThresholdState, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "pressure",
    label: "Vacuum pressure",
    description: "Gauge with minor alarm.",
    state: { value: 65, min: 0, max: 100, units: "%", orientation: "horizontal" as const, showValue: true, showTicks: true, tickCount: 5, thresholds: { low: 20, high: 80, hihi: 95 } as ThresholdState, alarmSeverity: "minor" as AlarmSeverity, connected: true },
  },
  {
    id: "vertical",
    label: "Tank level (vertical)",
    description: "Vertical gauge for fill levels.",
    state: { value: 320, min: 0, max: 500, units: "L", orientation: "vertical" as const, showValue: true, showTicks: true, tickCount: 6, thresholds: { lolo: 50, low: 100, high: 400, hihi: 450 } as ThresholdState, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "simple",
    label: "Simple (no thresholds)",
    description: "Plain bar gauge without alarm zones.",
    state: { value: 42, min: 0, max: 100, units: "%", orientation: "horizontal" as const, showValue: true, showTicks: true, tickCount: 5, thresholds: undefined as ThresholdState | undefined, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "Sensor offline.",
    state: { value: 50, min: 0, max: 100, units: "°C", orientation: "horizontal" as const, showValue: true, showTicks: true, tickCount: 5, thresholds: { low: 20, high: 80 } as ThresholdState, alarmSeverity: "none" as AlarmSeverity, connected: false },
  },
];

const severities: AlarmSeverity[] = ["none", "minor", "warning", "major", "invalid", "disconnected"];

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
  minWidth: "5rem",
  fontSize: "0.8125rem",
  fontWeight: 500,
};

export default function ScaleIndicatorDemo() {
  const [value, setValue] = useState(72.5);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(150);
  const [units, setUnits] = useState("°C");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [showValue, setShowValue] = useState(true);
  const [showTicks, setShowTicks] = useState(true);
  const [tickCount, setTickCount] = useState(5);
  const [useThresholds, setUseThresholds] = useState(true);
  const [lolo, setLolo] = useState(10);
  const [low, setLow] = useState(30);
  const [high, setHigh] = useState(100);
  const [hihi, setHihi] = useState(130);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const thresholds = useThresholds ? { lolo, low, high, hihi } : undefined;

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setValue(s.state.value);
    setMin(s.state.min);
    setMax(s.state.max);
    setUnits(s.state.units);
    setOrientation(s.state.orientation);
    setShowValue(s.state.showValue);
    setShowTicks(s.state.showTicks);
    setTickCount(s.state.tickCount);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
    if (s.state.thresholds) {
      setUseThresholds(true);
      setLolo(s.state.thresholds.lolo ?? s.state.min);
      setLow(s.state.thresholds.low ?? s.state.min);
      setHigh(s.state.thresholds.high ?? s.state.max);
      setHihi(s.state.thresholds.hihi ?? s.state.max);
    } else {
      setUseThresholds(false);
    }
  };

  return (
    <div>
      <h1>ScaleIndicator</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        A linear gauge that shows a numeric value within a defined range, with
        optional alarm-threshold bands. Text and bar color never change for
        alarm state — a dedicated indicator icon shows alarm severity.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        {/* Preview */}
        <div
          style={{
            flex: "1 1 0%",
            minWidth: 0,
            position: "sticky",
            top: "4.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div
            style={{
              border: "1px solid var(--cds-border-subtle, #e0e0e0)",
              borderRadius: "4px",
              padding: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "8rem",
              background: "var(--cds-layer-01, #f4f4f4)",
            }}
          >
            <ScaleIndicator
              value={value}
              min={min}
              max={max}
              units={units}
              orientation={orientation}
              showValue={showValue}
              showTicks={showTicks}
              tickCount={tickCount}
              thresholds={thresholds}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>
        </div>

        {/* Controls */}
        <div style={{ width: 300, flexShrink: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Presets</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              {scenarios.map((s) => (
                <button key={s.id} style={presetBtnStyle} onClick={() => applyScenario(s.id)}>
                  <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{s.label}</div>
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)" }}>{s.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Value &amp; Range</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-value">Value</label>
              <input id="scale-value" type="number" step="any" value={value} onChange={(e) => setValue(parseFloat(e.target.value) || 0)} style={{ flex: 1, fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-min">Min</label>
              <input id="scale-min" type="number" value={min} onChange={(e) => setMin(parseFloat(e.target.value) || 0)} style={{ width: "5rem", fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-max">Max</label>
              <input id="scale-max" type="number" value={max} onChange={(e) => setMax(parseFloat(e.target.value) || 0)} style={{ width: "5rem", fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-units">Units</label>
              <input id="scale-units" type="text" value={units} onChange={(e) => setUnits(e.target.value)} style={{ flex: 1 }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-orient">Orientation</label>
              <select id="scale-orient" value={orientation} onChange={(e) => setOrientation(e.target.value as "horizontal" | "vertical")} style={{ flex: 1 }}>
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertical</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Show value</label>
              <input type="checkbox" checked={showValue} onChange={(e) => setShowValue(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Show ticks</label>
              <input type="checkbox" checked={showTicks} onChange={(e) => setShowTicks(e.target.checked)} />
            </div>
            {showTicks && (
              <div style={controlGroupStyle}>
                <label style={labelStyle} htmlFor="scale-ticks">Tick count</label>
                <input id="scale-ticks" type="number" min={2} max={20} value={tickCount} onChange={(e) => setTickCount(parseInt(e.target.value, 10) || 2)} style={{ width: "4rem" }} />
              </div>
            )}
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Thresholds</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Enabled</label>
              <input type="checkbox" checked={useThresholds} onChange={(e) => setUseThresholds(e.target.checked)} />
            </div>
            {useThresholds && (
              <>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="scale-lolo">LoLo</label>
                  <input id="scale-lolo" type="number" step="any" value={lolo} onChange={(e) => setLolo(parseFloat(e.target.value) || 0)} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="scale-low">Low</label>
                  <input id="scale-low" type="number" step="any" value={low} onChange={(e) => setLow(parseFloat(e.target.value) || 0)} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="scale-high">High</label>
                  <input id="scale-high" type="number" step="any" value={high} onChange={(e) => setHigh(parseFloat(e.target.value) || 0)} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="scale-hihi">HiHi</label>
                  <input id="scale-hihi" type="number" step="any" value={hihi} onChange={(e) => setHihi(parseFloat(e.target.value) || 0)} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
              </>
            )}
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input type="checkbox" checked={connected} onChange={(e) => setConnected(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="scale-alarm">Severity</label>
              <select id="scale-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
