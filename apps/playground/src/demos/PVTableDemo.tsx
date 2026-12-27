import React, { useState } from "react";
import { PVTable } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

const bpmRows = [
  { id: "bpm-1", label: "BPM LI21:201", value: 1.234, units: "mm", alarmSeverity: "none" as AlarmSeverity, connected: true },
  { id: "bpm-2", label: "BPM LI21:301", value: -0.567, units: "mm", alarmSeverity: "minor" as AlarmSeverity, connected: true },
  { id: "bpm-3", label: "BPM LI21:401", value: 0.012, units: "mm", alarmSeverity: "none" as AlarmSeverity, connected: true },
  { id: "bpm-4", label: "BPM LI21:501", value: 42.0, units: "mm", alarmSeverity: "major" as AlarmSeverity, connected: true },
  { id: "bpm-5", label: "BPM LI21:601", value: undefined, units: "mm", alarmSeverity: "none" as AlarmSeverity, connected: false },
];

const tempRows = [
  { id: "t-1", label: "Klystron 1", value: 72.5, units: "°C", alarmSeverity: "none" as AlarmSeverity, connected: true },
  { id: "t-2", label: "Klystron 2", value: 68.3, units: "°C", alarmSeverity: "none" as AlarmSeverity, connected: true },
  { id: "t-3", label: "Klystron 3", value: 95.1, units: "°C", alarmSeverity: "warning" as AlarmSeverity, connected: true },
  { id: "t-4", label: "Klystron 4", value: 71.0, units: "°C", alarmSeverity: "none" as AlarmSeverity, connected: true },
];

const scenarios = [
  { id: "bpm", label: "BPM readings", description: "Beam position monitors with mixed alarm states.", rows: bpmRows, columns: ["label", "value", "units", "severity", "status"] as string[] },
  { id: "temp", label: "Temperature sensors", description: "Klystron temperatures with filter.", rows: tempRows, columns: ["label", "value", "units", "severity"] as string[] },
  { id: "minimal", label: "Minimal (name + value)", description: "Just names and values.", rows: bpmRows, columns: ["label", "value"] as string[] },
];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

export default function PVTableDemo() {
  const [rows, setRows] = useState(bpmRows);
  const [columns, setColumns] = useState<string[]>(["label", "value", "units", "severity", "status"]);
  const [precision, setPrecision] = useState(3);
  const [sortable, setSortable] = useState(true);
  const [filterable, setFilterable] = useState(false);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setRows(s.rows);
    setColumns(s.columns);
  };

  return (
    <div>
      <h1>PVTable</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Tabular display of process variable data with sortable columns, filtering,
        and alarm indication. Value text never changes color — alarm state is shown
        via dedicated alarm pips in the severity column.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0 }}>
          <PVTable
            rows={rows}
            columns={columns}
            precision={precision}
            sortable={sortable}
            filterable={filterable}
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
            <h3 style={sectionTitleStyle}>Table Options</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="pvt-precision">Precision</label>
              <input id="pvt-precision" type="number" min={0} max={10} value={precision} onChange={(e) => setPrecision(parseInt(e.target.value, 10) || 0)} style={{ width: "4rem" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Sortable</label>
              <input type="checkbox" checked={sortable} onChange={(e) => setSortable(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Filterable</label>
              <input type="checkbox" checked={filterable} onChange={(e) => setFilterable(e.target.checked)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
