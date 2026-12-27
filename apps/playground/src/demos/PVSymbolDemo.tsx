import React, { useState } from "react";
import { PVSymbol } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

const valveSymbols = [
  { value: 0, label: "Closed", fill: "#da1e28" },
  { value: 1, label: "Open", fill: "#24a148" },
  { value: 2, label: "Moving", fill: "#f1c21b" },
];

const pumpSymbols = [
  { value: 0, label: "Off", fill: "#525252" },
  { value: 1, label: "Running", fill: "#24a148" },
  { value: 2, label: "Fault", fill: "#da1e28" },
];

const scenarios = [
  {
    id: "valve",
    label: "Valve status",
    description: "3-state valve indicator with colored fill.",
    state: { value: 1 as number | string, symbols: valveSymbols, width: 48, height: 48, rotation: 0, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "pump",
    label: "Pump status",
    description: "Pump with inline SVG child.",
    state: { value: 1 as number | string, symbols: pumpSymbols, width: 48, height: 48, rotation: 0, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "rotated",
    label: "Rotated (90°)",
    description: "Valve oriented for a vertical beamline section.",
    state: { value: 1 as number | string, symbols: valveSymbols, width: 48, height: 48, rotation: 90, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "alarm",
    label: "Fault + alarm",
    description: "Pump fault with major alarm.",
    state: { value: 2 as number | string, symbols: pumpSymbols, width: 48, height: 48, rotation: 0, alarmSeverity: "major" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "IOC unreachable.",
    state: { value: 0 as number | string, symbols: valveSymbols, width: 48, height: 48, rotation: 0, alarmSeverity: "none" as AlarmSeverity, connected: false },
  },
];

const severities: AlarmSeverity[] = ["none", "minor", "warning", "major", "invalid", "disconnected"];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

export default function PVSymbolDemo() {
  const [symbols, setSymbols] = useState(valveSymbols);
  const [value, setValue] = useState<number | string>(1);
  const [width, setWidth] = useState(48);
  const [height, setHeight] = useState(48);
  const [rotation, setRotation] = useState(0);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setSymbols(s.state.symbols);
    setValue(s.state.value);
    setWidth(s.state.width);
    setHeight(s.state.height);
    setRotation(s.state.rotation);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
  };

  return (
    <div>
      <h1>PVSymbol</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        An SVG icon that changes appearance based on a process variable state.
        Used for schematic diagrams — valves, shutters, magnets, pumps.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0, position: "sticky", top: "4.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", padding: "2rem", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "8rem", background: "var(--cds-layer-01, #f4f4f4)" }}>
            <PVSymbol value={value} symbols={symbols} width={width} height={height} rotation={rotation} alarmSeverity={alarmSeverity} connected={connected} />
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>All states</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
              {symbols.map((s) => (
                <div key={String(s.value)} style={{ textAlign: "center" }}>
                  <PVSymbol value={s.value} symbols={symbols} width={width} height={height} />
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)", marginTop: "0.25rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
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
            <h3 style={sectionTitleStyle}>Value &amp; Appearance</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvs-value">Value</label>
              <select id="pvs-value" value={String(value)} onChange={(e) => { const n = Number(e.target.value); setValue(Number.isNaN(n) ? e.target.value : n); }} style={{ flex: 1 }}>
                {symbols.map((s) => <option key={String(s.value)} value={String(s.value)}>{String(s.value)} — {s.label}</option>)}
                <option value="99">99 — (unmatched)</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvs-width">Width</label>
              <input id="pvs-width" type="number" min={16} max={128} value={width} onChange={(e) => setWidth(Number(e.target.value))} style={{ width: "4rem" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvs-height">Height</label>
              <input id="pvs-height" type="number" min={16} max={128} value={height} onChange={(e) => setHeight(Number(e.target.value))} style={{ width: "4rem" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvs-rotation">Rotation</label>
              <input id="pvs-rotation" type="range" min={0} max={360} value={rotation} onChange={(e) => setRotation(Number(e.target.value))} style={{ flex: 1 }} />
              <span style={{ minWidth: "2.5rem", textAlign: "right", fontSize: "0.8125rem" }}>{rotation}°</span>
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input type="checkbox" checked={connected} onChange={(e) => setConnected(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvs-alarm">Severity</label>
              <select id="pvs-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
