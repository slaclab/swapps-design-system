import React from "react";
import type { BaseWidgetProps } from "../../types/alarm";
import { ALARM_COLORS } from "../../types/alarm";

export type DisplayFormat =
  | "default"
  | "exponential"
  | "engineering"
  | "hex"
  | "binary"
  | "string";

export interface PVLabelProps extends BaseWidgetProps {
  value?: number | string | null;
  units?: string;
  precision?: number;
  format?: DisplayFormat;
  showUnits?: boolean;
}

const SI_PREFIXES: [number, string][] = [
  [1e15, "P"],
  [1e12, "T"],
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
  [1e-3, "m"],
  [1e-6, "µ"],
  [1e-9, "n"],
  [1e-12, "p"],
  [1e-15, "f"],
];

function formatEngineering(value: number, precision: number): string {
  if (value === 0) return "0";
  const abs = Math.abs(value);
  for (const [threshold, prefix] of SI_PREFIXES) {
    if (abs >= threshold) {
      return (value / threshold).toFixed(precision) + prefix;
    }
  }
  return value.toExponential(precision);
}

function formatDisplayValue(
  value: number | string | null | undefined,
  format: DisplayFormat,
  precision: number
): string {
  if (value == null) return "---";
  if (typeof value === "string") return value;
  if (!Number.isFinite(value)) return String(value);

  switch (format) {
    case "exponential":
      return value.toExponential(precision);
    case "engineering":
      return formatEngineering(value, precision);
    case "hex":
      return "0x" + Math.round(value).toString(16).toUpperCase();
    case "binary":
      return "0b" + (value >>> 0).toString(2);
    case "string":
      return String(value);
    default:
      return value.toFixed(precision);
  }
}

const ALARM_OK_COLOR = "#24a148";
const ALARM_ICON_SIZE = "0.6em";

function AlarmIndicator({ severity }: { severity: string }) {
  const active = severity !== "none";
  const color = active
    ? ALARM_COLORS[severity as keyof typeof ALARM_COLORS]
    : ALARM_OK_COLOR;

  return (
    <svg
      className="swapps-pv-label__alarm"
      aria-hidden="true"
      width={ALARM_ICON_SIZE}
      height={ALARM_ICON_SIZE}
      viewBox="0 0 10 10"
      style={{ marginRight: "0.35em", flexShrink: 0, opacity: active ? 1 : 0 }}
      data-active={active}
    >
      <circle cx="5" cy="5" r="5" fill={color} />
    </svg>
  );
}

export function PVLabel({
  value,
  units,
  precision = 3,
  format = "default",
  alarmSeverity = "none",
  connected = true,
  showUnits = true,
  className,
}: PVLabelProps) {
  const disconnected = !connected || alarmSeverity === "disconnected";
  const displayValue = disconnected
    ? "---"
    : formatDisplayValue(value, format, precision);

  const hasAlarm = alarmSeverity !== "none";

  const label = [
    displayValue,
    showUnits && units ? units : null,
    disconnected
      ? "(disconnected)"
      : hasAlarm
        ? `(${alarmSeverity})`
        : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={`swapps-pv-label ${className ?? ""}`}
      role="status"
      aria-label={label}
      aria-live="polite"
      data-alarm={alarmSeverity}
      data-connected={connected}
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: "var(--cds-code-01, monospace)",
        opacity: disconnected ? 0.4 : 1,
      }}
    >
      <AlarmIndicator severity={alarmSeverity} />
      {displayValue}
      {showUnits && units && (
        <span style={{ marginLeft: "0.25em", fontSize: "0.85em" }}>
          {units}
        </span>
      )}
    </span>
  );
}
