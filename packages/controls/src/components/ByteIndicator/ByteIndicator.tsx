import React from "react";
import type { BaseWidgetProps } from "../../types/alarm";
import { ALARM_COLORS } from "../../types/alarm";

export interface ByteIndicatorProps extends BaseWidgetProps {
  value?: number;
  numBits?: number;
  labels?: string[];
  orientation?: "horizontal" | "vertical";
  bitOrder?: "msb" | "lsb";
  onColor?: string;
  offColor?: string;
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
      className="swapps-byte-indicator__alarm"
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

export function ByteIndicator({
  value = 0,
  numBits = 8,
  labels,
  orientation = "horizontal",
  bitOrder = "msb",
  onColor = "#24a148",
  offColor = "#525252",
  alarmSeverity = "none",
  connected = true,
  className,
}: ByteIndicatorProps) {
  const disconnected = !connected || alarmSeverity === "disconnected";

  const bits: number[] = [];
  for (let i = 0; i < numBits; i++) {
    bits.push((value >>> i) & 1);
  }

  const ordered = bitOrder === "msb" ? [...bits].reverse() : bits;
  const orderedIndices =
    bitOrder === "msb"
      ? Array.from({ length: numBits }, (_, i) => numBits - 1 - i)
      : Array.from({ length: numBits }, (_, i) => i);

  return (
    <div
      className={`swapps-byte-indicator ${className ?? ""}`}
      role="group"
      aria-label={`Byte indicator: ${value}${disconnected ? " (disconnected)" : alarmSeverity !== "none" ? ` (${alarmSeverity})` : ""}`}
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
          flexDirection: orientation === "vertical" ? "column" : "row",
          gap: "2px",
          border: "2px solid var(--cds-border-subtle, #e0e0e0)",
          borderRadius: "2px",
          padding: "2px",
        }}
      >
        {ordered.map((bit, displayIndex) => {
          const bitIndex = orderedIndices[displayIndex];
          const isOn = bit === 1;
          const label = labels?.[bitIndex];
          const ariaLabel = `Bit ${bitIndex}: ${isOn ? "on" : "off"}${label ? ` – ${label}` : ""}`;
          const color = disconnected ? "#8d8d8d" : isOn ? onColor : offColor;

          return (
            <div
              key={bitIndex}
              role="img"
              aria-label={ariaLabel}
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "2px",
                backgroundColor: color,
                transition: "background-color 150ms",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
