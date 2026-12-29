import { useState } from "react";
import {
  SWAPPSThemeProvider,
  AppHeader,
  DEFAULT_THEME_CONFIG,
  type SWAPPSThemeConfig,
} from "@swapps/ui";
import AppHeaderDemo from "./demos/AppHeaderDemo";
import AppShellDemo from "./demos/AppShellDemo";
import PVLabelDemo from "./demos/PVLabelDemo";
import ByteIndicatorDemo from "./demos/ByteIndicatorDemo";
import ScaleIndicatorDemo from "./demos/ScaleIndicatorDemo";
import MultiStateIndicatorDemo from "./demos/MultiStateIndicatorDemo";
import PVSymbolDemo from "./demos/PVSymbolDemo";
import AnalogGaugeDemo from "./demos/AnalogGaugeDemo";
import ImageViewerDemo from "./demos/ImageViewerDemo";
import PVTableDemo from "./demos/PVTableDemo";
import EmbeddedDisplayDemo from "./demos/EmbeddedDisplayDemo";
import TemplateRepeaterDemo from "./demos/TemplateRepeaterDemo";
import SWAPPSChartDemo from "./demos/SWAPPSChartDemo";
import "./App.css";

const demos = [
  { id: "app-header", label: "AppHeader", component: AppHeaderDemo },
  { id: "app-shell", label: "AppShell", component: AppShellDemo },
  { id: "pv-label", label: "PVLabel", component: PVLabelDemo },
  { id: "byte-indicator", label: "ByteIndicator", component: ByteIndicatorDemo },
  { id: "scale-indicator", label: "ScaleIndicator", component: ScaleIndicatorDemo },
  { id: "multi-state-indicator", label: "MultiStateIndicator", component: MultiStateIndicatorDemo },
  { id: "pv-symbol", label: "PVSymbol", component: PVSymbolDemo },
  { id: "analog-gauge", label: "AnalogGauge", component: AnalogGaugeDemo },
  { id: "image-viewer", label: "ImageViewer", component: ImageViewerDemo },
  { id: "pv-table", label: "PVTable", component: PVTableDemo },
  { id: "embedded-display", label: "EmbeddedDisplay", component: EmbeddedDisplayDemo },
  { id: "template-repeater", label: "TemplateRepeater", component: TemplateRepeaterDemo },
  { id: "swapps-chart", label: "SWAPPSChart", component: SWAPPSChartDemo },
] as const;

type DemoId = (typeof demos)[number]["id"];

export default function App() {
  const [activeDemo, setActiveDemo] = useState<DemoId>("app-header");
  const [themeConfig, setThemeConfig] =
    useState<SWAPPSThemeConfig>(DEFAULT_THEME_CONFIG);

  const ActiveComponent =
    demos.find((d) => d.id === activeDemo)?.component ?? AppHeaderDemo;

  return (
    <SWAPPSThemeProvider config={themeConfig} onConfigChange={setThemeConfig}>
      <AppHeader
        orgName="SWAPPS"
        appTitle="Playground"
        utilities={{ themeToggle: true }}
      />
      <div className="playground">
        <nav className="playground__sidebar">
          <h2>Components</h2>
          {demos.map((demo) => (
            <button
              key={demo.id}
              data-active={demo.id === activeDemo}
              onClick={() => setActiveDemo(demo.id)}
            >
              {demo.label}
            </button>
          ))}
        </nav>
        <main className="playground__content">
          <ActiveComponent />
        </main>
      </div>
    </SWAPPSThemeProvider>
  );
}
