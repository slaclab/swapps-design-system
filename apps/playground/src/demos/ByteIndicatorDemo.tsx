import React, { useState } from "react";
import { ByteIndicator } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

const scenarios = [
  {
    id: "status-register",
    label: "Status register",
    description: "8-bit status word with labeled bits.",
    state: { value: 0b10110010, numBits: 8, bitOrder: "msb" as const, orientation: "horizontal" as const, labels: ["Beam", "RF", "Vacuum", "Interlock", "Cooling", "Magnet", "BPM", "Screen"], onColor: "#24a148", offColor: "#525252", alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "digital-io",
    label: "Digital I/O",
    description: "16-bit digital output word.",
    state: { value: 0xA5A5, numBits: 16, bitOrder: "msb" as const, orientation: "horizontal" as const, labels: [] as string[], onColor: "#24a148", offColor: "#525252", alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "vertical",
    label: "Vertical (4-bit)",
    description: "Vertical layout for compact displays.",
    state: { value: 0b1010, numBits: 4, bitOrder: "lsb" as const, orientation: "vertical" as const, labels: ["Ch 0", "Ch 1", "Ch 2", "Ch 3"], onColor: "#0f62fe", offColor: "#393939", alarmSeverity: "none" as AlarmSeverity, connected: true },
  },
  {
    id: "alarm",
    label: "Alarm active",
    description: "Interlock tripped with major alarm.",
    state: { value: 0b00001000, numBits: 8, bitOrder: "msb" as const, orientation: "horizontal" as const, labels: ["Beam", "RF", "Vacuum", "Interlock", "Cooling", "Magnet", "BPM", "Screen"], onColor: "#24a148", offColor: "#525252", alarmSeverity: "major" as AlarmSeverity, connected: true },
  },
  {
    id: "disconnected",
    label: "Disconnected",
    description: "IOC unreachable.",
    state: { value: 0, numBits: 8, bitOrder: "msb" as const, orientation: "horizontal" as const, labels: [] as string[], onColor: "#24a148", offColor: "#525252", alarmSeverity: "none" as AlarmSeverity, connected: false },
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

export default function ByteIndicatorDemo() {
  const [value, setValue] = useState(0b10110010);
  const [valueInput, setValueInput] = useState("178");
  const [numBits, setNumBits] = useState(8);
  const [bitOrder, setBitOrder] = useState<"msb" | "lsb">("msb");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [onColor, setOnColor] = useState("#24a148");
  const [offColor, setOffColor] = useState("#525252");
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setValue(s.state.value);
    setValueInput(String(s.state.value));
    setNumBits(s.state.numBits);
    setBitOrder(s.state.bitOrder);
    setOrientation(s.state.orientation);
    setOnColor(s.state.onColor);
    setOffColor(s.state.offColor);
    setAlarmSeverity(s.state.alarmSeverity);
    setConnected(s.state.connected);
  };

  const handleValueChange = (raw: string) => {
    setValueInput(raw);
    const num = parseInt(raw, 10);
    if (!Number.isNaN(num)) setValue(num);
  };

  return (
    <div>
      <h1>ByteIndicator</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Visualizes individual bits of an integer value as colored indicator
        cells. Used for status registers, digital I/O, and bit-field displays.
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
            <ByteIndicator
              value={value}
              numBits={numBits}
              bitOrder={bitOrder}
              orientation={orientation}
              onColor={onColor}
              offColor={offColor}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Binary representation</h3>
            <p style={{ fontFamily: "var(--cds-code-01, monospace)", fontSize: "0.875rem" }}>
              {value.toString(2).padStart(numBits, "0")} (0x{value.toString(16).toUpperCase()})
            </p>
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
            <h3 style={sectionTitleStyle}>Value &amp; Layout</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="byte-value">Value</label>
              <input id="byte-value" type="text" value={valueInput} onChange={(e) => handleValueChange(e.target.value)} style={{ flex: 1, fontFamily: "monospace" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="byte-bits">Bits</label>
              <select id="byte-bits" value={numBits} onChange={(e) => setNumBits(Number(e.target.value))} style={{ flex: 1 }}>
                {[1, 2, 4, 8, 16, 32].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="byte-order">Bit order</label>
              <select id="byte-order" value={bitOrder} onChange={(e) => setBitOrder(e.target.value as "msb" | "lsb")} style={{ flex: 1 }}>
                <option value="msb">MSB first</option>
                <option value="lsb">LSB first</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="byte-orient">Orientation</label>
              <select id="byte-orient" value={orientation} onChange={(e) => setOrientation(e.target.value as "horizontal" | "vertical")} style={{ flex: 1 }}>
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertical</option>
              </select>
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input type="checkbox" checked={connected} onChange={(e) => setConnected(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="byte-alarm">Severity</label>
              <select id="byte-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
