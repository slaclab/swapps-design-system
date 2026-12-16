import React, { useState, useMemo } from "react";
import {
  AppHeader,
  SWAPPSThemeProvider,
  useSWAPPSTheme,
  type NavigationItem,
  type AdminConfig,
  type UtilityConfig,
  type SWAPPSThemeConfig,
  type BrandingConfig,
} from "@swapps/ui";
import { Search } from "@carbon/icons-react";

/* ------------------------------------------------------------------ */
/*  Presets                                                           */
/* ------------------------------------------------------------------ */

const presetNames: Record<string, { orgName: string; appTitle: string }> = {
  typical: { orgName: "SLAC", appTitle: "Beam Monitor" },
  noOrg: { orgName: "", appTitle: "Machine Learning Toolkit" },
  longName: {
    orgName: "Stanford Linear Accelerator Center",
    appTitle: "Accelerator Beam Position Monitor Dashboard",
  },
};

const presetNavSets: Record<string, NavigationItem[]> = {
  none: [],
  minimal: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Settings", href: "/settings" },
  ],
  standard: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Devices", href: "/devices" },
    { label: "History", href: "/history" },
    { label: "Reports", href: "/reports" },
    { label: "Settings", href: "/settings" },
  ],
  many: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Devices", href: "/devices" },
    { label: "Magnets", href: "/magnets" },
    { label: "RF", href: "/rf" },
    { label: "Vacuum", href: "/vacuum" },
    { label: "Timing", href: "/timing" },
    { label: "History", href: "/history" },
    { label: "Reports", href: "/reports" },
    { label: "Alarms", href: "/alarms" },
    { label: "Settings", href: "/settings" },
  ],
};

const scenarios = [
  {
    id: "default",
    label: "Default",
    description:
      "SLAC Beam Monitor with standard navigation, theme toggle, and branding via the theme provider.",
  },
  {
    id: "minimal",
    label: "Minimal",
    description: "Just an app title — the simplest valid header with nothing else enabled.",
  },
  {
    id: "maximal",
    label: "Maximal",
    description:
      "Everything turned on at once — long names, logo, search, 10 nav items, admin, and all utility icons. Tests overflow and crowding.",
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function PlaceholderLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor">
        S
      </text>
    </svg>
  );
}

function SearchSlot() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem", opacity: 0.7 }}>
      <Search size={16} />
      <span style={{ fontSize: "0.875rem" }}>Search…</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared styles                                                     */
/* ------------------------------------------------------------------ */

const hintStyle: React.CSSProperties = {
  fontSize: "0.75rem",
  lineHeight: 1.4,
  color: "var(--cds-text-secondary, #525252)",
  margin: "0 0 0.75rem",
};

const sectionStyle: React.CSSProperties = {
  padding: "1rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "4px",
};

const sectionTitleStyle: React.CSSProperties = {
  margin: "0 0 0.25rem",
  fontSize: "0.875rem",
  fontWeight: 600,
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.75rem",
  fontWeight: 600,
  marginBottom: "0.25rem",
  color: "var(--cds-text-secondary, #525252)",
};

const inputStyle: React.CSSProperties = {
  padding: "0.375rem 0.5rem",
  fontSize: "0.875rem",
  border: "1px solid var(--cds-border-strong, #8d8d8d)",
  borderRadius: "2px",
  background: "var(--cds-field-01, #f4f4f4)",
  color: "var(--cds-text-primary, #161616)",
  width: "100%",
  boxSizing: "border-box",
};

const buttonRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "0.5rem",
  flexWrap: "wrap",
  marginBottom: "0.75rem",
};

const presetBtnStyle: React.CSSProperties = {
  padding: "0.25rem 0.75rem",
  fontSize: "0.75rem",
  border: "1px solid var(--cds-border-subtle, #e0e0e0)",
  borderRadius: "2px",
  background: "var(--cds-layer-01, #f4f4f4)",
  color: "var(--cds-text-primary, #161616)",
  cursor: "pointer",
};

const checkboxLabelStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: "0.875rem",
  marginBottom: "0.375rem",
};

/* ------------------------------------------------------------------ */
/*  Demo component                                                    */
/* ------------------------------------------------------------------ */

export default function AppHeaderDemo() {
  const [orgName, setOrgName] = useState("");
  const [appTitle, setAppTitle] = useState("Beam Monitor");
  const [showLogo, setShowLogo] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [navigation, setNavigation] = useState<NavigationItem[]>(
    presetNavSets.standard
  );
  const [newNavLabel, setNewNavLabel] = useState("");
  const [themeToggle, setThemeToggle] = useState(true);
  const [showReportBug, setShowReportBug] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const [brandingOrgName, setBrandingOrgName] = useState("SLAC");

  const admin: AdminConfig | undefined = showAdmin
    ? { label: "Admin", href: "/admin", visible: true }
    : undefined;

  const utilities: UtilityConfig = {
    themeToggle,
    reportBug: showReportBug
      ? { onClick: () => alert("Bug report clicked"), label: "Report Bug" }
      : undefined,
    help: showHelp
      ? { onClick: () => alert("Help clicked"), label: "Help" }
      : undefined,
    account: showAccount
      ? { onClick: () => alert("Account clicked"), label: "Account" }
      : undefined,
  };

  const { config: parentConfig, setConfig: setParentConfig } = useSWAPPSTheme();

  const themeConfig = useMemo<SWAPPSThemeConfig>(() => {
    const branding: BrandingConfig = {
      organizationName: brandingOrgName,
    };
    return { ...parentConfig, branding };
  }, [parentConfig, brandingOrgName]);

  const addNavItem = () => {
    if (!newNavLabel.trim()) return;
    setNavigation((prev) => [
      ...prev,
      {
        label: newNavLabel.trim(),
        href: `/${newNavLabel.trim().toLowerCase().replace(/\s+/g, "-")}`,
      },
    ]);
    setNewNavLabel("");
  };

  const removeNavItem = (index: number) => {
    setNavigation((prev) => prev.filter((_, i) => i !== index));
  };

  const applyScenario = (scenario: string) => {
    switch (scenario) {
      case "default":
        setOrgName("");
        setAppTitle("Beam Monitor");
        setShowLogo(false);
        setShowSearch(false);
        setNavigation(presetNavSets.standard);
        setShowAdmin(false);
        setThemeToggle(true);
        setShowReportBug(false);
        setShowHelp(false);
        setShowAccount(false);
        setBrandingOrgName("SLAC");
        break;
      case "minimal":
        setOrgName("");
        setAppTitle("BPM");
        setShowLogo(false);
        setShowSearch(false);
        setNavigation([]);
        setShowAdmin(false);
        setThemeToggle(false);
        setShowReportBug(false);
        setShowHelp(false);
        setShowAccount(false);
        setBrandingOrgName("");
        break;
      case "maximal":
        setOrgName("Stanford Linear Accelerator Center");
        setAppTitle("Accelerator Beam Position Monitor Dashboard");
        setShowLogo(true);
        setShowSearch(true);
        setNavigation(presetNavSets.many);
        setShowAdmin(true);
        setThemeToggle(true);
        setShowReportBug(true);
        setShowHelp(true);
        setShowAccount(true);
        break;
    }
  };

  return (
    <div>
      <h1>AppHeader</h1>
      <p style={{ ...hintStyle, marginBottom: "1.25rem", fontSize: "0.8125rem" }}>
        Explore every configuration of the AppHeader component. The header
        renders fixed at the top of the page — just like it does for real
        consumers. Use the scenario presets to quickly jump to common setups,
        or fine-tune individual props in the sections below.
      </p>

      {/* Live header */}
      <SWAPPSThemeProvider config={themeConfig} onConfigChange={setParentConfig}>
        <AppHeader
          orgName={orgName || undefined}
          appTitle={appTitle}
          navigation={navigation}
          logo={showLogo ? <PlaceholderLogo /> : undefined}
          search={showSearch ? <SearchSlot /> : undefined}
          admin={admin}
          utilities={utilities}
          onNavigate={(href) => console.log("Navigate:", href)}
        />
      </SWAPPSThemeProvider>

      {/* ── Presets ─────────────────────────────────────────────── */}
      <section style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
          Presets
        </h2>
        <p style={hintStyle}>
          Click a preset to configure the header for a common scenario. You can
          then fine-tune individual settings below.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => applyScenario(s.id)}
              style={{
                textAlign: "left",
                padding: "0.75rem 1rem",
                border: "1px solid var(--cds-border-subtle, #e0e0e0)",
                borderRadius: "4px",
                background: "var(--cds-layer-01, #f4f4f4)",
                color: "var(--cds-text-primary, #161616)",
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.25rem" }}>
                {s.label}
              </div>
              <div style={{ fontSize: "0.75rem", lineHeight: 1.4, color: "var(--cds-text-secondary, #525252)" }}>
                {s.description}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Customize ───────────────────────────────────────────── */}
      <section>
        <h2 style={{ fontSize: "1.125rem", fontWeight: 600, margin: "0 0 0.5rem" }}>
          Customize
        </h2>
        <p style={hintStyle}>
          Adjust individual props to test specific configurations. Changes
          update the header at the top of the page instantly.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {/* Names */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Names</h3>
            <p style={hintStyle}>
              Controls the text in the header bar. Try a very long name to see
              truncation behavior, or clear the org name to see how the prefix
              disappears.
            </p>
            <div style={buttonRowStyle}>
              {Object.entries(presetNames).map(([key, val]) => (
                <button
                  key={key}
                  style={presetBtnStyle}
                  onClick={() => {
                    setOrgName(val.orgName);
                    setAppTitle(val.appTitle);
                    if (!val.orgName) setBrandingOrgName("");
                  }}
                >
                  {key}
                </button>
              ))}
            </div>
            <div style={{ marginBottom: "0.5rem" }}>
              <label style={labelStyle}>Org Name</label>
              <input
                style={inputStyle}
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="(empty to hide the prefix)"
              />
            </div>
            <div style={{ marginBottom: "0.5rem" }}>
              <label style={labelStyle}>App Title</label>
              <input
                style={inputStyle}
                value={appTitle}
                onChange={(e) => setAppTitle(e.target.value)}
                placeholder="Required — the application name"
              />
            </div>
            <div>
              <label style={labelStyle}>Branding Org Name (theme fallback)</label>
              <input
                style={inputStyle}
                value={brandingOrgName}
                onChange={(e) => {
                  setBrandingOrgName(e.target.value);
                  if (e.target.value) setOrgName("");
                }}
                placeholder="Shown when Org Name above is empty"
              />
            </div>
          </div>

          {/* Slots */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Slots</h3>
            <p style={hintStyle}>
              Optional elements in the header bar. These appear between the
              title and the navigation links.
            </p>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showLogo}
                onChange={(e) => setShowLogo(e.target.checked)}
              />
              Logo — an icon or image before the title
            </label>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showSearch}
                onChange={(e) => setShowSearch(e.target.checked)}
              />
              Search — between the title and navigation
            </label>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showAdmin}
                onChange={(e) => setShowAdmin(e.target.checked)}
              />
              Admin — text link, navigates to a settings page
            </label>
          </div>

          {/* Navigation */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Navigation</h3>
            <p style={hintStyle}>
              Links rendered inline in the header bar. Items that don't fit
              collapse into a "More" dropdown. Use the presets to quickly test
              different counts.
            </p>
            <div style={buttonRowStyle}>
              {Object.keys(presetNavSets).map((key) => (
                <button
                  key={key}
                  style={presetBtnStyle}
                  onClick={() => setNavigation(presetNavSets[key])}
                >
                  {key} ({presetNavSets[key].length})
                </button>
              ))}
            </div>
            <div style={{ marginBottom: "0.5rem" }}>
              {navigation.length === 0 && (
                <p style={{ ...hintStyle, fontStyle: "italic", margin: "0 0 0.25rem" }}>
                  No navigation items — the header shows only the title area
                  and utilities.
                </p>
              )}
              {navigation.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "0.25rem",
                    fontSize: "0.875rem",
                  }}
                >
                  <span style={{ flex: 1 }}>
                    {item.label}{" "}
                    <span style={{ color: "var(--cds-text-secondary, #525252)" }}>
                      {item.href}
                    </span>
                  </span>
                  <button
                    style={{ ...presetBtnStyle, color: "var(--cds-text-error, #da1e28)" }}
                    onClick={() => removeNavItem(i)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                style={{ ...inputStyle, flex: 1 }}
                value={newNavLabel}
                onChange={(e) => setNewNavLabel(e.target.value)}
                placeholder="Type a label and press Enter"
                onKeyDown={(e) => e.key === "Enter" && addNavItem()}
              />
              <button style={presetBtnStyle} onClick={addNavItem}>
                Add
              </button>
            </div>
          </div>

          {/* Utility Icons */}
          <div style={sectionStyle}>
            <h3 style={sectionTitleStyle}>Utility Icons</h3>
            <p style={hintStyle}>
              Icon buttons on the right side of the header. Each appears in a
              fixed order: theme toggle, bug report, help, account.
            </p>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={themeToggle}
                onChange={(e) => setThemeToggle(e.target.checked)}
              />
              Theme toggle — switches light/dark mode
            </label>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showReportBug}
                onChange={(e) => setShowReportBug(e.target.checked)}
              />
              Report Bug — debug icon, fires onClick
            </label>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showHelp}
                onChange={(e) => setShowHelp(e.target.checked)}
              />
              Help — can link to a URL or fire onClick
            </label>
            <label style={checkboxLabelStyle}>
              <input
                type="checkbox"
                checked={showAccount}
                onChange={(e) => setShowAccount(e.target.checked)}
              />
              Account — user avatar icon, fires onClick
            </label>
          </div>
        </div>
      </section>
    </div>
  );
}
