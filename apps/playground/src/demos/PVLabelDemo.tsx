import React, { useState } from "react";
import { PVLabel } from "@swapps/controls";
import type { AlarmSeverity, DisplayFormat } from "@swapps/controls";

const scenarios = [
  {
    id: "readback",
    label: "Beam energy readback",
    description: "Typical numeric readback with units.",
    state: { value: 13.602, units: "GeV", precision: 3, format: "default" as DisplayFormat, showUnits: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "vacuum",
    label: "Vacuum pressure",
    description: "Exponential format for very small values.",
    state: { value: 2.41e-9, units: "Torr", precision: 2, format: "exponential" as DisplayFormat, showUnits: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "engineering",
    label: "Current (engineering)",
    description: "SI prefix notation for readability.",
    state: { value: 0.00347, units: "A", precision: 2, format: "engineering" as DisplayFormat, showUnits: true, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "alarm",
    label: "Major alarm",
    description: "Value exceeding limits with alarm indicator.",
    state: { value: 185.3, units: "°C", precision: 1, format: "default" as DisplayFormat, showUnits: true, alarmSeverity: "major" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "IOC or channel not reachable.",
    state: { value: 42.0, units: "mA", precision: 1, format: "default" as DisplayFormat, showUnits: true, alarmSeverity: "none" as AlarmSeverity, connected: false },
  },
  {
    id: "register",
    label: "Register (hex)",
    description: "Hex display for register values.",
    state: { value: 6719, units: "", precision: 3, format: "hex" as DisplayFormat, showUnits: false, alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
];

const formats: DisplayFormat[] = ["default", "exponential", "engineering", "hex", "binary", "string"];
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

export default function PVLabelDemo() {
  const [value, setValue] = useState<number | string>(13.602);
  const [valueInput, setValueInput] = useState("13.602");
  const [units, setUnits] = useState("GeV");
  const [precision, setPrecision] = useState(3);
  const [format, setFormat] = useState<DisplayFormat>("default");
  const [showUnits, setShowUnits] = useState(true);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setValue(s.state.value);
    setValueInput(String(s.state.value));
    setUnits(s.state.units);
    setPrecision(s.state.precision);
    setFormat(s.state.format);
    setShowUnits(s.state.showUnits);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
  };

  const handleValueChange = (raw: string) => {
    setValueInput(raw);
    const num = parseFloat(raw);
    setValue(Number.isNaN(num) ? raw : num);
  };

  return (
    <div>
      <h1>PVLabel</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Displays a process variable value with units, precision formatting, and
        alarm indication. The primary readback widget for scalar PV values,
        inspired by PyDMLabel. Text never changes color — alarm state is shown
        via a dedicated indicator icon.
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
          {/* Live component */}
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
              fontSize: "1.5rem",
            }}
          >
            <PVLabel
              value={value}
              units={units}
              precision={precision}
              format={format}
              showUnits={showUnits}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>

          {/* All formats comparison */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Format comparison</h3>
            <p style={hintStyle}>
              Same value rendered in every format.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "0.25rem 1rem",
                fontSize: "0.8125rem",
                fontFamily: "var(--cds-code-01, monospace)",
              }}
            >
              {formats.map((f) => (
                <React.Fragment key={f}>
                  <span style={{ color: "var(--cds-text-secondary, #525252)" }}>{f}</span>
                  <PVLabel value={value} units={units} precision={precision} format={f} showUnits={showUnits} />
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* All alarm states */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Alarm states</h3>
            <p style={hintStyle}>
              Same value with each alarm severity.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "auto 1fr",
                gap: "0.25rem 1rem",
                fontSize: "0.8125rem",
              }}
            >
              {severities.map((s) => (
                <React.Fragment key={s}>
                  <span style={{ color: "var(--cds-text-secondary, #525252)", fontFamily: "var(--cds-code-01, monospace)" }}>{s}</span>
                  <PVLabel value={value} units={units} precision={precision} format={format} showUnits={showUnits} alarmSeverity={s} connected={s !== "disconnected"} />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Controls column */}
        <div style={{ width: 300, flexShrink: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {/* Presets */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Presets</h3>
            <p style={hintStyle}>
              Common accelerator readback scenarios.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              {scenarios.map((s) => (
                <button key={s.id} style={presetBtnStyle} onClick={() => applyScenario(s.id)}>
                  <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{s.label}</div>
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)" }}>
                    {s.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Value & Format */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Value &amp; Format</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvl-value">Value</label>
              <input
                id="pvl-value"
                type="text"
                value={valueInput}
                onChange={(e) => handleValueChange(e.target.value)}
                style={{ flex: 1, fontFamily: "monospace" }}
              />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvl-units">Units</label>
              <input
                id="pvl-units"
                type="text"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                style={{ flex: 1 }}
              />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvl-precision">Precision</label>
              <input
                id="pvl-precision"
                type="number"
                min={0}
                max={10}
                value={precision}
                onChange={(e) => setPrecision(parseInt(e.target.value, 10) || 0)}
                style={{ width: "4rem" }}
              />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvl-format">Format</label>
              <select
                id="pvl-format"
                value={format}
                onChange={(e) => setFormat(e.target.value as DisplayFormat)}
                style={{ flex: 1 }}
              >
                {formats.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Show units</label>
              <input
                type="checkbox"
                checked={showUnits}
                onChange={(e) => setShowUnits(e.target.checked)}
              />
            </div>
          </div>

          {/* Connection & Alarm */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input
                type="checkbox"
                checked={connected}
                onChange={(e) => setConnected(e.target.checked)}
              />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvl-alarm">Severity</label>
              <select
                id="pvl-alarm"
                value={alarmSeverity}
                onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)}
                style={{ flex: 1 }}
              >
                {severities.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
