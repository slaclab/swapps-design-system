import React, { useState } from "react";
import { EmbeddedDisplay } from "@swapps/controls";

const scenarios = [
  { id: "manual", label: "Manual load", description: "Display waits for explicit load trigger.", loading: "manual" as const },
  { id: "eager", label: "Eager load (error)", description: "Attempts immediate load — shows error state for a missing module.", loading: "eager" as const },
];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

export default function EmbeddedDisplayDemo() {
  const [src, setSrc] = useState("/displays/example-panel");
  const [loading, setLoading] = useState<"lazy" | "eager" | "manual">("manual");
  const [overflow, setOverflow] = useState<"visible" | "hidden" | "scroll">("visible");
  const [width, setWidth] = useState("100%");
  const [height, setHeight] = useState("200px");
  const [key, setKey] = useState(0);

  const applyScenario = (id: string) => {
    const s = scenarios.find((s) => s.id === id);
    if (!s) return;
    setLoading(s.loading);
    setKey((k) => k + 1);
  };

  return (
    <div>
      <h1>EmbeddedDisplay</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Loads and renders another display definition inline. Used for composing
        complex screens from reusable sub-displays with macro substitutions.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", padding: "1rem", background: "var(--cds-layer-01, #f4f4f4)" }}>
            <EmbeddedDisplay
              key={key}
              src={src}
              loading={loading}
              overflow={overflow}
              width={width}
              height={height}
            />
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>States</h3>
            <p style={hintStyle}>
              EmbeddedDisplay has four states: idle (manual mode), loading,
              loaded (component rendered), and error. The playground shows idle
              and error since dynamic imports aren't available here.
            </p>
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
            <h3 style={sectionTitleStyle}>Configuration</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ed-src">Source</label>
              <input id="ed-src" type="text" value={src} onChange={(e) => setSrc(e.target.value)} style={{ flex: 1, fontFamily: "monospace", fontSize: "0.8125rem" }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ed-loading">Loading</label>
              <select id="ed-loading" value={loading} onChange={(e) => { setLoading(e.target.value as typeof loading); setKey((k) => k + 1); }} style={{ flex: 1 }}>
                <option value="manual">Manual</option>
                <option value="lazy">Lazy</option>
                <option value="eager">Eager</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ed-overflow">Overflow</label>
              <select id="ed-overflow" value={overflow} onChange={(e) => setOverflow(e.target.value as typeof overflow)} style={{ flex: 1 }}>
                <option value="visible">Visible</option>
                <option value="hidden">Hidden</option>
                <option value="scroll">Scroll</option>
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ed-width">Width</label>
              <input id="ed-width" type="text" value={width} onChange={(e) => setWidth(e.target.value)} style={{ flex: 1 }} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="ed-height">Height</label>
              <input id="ed-height" type="text" value={height} onChange={(e) => setHeight(e.target.value)} style={{ flex: 1 }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
