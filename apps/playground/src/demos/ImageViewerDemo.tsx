import React, { useState, useMemo } from "react";
import { ImageViewer } from "@swapps/controls";
import type { AlarmSeverity } from "@swapps/controls";

function generateGaussian(w: number, h: number, cx: number, cy: number, sigma: number): Float32Array {
  const data = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x - cx;
      const dy = y - cy;
      data[y * w + x] = Math.exp(-(dx * dx + dy * dy) / (2 * sigma * sigma));
    }
  }
  return data;
}

function generateNoise(w: number, h: number): Float32Array {
  const data = new Float32Array(w * h);
  for (let i = 0; i < data.length; i++) data[i] = Math.random();
  return data;
}

const colorMaps = ["viridis", "inferno", "plasma", "grey", "jet"] as const;
const severities: AlarmSeverity[] = ["none", "minor", "warning", "major", "invalid", "disconnected"];

const scenarios = [
  { id: "gaussian", label: "Beam profile", description: "Gaussian beam spot." },
  { id: "noise", label: "Noise", description: "Random noise pattern." },
];

const hintStyle: React.CSSProperties = { fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)", margin: "0 0 0.5rem" };
const sectionStyle: React.CSSProperties = { padding: "0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px" };
const sectionTitleStyle: React.CSSProperties = { margin: "0 0 0.25rem", fontSize: "0.875rem", fontWeight: 600 };
const presetBtnStyle: React.CSSProperties = { textAlign: "left" as const, padding: "0.5rem 0.75rem", border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", background: "var(--cds-layer-01, #f4f4f4)", color: "var(--cds-text-primary, #161616)", cursor: "pointer", width: "100%" };
const controlGroupStyle: React.CSSProperties = { display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", marginBottom: "0.5rem" };
const labelStyle: React.CSSProperties = { minWidth: "5rem", fontSize: "0.8125rem", fontWeight: 500 };

export default function ImageViewerDemo() {
  const [pattern, setPattern] = useState<"gaussian" | "noise">("gaussian");
  const [imgWidth] = useState(128);
  const [imgHeight] = useState(128);
  const [colorMap, setColorMap] = useState<string>("viridis");
  const [showColorBar, setShowColorBar] = useState(false);
  const [showCrosshair, setShowCrosshair] = useState(false);
  const [alarmSeverity, setAlarmSeverity] = useState<AlarmSeverity>("none");
  const [connected, setConnected] = useState(true);

  const data = useMemo(() => {
    return pattern === "gaussian"
      ? generateGaussian(imgWidth, imgHeight, imgWidth / 2, imgHeight / 2, imgWidth / 6)
      : generateNoise(imgWidth, imgHeight);
  }, [pattern, imgWidth, imgHeight]);

  return (
    <div>
      <h1>ImageViewer</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        Displays 2D array data with configurable color maps. Used for beam
        profile monitors, area detectors, and imaging PVs.
      </p>

      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 0%", minWidth: 0, position: "sticky", top: "4.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ border: "1px solid var(--cds-border-subtle, #e0e0e0)", borderRadius: "4px", padding: "2rem", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "10rem", background: "var(--cds-layer-01, #f4f4f4)" }}>
            <ImageViewer
              data={data}
              width={imgWidth}
              height={imgHeight}
              colorMap={colorMap as any}
              showColorBar={showColorBar}
              showCrosshair={showCrosshair}
              alarmSeverity={alarmSeverity}
              connected={connected}
            />
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Color map comparison</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {colorMaps.map((cm) => (
                <div key={cm} style={{ textAlign: "center" }}>
                  <ImageViewer data={data} width={imgWidth} height={imgHeight} colorMap={cm} />
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)", marginTop: "0.25rem" }}>{cm}</div>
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
                <button key={s.id} style={presetBtnStyle} onClick={() => setPattern(s.id as any)}>
                  <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{s.label}</div>
                  <div style={{ fontSize: "0.6875rem", color: "var(--cds-text-secondary, #525252)" }}>{s.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Display</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="iv-cmap">Color map</label>
              <select id="iv-cmap" value={colorMap} onChange={(e) => setColorMap(e.target.value)} style={{ flex: 1 }}>
                {colorMaps.map((cm) => <option key={cm} value={cm}>{cm}</option>)}
              </select>
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Color bar</label>
              <input type="checkbox" checked={showColorBar} onChange={(e) => setShowColorBar(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Crosshair</label>
              <input type="checkbox" checked={showCrosshair} onChange={(e) => setShowCrosshair(e.target.checked)} />
            </div>
          </div>

          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Connection &amp; Alarm</h3>
            <div style={controlGroupStyle}>
              <label style={labelStyle}>Connected</label>
              <input type="checkbox" checked={connected} onChange={(e) => setConnected(e.target.checked)} />
            </div>
            <div style={controlGroupStyle}>
              <label style={labelStyle} htmlFor="iv-alarm">Severity</label>
              <select id="iv-alarm" value={alarmSeverity} onChange={(e) => setAlarmSeverity(e.target.value as AlarmSeverity)} style={{ flex: 1 }}>
                {severities.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
