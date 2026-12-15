import React, { useState } from "react";
import { AppShell, type NavigationItem } from "@swapps/ui";

/* ------------------------------------------------------------------ */
/*  Presets                                                           */
/* ------------------------------------------------------------------ */

const standardNav: NavigationItem[] = [
  { label: "Overview", href: "/overview" },
  { label: "Devices", href: "/devices" },
  { label: "History", href: "/history" },
];

const scenarios = [
  {
    id: "default",
    label: "Default",
    description: "Left panel with standard navigation.",
  },
  {
    id: "minimal",
    label: "Minimal",
    description: "No panels — just header and content.",
  },
  {
    id: "full",
    label: "Full layout",
    description: "All three panels enabled.",
  },
];

/* ------------------------------------------------------------------ */
/*  Shared styles                                                     */
/* ------------------------------------------------------------------ */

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

const checkboxLabelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  marginBottom: "0.25rem",
};

const sliderRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  marginTop: "0.25rem",
};

const panelPlaceholderStyle: React.CSSProperties = {
  padding: "1rem",
  fontSize: "0.875rem",
  color: "var(--cds-text-secondary, #525252)",
};

const presetBtnStyle: React.CSSProperties = {
  textAlign: "left" as const,
  padding: "0.5rem 0.75rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "4px",
  background: "var(--cds-layer-01, #f4f4f4)",
  color: "var(--cds-text-primary, #161616)",
  cursor: "pointer",
};

/* ------------------------------------------------------------------ */
/*  Demo component                                                    */
/* ------------------------------------------------------------------ */

export default function AppShellDemo() {
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(false);
  const [showBottom, setShowBottom] = useState(false);
  const [leftWidth, setLeftWidth] = useState(256);
  const [rightWidth, setRightWidth] = useState(256);
  const [bottomHeight, setBottomHeight] = useState(200);

  const applyScenario = (scenario: string) => {
    switch (scenario) {
      case "default":
        setShowLeft(true);
        setShowRight(false);
        setShowBottom(false);
        setLeftWidth(256);
        setRightWidth(256);
        setBottomHeight(200);
        break;
      case "minimal":
        setShowLeft(false);
        setShowRight(false);
        setShowBottom(false);
        break;
      case "full":
        setShowLeft(true);
        setShowRight(true);
        setShowBottom(true);
        setLeftWidth(220);
        setRightWidth(280);
        setBottomHeight(150);
        break;
    }
  };

  return (
    <div>
      <h1>AppShell</h1>
      <p style={{ ...hintStyle, marginBottom: "1rem", fontSize: "0.8125rem" }}>
        A full-page layout that combines AppHeader with optional side and
        bottom panels. The shell handles the fixed header offset and panel
        sizing. Adjust panels using the controls on the right — the preview
        updates instantly.
      </p>

      {/* Two-column: sticky preview + scrollable controls */}
      <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
        {/* Preview — sticky so it stays visible while scrolling controls */}
        <div
          style={{
            flex: "1 1 0%",
            minWidth: 0,
            position: "sticky",
            top: "4.5rem",
            height: "calc(100vh - 6rem)",
            border: "1px solid var(--cds-border-subtle, #e0e0e0)",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          <AppShell
            orgName="SLAC"
            appTitle="Shell Demo"
            navigation={standardNav}
            headerProps={{
              utilities: { themeToggle: true },
              onNavigate: (href) => console.log("Navigate:", href),
            }}
            leftPanel={
              showLeft ? (
                <div style={panelPlaceholderStyle}>
                  Left panel — device tree, navigation, filters
                </div>
              ) : undefined
            }
            leftPanelWidth={leftWidth}
            leftPanelLabel="Device tree"
            rightPanel={
              showRight ? (
                <div style={panelPlaceholderStyle}>
                  Right panel — properties, inspector
                </div>
              ) : undefined
            }
            rightPanelWidth={rightWidth}
            rightPanelLabel="Inspector"
            bottomPanel={
              showBottom ? (
                <div style={panelPlaceholderStyle}>
                  Bottom panel — logs, console, status
                </div>
              ) : undefined
            }
            bottomPanelHeight={bottomHeight}
          >
            <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>
              Main Content Area
            </h2>
            <p style={{ color: "var(--cds-text-secondary, #525252)" }}>
              Primary content region, rendered as a <code>&lt;main&gt;</code> landmark.
              The skip-to-content link in the header jumps here.
            </p>
          </AppShell>
        </div>

        {/* Controls column */}
        <div style={{ width: 300, flexShrink: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {/* Presets */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Presets</h3>
            <p style={hintStyle}>
              Jump to a common layout pattern.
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

          {/* Left panel */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Left Panel</h3>
            <p style={hintStyle}>
              Typically used for navigation trees, device lists, or filter controls.
            </p>
            <label style={checkboxLabelStyle}>
              <input type="checkbox" checked={showLeft} onChange={(e) => setShowLeft(e.target.checked)} />
              Show left panel
            </label>
            {showLeft && (
              <div style={sliderRowStyle}>
                <input type="range" min={120} max={400} value={leftWidth} onChange={(e) => setLeftWidth(Number(e.target.value))} style={{ flex: 1 }} />
                <span style={{ minWidth: "3rem", textAlign: "right" }}>{leftWidth}px</span>
              </div>
            )}
          </div>

          {/* Right panel */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Right Panel</h3>
            <p style={hintStyle}>
              Typically used for property inspectors, detail views, or contextual info.
            </p>
            <label style={checkboxLabelStyle}>
              <input type="checkbox" checked={showRight} onChange={(e) => setShowRight(e.target.checked)} />
              Show right panel
            </label>
            {showRight && (
              <div style={sliderRowStyle}>
                <input type="range" min={120} max={400} value={rightWidth} onChange={(e) => setRightWidth(Number(e.target.value))} style={{ flex: 1 }} />
                <span style={{ minWidth: "3rem", textAlign: "right" }}>{rightWidth}px</span>
              </div>
            )}
          </div>

          {/* Bottom panel */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Bottom Panel</h3>
            <p style={hintStyle}>
              Typically used for logs, console output, code previews, or status.
            </p>
            <label style={checkboxLabelStyle}>
              <input type="checkbox" checked={showBottom} onChange={(e) => setShowBottom(e.target.checked)} />
              Show bottom panel
            </label>
            {showBottom && (
              <div style={sliderRowStyle}>
                <input type="range" min={80} max={400} value={bottomHeight} onChange={(e) => setBottomHeight(Number(e.target.value))} style={{ flex: 1 }} />
                <span style={{ minWidth: "3rem", textAlign: "right" }}>{bottomHeight}px</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
