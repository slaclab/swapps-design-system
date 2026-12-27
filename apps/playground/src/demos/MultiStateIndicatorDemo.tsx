import React, { useState } from "react";
import { MultiStateIndicator } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

interface StateDefUI {
  value: number | string;
  label: string;
  color: string;
}

const deviceStates: StateDefUI[] = [
  { value: 0, label: "Off", color: "#525252" },
  { value: 1, label: "Standby", color: "#f1c21b" },
  { value: 2, label: "Running", color: "#24a148" },
  { value: 3, label: "Fault", color: "#da1e28" },
];

const valveStates: StateDefUI[] = [
  { value: 0, label: "Closed", color: "#da1e28" },
  { value: 1, label: "Open", color: "#24a148" },
  { value: 2, label: "Moving", color: "#f1c21b" },
];

const interlockStates: StateDefUI[] = [
  { value: 0, label: "OK", color: "#24a148" },
  { value: 1, label: "Tripped", color: "#da1e28" },
];

const scenarios = [
  {
    id: "device",
    label: "Device status",
    description: "4-state device: Off / Standby / Running / Fault.",
    state: { value: 2 as number | string, states: deviceStates, shape: "rectangle" as const, size: "md" as const, showLabel: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "valve",
    label: "Valve (circle)",
    description: "Valve state with circle indicator.",
    state: { value: 1 as number | string, states: valveStates, shape: "circle" as const, size: "md" as const, showLabel: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "interlock",
    label: "Interlock (badge)",
    description: "Compact inline badge for dense layouts.",
    state: { value: 0 as number | string, states: interlockStates, shape: "badge" as const, size: "sm" as const, showLabel: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "alarm",
    label: "Fault + alarm",
    description: "Device in fault with major alarm.",
    state: { value: 3 as number | string, states: deviceStates, shape: "rectangle" as const, size: "md" as const, showLabel: true, alarmSeverity: "major" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "IOC unreachable.",
    state: { value: 2 as number | string, states: deviceStates, shape: "rectangle" as const, size: "md" as const, showLabel: true, alarmSeverity: "none" as AlarmSeverity, connected: false },
  },
];

const shapes = ["rectangle", "circle", "badge"] as const;
const sizes = ["sm", "md", "lg"] as const;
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

export default function MultiStateIndicatorDemo() {
  const [states, setStates] = useState<StateDefUI[]>(deviceStates);
  const [value, setValue] = useState<number | string>(2);
  const [shape, setShape] = useState<"rectangle" | "circle" | "badge">("rectangle");
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [showLabel, setShowLabel] = useState(true);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setStates(s.state.states);
    setValue(s.state.value);
    setShape(s.state.shape);
    setSize(s.state.size);
    setShowLabel(s.state.showLabel);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
  };

  return (
    <div>
      <h1>MultiStateIndicator</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        A colored indicator that reflects one of N defined states. Each state
        maps to a label, color, and optional icon. Alarm severity is shown via a
        dedicated indicator icon, not by changing borders or state colors.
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
              minHeight: "6rem",
              background: "var(--cds-layer-01, #f4f4f4)",
            }}
          >
            <MultiStateIndicator
              value={value}
              states={states}
              shape={shape}
              size={size}
              showLabel={showLabel}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>

          {/* All states */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>All states</h3>
            <p style={hintStyle}>Each defined state rendered side by side.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              {states.map((s) => (
                <MultiStateIndicator
                  key={String(s.value)}
                  value={s.value}
                  states={states}
                  shape={shape}
                  size={size}
                  showLabel={showLabel}
                />
              ))}
            </div>
          </div>

          {/* Shape comparison */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Shape comparison</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
              {shapes.map((sh) => (
                <div key={sh} style={{ textAlign: "center" }}>
                  <MultiStateIndicator value={value} states={states} shape={sh} size={size} showLabel={showLabel} />
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)", marginTop: "0.25rem" }}>{sh}</div>
                </div>
              ))}
            </div>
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
            <h3 style={sectionTitleStyle}>Value &amp; Appearance</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="msi-value">Value</label>
              <select id="msi-value" value={String(value)} onChange={(e) => { const n = Number(e.target.value); setValue(Number.isNaN(n) ? e.target.value : n); }} style={{ flex: 1 }}>
                {states.map((s) => <option key={String(s.value)} value={String(s.value)}>{String(s.value)} — {s.label}</option>)}
                <option value="99">99 — (unmatched)</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="msi-shape">Shape</label>
              <select id="msi-shape" value={shape} onChange={(e) => setShape(e.target.value as typeof shape)} style={{ flex: 1 }}>
                {shapes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="msi-size">Size</label>
              <select id="msi-size" value={size} onChange={(e) => setSize(e.target.value as typeof size)} style={{ flex: 1 }}>
                {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Show label</label>
              <input type="checkbox" checked={showLabel} onChange={(e) => setShowLabel(e.target.checked)} />
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input type="checkbox" checked={connected} onChange={(e) => setConnected(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="msi-alarm">Severity</label>
              <select id="msi-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
