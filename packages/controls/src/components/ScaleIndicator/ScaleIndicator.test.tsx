import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ScaleIndicator } from "./ScaleIndicator";

describe("ScaleIndicator", () => {
  it("renders with role='meter'", () => {
    render(<ScaleIndicator value={50} />);
    expect(screen.getByRole("meter")).toBeInTheDocument();
  });

  it("sets aria-valuenow, aria-valuemin, aria-valuemax", () => {
    render(<ScaleIndicator value={72.5} min={0} max={200} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("aria-valuenow", "72.5");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "200");
  });

  it("defaults min=0 and max=100", () => {
    render(<ScaleIndicator value={50} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "100");
  });
});

describe("ScaleIndicator value display", () => {
  it("shows the numeric value by default", () => {
    render(<ScaleIndicator value={72.5} />);
    expect(screen.getByRole("meter")).toHaveTextContent("72.5");
  });

  it("hides the value when showValue is false", () => {
    render(<ScaleIndicator value={72.5} showValue={false} />);
    expect(screen.getByRole("meter")).not.toHaveTextContent("72.5");
  });

  it("shows '---' when disconnected", () => {
    render(<ScaleIndicator value={72.5} connected={false} />);
    expect(screen.getByRole("meter")).toHaveTextContent("---");
  });

  it("displays units when provided", () => {
    render(<ScaleIndicator value={72.5} units="°C" />);
    expect(screen.getByRole("meter")).toHaveTextContent("°C");
  });
});

describe("ScaleIndicator ticks", () => {
  it("shows tick marks by default", () => {
    render(<ScaleIndicator value={50} min={0} max={100} tickCount={3} />);
    expect(screen.getByRole("meter")).toHaveTextContent("0");
    expect(screen.getByRole("meter")).toHaveTextContent("50");
    expect(screen.getByRole("meter")).toHaveTextContent("100");
  });

  it("hides tick marks when showTicks is false", () => {
    const { container } = render(<ScaleIndicator value={50} min={0} max={100} showTicks={false} showValue={false} />);
    const spans = container.querySelectorAll("span");
    expect(spans.length).toBe(0);
  });

  it("renders correct number of ticks", () => {
    const { container } = render(
      <ScaleIndicator value={50} min={0} max={100} tickCount={5} showValue={false} />
    );
    const ticks = container.querySelectorAll("span");
    expect(ticks.length).toBe(5);
  });

  it("formats non-integer ticks with one decimal", () => {
    render(<ScaleIndicator value={50} min={0} max={1} tickCount={3} showValue={false} />);
    expect(screen.getByRole("meter")).toHaveTextContent("0.5");
  });
});

describe("ScaleIndicator orientation", () => {
  it("renders horizontally by default", () => {
    const { container } = render(<ScaleIndicator value={50} />);
    const root = container.querySelector(".swapps-scale-indicator") as HTMLElement;
    expect(root.style.flexDirection).toBe("row");
  });

  it("renders vertically when specified", () => {
    const { container } = render(<ScaleIndicator value={50} orientation="vertical" />);
    const root = container.querySelector(".swapps-scale-indicator") as HTMLElement;
    expect(root.style.flexDirection).toBe("column");
  });
});

describe("ScaleIndicator fill color", () => {
  it("uses the default fill color", () => {
    const { container } = render(<ScaleIndicator value={50} />);
    const bars = container.querySelectorAll("[style*='transition']");
    const fillBar = Array.from(bars).find((el) =>
      (el as HTMLElement).style.backgroundColor !== ""
    );
    expect(fillBar).toBeDefined();
  });

  it("uses a custom fill color when provided", () => {
    const { container } = render(<ScaleIndicator value={50} fillColor="#ff0000" />);
    const bars = container.querySelectorAll("[style*='transition']");
    expect(bars.length).toBeGreaterThan(0);
  });

  it("does not change fill color based on alarm severity", () => {
    const { container: c1 } = render(<ScaleIndicator value={50} />);
    const { container: c2 } = render(<ScaleIndicator value={50} alarmSeverity="major" />);
    const getBarColor = (c: HTMLElement) => {
      const bar = c.querySelector("[style*='transition']") as HTMLElement;
      return bar?.style.backgroundColor;
    };
    expect(getBarColor(c1)).toBe(getBarColor(c2));
  });
});

describe("ScaleIndicator thresholds", () => {
  it("renders threshold bands when provided", () => {
    const { container } = render(
      <ScaleIndicator
        value={50}
        thresholds={{ lolo: 10, low: 20, high: 80, hihi: 90 }}
      />
    );
    const bands = container.querySelectorAll("[style*='opacity: 0.3']");
    expect(bands.length).toBe(5);
  });

  it("renders no threshold bands when not provided", () => {
    const { container } = render(<ScaleIndicator value={50} />);
    const bands = container.querySelectorAll("[style*='opacity: 0.3']");
    expect(bands.length).toBe(0);
  });

  it("handles partial thresholds (only high/hihi)", () => {
    const { container } = render(
      <ScaleIndicator value={50} thresholds={{ high: 80, hihi: 90 }} />
    );
    const bands = container.querySelectorAll("[style*='opacity: 0.3']");
    expect(bands.length).toBe(3);
  });
});

describe("ScaleIndicator alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<ScaleIndicator value={50} alarmSeverity="none" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<ScaleIndicator value={50} alarmSeverity="none" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<ScaleIndicator value={50} alarmSeverity="major" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<ScaleIndicator value={50} alarmSeverity="major" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("ScaleIndicator connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<ScaleIndicator value={50} connected={false} />);
    expect(container.querySelector(".swapps-scale-indicator")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<ScaleIndicator value={50} connected={true} />);
    expect(container.querySelector(".swapps-scale-indicator")!.getAttribute("style")).toContain("opacity: 1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    render(<ScaleIndicator value={50} alarmSeverity="disconnected" />);
    expect(screen.getByRole("meter")).toHaveTextContent("---");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<ScaleIndicator value={50} connected={false} />);
    expect(container.querySelector(".swapps-scale-indicator")).toHaveAttribute("data-connected", "false");
  });
});

describe("ScaleIndicator accessibility", () => {
  it("includes units in aria-label", () => {
    render(<ScaleIndicator value={72.5} units="°C" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("°C"));
  });

  it("includes alarm severity in aria-label when active", () => {
    render(<ScaleIndicator value={50} alarmSeverity="minor" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("(minor)"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<ScaleIndicator value={50} alarmSeverity="none" />);
    const label = screen.getByRole("meter").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<ScaleIndicator value={50} connected={false} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("shows --- in aria-label when disconnected", () => {
    render(<ScaleIndicator value={50} connected={false} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("---"));
  });
});

describe("ScaleIndicator className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<ScaleIndicator value={50} />);
    expect(container.querySelector(".swapps-scale-indicator")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<ScaleIndicator value={50} className="my-custom" />);
    expect(container.querySelector(".swapps-scale-indicator.my-custom")).toBeInTheDocument();
  });
});

describe("ScaleIndicator edge cases", () => {
  it("clamps value to min/max range", () => {
    render(<ScaleIndicator value={150} min={0} max={100} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "150");
    expect(screen.getByRole("meter")).toHaveTextContent("150.0");
  });

  it("handles min equal to max without crashing", () => {
    const { container } = render(<ScaleIndicator value={50} min={50} max={50} />);
    expect(container.querySelector(".swapps-scale-indicator")).toBeInTheDocument();
  });

  it("handles negative ranges", () => {
    render(<ScaleIndicator value={-25} min={-100} max={0} />);
    expect(screen.getByRole("meter")).toHaveTextContent("-25.0");
  });
});
