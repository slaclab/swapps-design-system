import React from "react";
import type { BaseWidgetProps } from "../../types/alarm";
import { ALARM_COLORS } from "../../types/alarm";

export interface SymbolDefinition {
  value: number | string;
  label: string;
  src?: string;
  fill?: string;
}

export interface PVSymbolProps extends BaseWidgetProps {
  value: number | string;
  symbols: SymbolDefinition[];
  width?: number | string;
  height?: number | string;
  rotation?: number;
  children?: React.ReactNode;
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
      className="swapps-pv-symbol__alarm"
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

export function PVSymbol({
  value,
  symbols,
  width = 48,
  height = 48,
  rotation = 0,
  alarmSeverity = "none",
  connected = true,
  children,
  className,
}: PVSymbolProps) {
  const disconnected = !connected || alarmSeverity === "disconnected";
  const matched = symbols.find((s) => s.value === value);
  const label = matched?.label ?? `State: ${value}`;

  return (
    <div
      className={`swapps-pv-symbol ${className ?? ""}`}
      role="img"
      aria-label={`${label}${disconnected ? " (disconnected)" : alarmSeverity !== "none" ? ` (${alarmSeverity})` : ""}`}
      data-alarm={alarmSeverity}
      data-connected={connected}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        opacity: disconnected ? 0.4 : 1,
      }}
    >
      <AlarmIndicator severity={alarmSeverity} />
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width,
          height,
          borderRadius: "4px",
          overflow: "hidden",
          transform: rotation ? `rotate(${rotation}deg)` : undefined,
        }}
      >
        {matched?.src ? (
          <img
            src={matched.src}
            alt=""
            aria-hidden="true"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        ) : children ? (
          <div
            style={{
              width: "100%",
              height: "100%",
              color: matched?.fill ?? "currentColor",
              fill: matched?.fill ?? "currentColor",
            }}
          >
            {children}
          </div>
        ) : (
          <div
            style={{
              width: "60%",
              height: "60%",
              borderRadius: "50%",
              backgroundColor: matched?.fill ?? "#8d8d8d",
            }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
