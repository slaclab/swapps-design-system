import React, { useState } from "react";
import { AppShell, type NavigationItem } from "@swapps/ui";

const navigation: NavigationItem[] = [
  { label: "Overview", href: "/overview" },
  { label: "Devices", href: "/devices" },
  { label: "History", href: "/history" },
];

const panelStyle: React.CSSProperties = {
  padding: "1rem",
  fontSize: "0.875rem",
  color: "var(--cds-text-secondary, #525252)",
};

const checkboxLabelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  marginBottom: "0.375rem",
};

const sliderRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  fontSize: "0.875rem",
  marginBottom: "0.375rem",
};

export default function AppShellDemo() {
  const [showLeft, setShowLeft] = useState(true);
  const [showRight, setShowRight] = useState(false);
  const [showBottom, setShowBottom] = useState(false);
  const [leftWidth, setLeftWidth] = useState(256);
  const [rightWidth, setRightWidth] = useState(256);
  const [bottomHeight, setBottomHeight] = useState(200);

  return (
    <div>
      <h1>AppShell</h1>

      {/* Controls */}
      <div
        style={{
          marginBottom: "1rem",
          padding: "1rem",
          border: "1px solid var(--cds-border-subtle, #e0e0e0)",
          borderRadius: "4px",
          display: "flex",
          gap: "2rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              checked={showLeft}
              onChange={(e) => setShowLeft(e.target.checked)}
            />
            Left panel
          </label>
          {showLeft && (
            <div style={sliderRowStyle}>
              <input
                type="range"
                min={120}
                max={400}
                value={leftWidth}
                onChange={(e) => setLeftWidth(Number(e.target.value))}
              />
              <span>{leftWidth}px</span>
            </div>
          )}
        </div>

        <div>
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              checked={showRight}
              onChange={(e) => setShowRight(e.target.checked)}
            />
            Right panel
          </label>
          {showRight && (
            <div style={sliderRowStyle}>
              <input
                type="range"
                min={120}
                max={400}
                value={rightWidth}
                onChange={(e) => setRightWidth(Number(e.target.value))}
              />
              <span>{rightWidth}px</span>
            </div>
          )}
        </div>

        <div>
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              checked={showBottom}
              onChange={(e) => setShowBottom(e.target.checked)}
            />
            Bottom panel
          </label>
          {showBottom && (
            <div style={sliderRowStyle}>
              <input
                type="range"
                min={80}
                max={400}
                value={bottomHeight}
                onChange={(e) => setBottomHeight(Number(e.target.value))}
              />
              <span>{bottomHeight}px</span>
            </div>
          )}
        </div>
      </div>

      {/* Live preview */}
      <div
        style={{
          height: "500px",
          border: "1px solid var(--cds-border-subtle, #e0e0e0)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        <AppShell
          orgName="SLAC"
          appTitle="Shell Demo"
          navigation={navigation}
          headerProps={{
            utilities: { themeToggle: true },
            onNavigate: (href) => console.log("Navigate:", href),
          }}
          leftPanel={showLeft ? <div style={panelStyle}>Left panel content — device tree, navigation, filters</div> : undefined}
          leftPanelWidth={leftWidth}
          rightPanel={showRight ? <div style={panelStyle}>Right panel content — properties, inspector</div> : undefined}
          rightPanelWidth={rightWidth}
          bottomPanel={showBottom ? <div style={panelStyle}>Bottom panel content — logs, console, status</div> : undefined}
          bottomPanelHeight={bottomHeight}
        >
          <div style={{ padding: "2rem" }}>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>
              Main Content Area
            </h2>
            <p style={{ color: "var(--cds-text-secondary, #525252)" }}>
              Toggle panels on and off using the controls above. Adjust widths
              and heights with the sliders.
            </p>
          </div>
        </AppShell>
      </div>
    </div>
  );
}
