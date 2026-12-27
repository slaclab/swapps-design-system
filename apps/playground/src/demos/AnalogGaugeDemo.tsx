import React, { useState } from "react";
import { AnalogGauge } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

const scenarios = [
  {
    id: "rpm",
    label: "RPM gauge",
    description: "Engine/pump speed with thresholds.",
    state: { value: 1850, min: 0, max: 3000, units: "RPM", arcSpan: 270, showValue: true, showTicks: true, tickCount: 7, thresholds: { low: 500, high: 2500, hihi: 2800 } as Record<string, number> | undefined, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "temperature",
    label: "Temperature",
    description: "Coolant with full alarm limits.",
    state: { value: 72, min: 0, max: 150, units: "°C", arcSpan: 270, showValue: true, showTicks: true, tickCount: 6, thresholds: { lolo: 10, low: 30, high: 100, hihi: 130 } as Record<string, number> | undefined, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "half",
    label: "Half gauge (180°)",
    description: "Compact half-circle layout.",
    state: { value: 65, min: 0, max: 100, units: "%", arcSpan: 180, showValue: true, showTicks: true, tickCount: 5, thresholds: undefined as Record<string, number> | undefined, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "alarm",
    label: "Major alarm",
    description: "Value exceeding limits.",
    state: { value: 2900, min: 0, max: 3000, units: "RPM", arcSpan: 270, showValue: true, showTicks: true, tickCount: 7, thresholds: { low: 500, high: 2500, hihi: 2800 } as Record<string, number> | undefined, alarmSeverity: "major" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "Sensor offline.",
    state: { value: 50, min: 0, max: 100, units: "°C", arcSpan: 270, showValue: true, showTicks: true, tickCount: 5, thresholds: undefined as Record<string, number> | undefined, alarmSeverity: "none" as AlarmSeverity, connected: false },
  },
];

const severities: AlarmSeverity[] = ["none", "minor", "warning", "major", "invalid", "disconnected"];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

export default function AnalogGaugeDemo() {
  const [value, setValue] = useState(1850);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(3000);
  const [units, setUnits] = useState("RPM");
  const [arcSpan, setArcSpan] = useState(270);
  const [showValue, setShowValue] = useState(true);
  const [showTicks, setShowTicks] = useState(true);
  const [tickCount, setTickCount] = useState(7);
  const [useThresholds, setUseThresholds] = useState(true);
  const [low, setLow] = useState(500);
  const [high, setHigh] = useState(2500);
  const [hihi, setHihi] = useState(2800);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const thresholds = useThresholds ? { low, high, hihi } : undefined;

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setValue(s.state.value);
    setMin(s.state.min);
    setMax(s.state.max);
    setUnits(s.state.units);
    setArcSpan(s.state.arcSpan);
    setShowValue(s.state.showValue);
    setShowTicks(s.state.showTicks);
    setTickCount(s.state.tickCount);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
    if (s.state.thresholds) {
      setUseThresholds(true);
      setLow(s.state.thresholds.low ?? s.state.min);
      setHigh(s.state.thresholds.high ?? s.state.max);
      setHihi(s.state.thresholds.hihi ?? s.state.max);
    } else {
      setUseThresholds(false);
    }
  };

  return (
    <div>
      <h1>AnalogGauge</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        A radial dial gauge with a needle indicator and optional alarm-range arcs.
        Needle and text always use the default color — alarm state is shown via a
        dedicated indicator icon.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0, position: "sticky", top: "4.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", padding: "2rem", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "12rem", background: "var(--cds-layer-01, #f4f4f4)" }}>
            <AnalogGauge
              value={value}
              min={min}
              max={max}
              units={units}
              arcSpan={arcSpan}
              showValue={showValue}
              showTicks={showTicks}
              tickCount={tickCount}
              thresholds={thresholds}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>
        </div>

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
              <label style={labelStyle} htmlFor="ag-value">Value</label>
              <input id="ag-value" type="range" min={min} max={max} value={value} onChange={(e) => setValue(Number(e.target.value))} style={{ flex: 1 }} />
              <span style={{ minWidth: "3rem", textAlign: "right", fontFamily: "monospace", fontSize: "0.8125rem" }}>{value}</span>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ag-min">Min</label>
              <input id="ag-min" type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} style={{ width: "5rem", fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ag-max">Max</label>
              <input id="ag-max" type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} style={{ width: "5rem", fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ag-units">Units</label>
              <input id="ag-units" type="text" value={units} onChange={(e) => setUnits(e.target.value)} style={{ flex: 1 }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ag-arc">Arc span</label>
              <select id="ag-arc" value={arcSpan} onChange={(e) => setArcSpan(Number(e.target.value))} style={{ flex: 1 }}>
                <option value={180}>180° (half)</option>
                <option value={270}>270° (three-quarter)</option>
                <option value={300}>300°</option>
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
                  <label style={labelStyle} htmlFor="ag-low">Low</label>
                  <input id="ag-low" type="number" step="any" value={low} onChange={(e) => setLow(Number(e.target.value))} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="ag-high">High</label>
                  <input id="ag-high" type="number" step="any" value={high} onChange={(e) => setHigh(Number(e.target.value))} style={{ flex: 1, fontFamily: "monospace" }} />
                </div>
                <div style={controlGroupStyle}>
                  <label style={labelStyle} htmlFor="ag-hihi">HiHi</label>
                  <input id="ag-hihi" type="number" step="any" value={hihi} onChange={(e) => setHihi(Number(e.target.value))} style={{ flex: 1, fontFamily: "monospace" }} />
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
              <label style={labelStyle} htmlFor="ag-alarm">Severity</label>
              <select id="ag-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
