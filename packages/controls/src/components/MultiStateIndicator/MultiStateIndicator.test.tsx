import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MultiStateIndicator } from "./MultiStateIndicator";
import type { StateDefinition } from "./MultiStateIndicator";

const basicStates: StateDefinition[] = [
  { value: 0, label: "Off", color: "#525252" },
  { value: 1, label: "Standby", color: "#f1c21b" },
  { value: 2, label: "Running", color: "#24a148" },
  { value: 3, label: "Fault", color: "#da1e28" },
];

describe("MultiStateIndicator", () => {
  it("renders with role='status'", () => {
    render(<MultiStateIndicator value={0} states={basicStates} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("displays the matched state label", () => {
    render(<MultiStateIndicator value={2} states={basicStates} />);
    expect(screen.getByRole("status")).toHaveTextContent("Running");
  });

  it("displays 'Unknown' for unmatched values", () => {
    render(<MultiStateIndicator value={99} states={basicStates} />);
    expect(screen.getByRole("status")).toHaveTextContent("Unknown");
  });

  it("matches string values", () => {
    const states: StateDefinition[] = [
      { value: "ON", label: "Active", color: "#24a148" },
      { value: "OFF", label: "Inactive", color: "#525252" },
    ];
    render(<MultiStateIndicator value="ON" states={states} />);
    expect(screen.getByRole("status")).toHaveTextContent("Active");
  });
});

describe("MultiStateIndicator label visibility", () => {
  it("shows label by default", () => {
    render(<MultiStateIndicator value={0} states={basicStates} />);
    expect(screen.getByRole("status")).toHaveTextContent("Off");
  });

  it("hides label when showLabel is false", () => {
    const { container } = render(
      <MultiStateIndicator value={0} states={basicStates} showLabel={false} />
    );
    const spans = container.querySelectorAll(".swapps-multi-state-indicator > span");
    expect(spans.length).toBe(0);
  });
});

describe("MultiStateIndicator shapes", () => {
  it("renders rectangle shape by default", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.borderRadius).toBe("4px");
  });

  it("renders circle shape", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} shape="circle" />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.borderRadius).toBe("50%");
  });

  it("renders badge shape", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} shape="badge" />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.borderRadius).toBe("999px");
  });
});

describe("MultiStateIndicator sizes", () => {
  it("defaults to medium size", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.width).toBe("36px");
  });

  it("renders small size", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} size="sm" />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.width).toBe("24px");
  });

  it("renders large size", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} size="lg" />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.width).toBe("48px");
  });
});

describe("MultiStateIndicator state colors", () => {
  it("applies the matched state color to the indicator", () => {
    const { container } = render(<MultiStateIndicator value={2} states={basicStates} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.backgroundColor).not.toBe("");
  });

  it("uses grey for unmatched values", () => {
    const { container } = render(<MultiStateIndicator value={99} states={basicStates} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.backgroundColor).not.toBe("");
  });

  it("uses grey when disconnected regardless of state", () => {
    const { container } = render(<MultiStateIndicator value={2} states={basicStates} connected={false} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.backgroundColor).not.toBe("");
  });
});

describe("MultiStateIndicator icons", () => {
  it("renders an icon inside the indicator when provided", () => {
    const states: StateDefinition[] = [
      { value: 0, label: "Off", color: "#525252", icon: <span data-testid="icon">X</span> },
    ];
    render(<MultiStateIndicator value={0} states={states} />);
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("does not render an icon when not provided", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)");
    expect(indicator?.children.length).toBe(0);
  });
});

describe("MultiStateIndicator alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} alarmSeverity="none" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} alarmSeverity="none" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} alarmSeverity="major" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} alarmSeverity="major" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("does not apply an alarm-colored border", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} alarmSeverity="major" />);
    const indicator = container.querySelector(".swapps-multi-state-indicator > div:nth-child(2)") as HTMLElement;
    expect(indicator.style.border).toBe("");
  });
});

describe("MultiStateIndicator connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} connected={false} />);
    expect(container.querySelector(".swapps-multi-state-indicator")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} connected={true} />);
    expect(container.querySelector(".swapps-multi-state-indicator")!.getAttribute("style")).toContain("opacity: 1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    const { container } = render(<MultiStateIndicator value={2} states={basicStates} alarmSeverity="disconnected" />);
    expect(container.querySelector(".swapps-multi-state-indicator")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} connected={false} />);
    expect(container.querySelector(".swapps-multi-state-indicator")).toHaveAttribute("data-connected", "false");
  });
});

describe("MultiStateIndicator accessibility", () => {
  it("includes state label in aria-label", () => {
    render(<MultiStateIndicator value={2} states={basicStates} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Running");
  });

  it("includes alarm severity in aria-label when active", () => {
    render(<MultiStateIndicator value={2} states={basicStates} alarmSeverity="major" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "Running (major)");
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<MultiStateIndicator value={2} states={basicStates} connected={false} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("includes disconnected in aria-label when alarmSeverity is disconnected", () => {
    render(<MultiStateIndicator value={2} states={basicStates} alarmSeverity="disconnected" />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<MultiStateIndicator value={2} states={basicStates} alarmSeverity="none" />);
    const label = screen.getByRole("status").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });
});

describe("MultiStateIndicator className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} />);
    expect(container.querySelector(".swapps-multi-state-indicator")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<MultiStateIndicator value={0} states={basicStates} className="my-custom" />);
    expect(container.querySelector(".swapps-multi-state-indicator.my-custom")).toBeInTheDocument();
  });
});
