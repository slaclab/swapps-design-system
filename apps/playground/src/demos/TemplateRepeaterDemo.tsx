import React, { useState } from "react";
import { TemplateRepeater, PVLabel } from "@swapps/controls";

interface Device {
  id: string;
  name: string;
  value: number;
  units: string;
}

const magnetData: Device[] = [
  { id: "q1", name: "QUAD:LI21:201", value: 4.52, units: "kG" },
  { id: "q2", name: "QUAD:LI21:301", value: 3.87, units: "kG" },
  { id: "q3", name: "QUAD:LI21:401", value: 5.01, units: "kG" },
  { id: "q4", name: "QUAD:LI21:501", value: 4.23, units: "kG" },
  { id: "q5", name: "QUAD:LI21:601", value: 3.95, units: "kG" },
  { id: "q6", name: "QUAD:LI21:701", value: 4.78, units: "kG" },
];

const scenarios = [
  { id: "list", label: "List layout", description: "Vertical stack of device rows.", layout: "list" as const, columns: 3 },
  { id: "grid", label: "Grid layout", description: "3-column grid of device cards.", layout: "grid" as const, columns: 3 },
  { id: "horizontal", label: "Horizontal layout", description: "Wrapping horizontal flow.", layout: "horizontal" as const, columns: 3 },
];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

const cardStyle: React.CSSProperties = {
  padding: "0.75rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "4px",
  background: "var(--cds-layer-01, #f4f4f4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0.5rem",
};

export default function TemplateRepeaterDemo() {
  const [layout, setLayout] = useState<"list" | "grid" | "horizontal">("list");
  const [columns, setColumns] = useState(3);
  const [gap, setGap] = useState("0.75rem");
  const [loading, setLoading] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);

  const data = showEmpty ? [] : magnetData;

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setLayout(s.layout);
    setColumns(s.columns);
    setShowEmpty(false);
    setLoading(false);
  };

  return (
    <div>
      <h1>TemplateRepeater</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Repeats a render template for each item in a data array. Used for
        displaying rows of identical device panels — magnet arrays, BPM chains,
        vacuum sectors.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0 }}>
          <TemplateRepeater
            data={data}
            layout={layout}
            columns={columns}
            gap={gap}
            loading={loading}
            emptyMessage="No devices configured for this sector."
            renderItem={(device) => (
              <div style={cardStyle}>
                <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>{device.name}</span>
                <PVLabel value={device.value} units={device.units} precision={2} />
              </div>
            )}
          />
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
            <h3 style={sectionTitleStyle}>Layout</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="tr-layout">Layout</label>
              <select id="tr-layout" value={layout} onChange={(e) => setLayout(e.target.value as typeof layout)} style={{ flex: 1 }}>
                <option value="list">List</option>
                <option value="grid">Grid</option>
                <option value="horizontal">Horizontal</option>
              </select>
            </div>
            {layout === "grid" && (
              <div style={controlGroupStyle}>
                <label style={labelStyle} htmlFor="tr-cols">Columns</label>
                <input id="tr-cols" type="number" min={1} max={6} value={columns} onChange={(e) => setColumns(parseInt(e.target.value, 10) || 1)} style={{ width: "4rem" }} />
              </div>
            )}
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="tr-gap">Gap</label>
              <input id="tr-gap" type="text" value={gap} onChange={(e) => setGap(e.target.value)} style={{ flex: 1 }} />
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>States</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Loading</label>
              <input type="checkbox" checked={loading} onChange={(e) => setLoading(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Empty</label>
              <input type="checkbox" checked={showEmpty} onChange={(e) => setShowEmpty(e.target.checked)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
