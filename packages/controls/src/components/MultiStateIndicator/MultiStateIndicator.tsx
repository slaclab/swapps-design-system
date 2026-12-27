import React from "react";
import type { BaseWidgetProps } from "../../types/alarm";
import { ALARM_COLORS } from "../../types/alarm";

export interface StateDefinition {
  value: number | string;
  label: string;
  color: string;
  icon?: React.ReactNode;
}

export interface MultiStateIndicatorProps extends BaseWidgetProps {
  value: number | string;
  states: StateDefinition[];
  shape?: "rectangle" | "circle" | "badge";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

const SIZE_MAP = {
  sm: { width: 24, height: 24, fontSize: 11, padding: "2px 6px" },
  md: { width: 36, height: 36, fontSize: 13, padding: "4px 10px" },
  lg: { width: 48, height: 48, fontSize: 15, padding: "6px 14px" },
} as const;

const ALARM_OK_COLOR = "#24a148";
const ALARM_ICON_SIZE = "0.6em";

function AlarmIndicator({ severity }: { severity: string }) {
  const active = severity !== "none";
  const color = active
    ? ALARM_COLORS[severity as keyof typeof ALARM_COLORS]
    : ALARM_OK_COLOR;

  return (
    <svg
      className="swapps-multi-state-indicator__alarm"
      aria-hidden="true"
      width={ALARM_ICON_SIZE}
      height={ALARM_ICON_SIZE}
      viewBox="0 0 10 10"
      style={{ flexShrink: 0, opacity: active ? 1 : 0 }}
      data-active={active}
    >
      <circle cx="5" cy="5" r="5" fill={color} />
    </svg>
  );
}

export function MultiStateIndicator({
  value,
  states,
  shape = "rectangle",
  size = "md",
  showLabel = true,
  alarmSeverity = "none",
  connected = true,
  className,
}: MultiStateIndicatorProps) {
  const disconnected = !connected || alarmSeverity === "disconnected";
  const matched = states.find((s) => s.value === value);
  const label = matched?.label ?? "Unknown";
  const color = disconnected ? "#8d8d8d" : (matched?.color ?? "#8d8d8d");
  const icon = matched?.icon;

  const dims = SIZE_MAP[size];

  const shapeStyle: React.CSSProperties =
    shape === "circle"
      ? {
          width: dims.width,
          height: dims.height,
          borderRadius: "50%",
        }
      : shape === "badge"
        ? {
            borderRadius: "999px",
            padding: dims.padding,
          }
        : {
            width: dims.width,
            height: dims.height,
            borderRadius: "4px",
          };

  return (
    <div
      className={`swapps-multi-state-indicator ${className ?? ""}`}
      role="status"
      aria-label={`${label}${disconnected ? " (disconnected)" : alarmSeverity !== "none" ? ` (${alarmSeverity})` : ""}`}
      data-alarm={alarmSeverity}
      data-connected={connected}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        opacity: disconnected ? 0.4 : 1,
      }}
    >
      <AlarmIndicator severity={alarmSeverity} />
      <div
        style={{
          ...shapeStyle,
          backgroundColor: color,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontSize: dims.fontSize,
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      {showLabel && (
        <span style={{ fontSize: dims.fontSize, whiteSpace: "nowrap" }}>
          {label}
        </span>
      )}
    </div>
  );
}
