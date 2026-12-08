import { useState } from "react";
import {
  SWAPPSThemeProvider,
  DEFAULT_THEME_CONFIG,
  type SWAPPSThemeConfig,
} from "@swapps/ui";
import AppHeaderDemo from "./demos/AppHeaderDemo";
import AppShellDemo from "./demos/AppShellDemo";
import ControlsDemo from "./demos/ControlsDemo";
import ChartsDemo from "./demos/ChartsDemo";
import "./App.css";

const demos = [
  { id: "app-header", label: "AppHeader", component: AppHeaderDemo },
  { id: "app-shell", label: "AppShell", component: AppShellDemo },
  { id: "controls", label: "Controls", component: ControlsDemo },
  { id: "charts", label: "Charts", component: ChartsDemo },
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
