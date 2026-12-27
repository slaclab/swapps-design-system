import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AnalogGauge } from "./AnalogGauge";

describe("AnalogGauge", () => {
  it("renders with role='meter'", () => {
    render(<AnalogGauge value={50} />);
    expect(screen.getByRole("meter")).toBeInTheDocument();
  });

  it("sets aria-valuenow, aria-valuemin, aria-valuemax", () => {
    render(<AnalogGauge value={72} min={0} max={200} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("aria-valuenow", "72");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "200");
  });

  it("defaults min=0 and max=100", () => {
    render(<AnalogGauge value={50} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("aria-valuemin", "0");
    expect(meter).toHaveAttribute("aria-valuemax", "100");
  });

  it("clamps value to min/max for aria-valuenow", () => {
    render(<AnalogGauge value={150} min={0} max={100} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("AnalogGauge value display", () => {
  it("shows the value label by default", () => {
    render(<AnalogGauge value={50} />);
    const svgText = screen.getByRole("meter").querySelector("text");
    expect(svgText).toBeInTheDocument();
  });

  it("hides the value when showValue is false", () => {
    const { container } = render(<AnalogGauge value={50} showValue={false} />);
    const texts = container.querySelectorAll("text[font-weight='600']");
    expect(texts.length).toBe(0);
  });

  it("displays units when provided", () => {
    render(<AnalogGauge value={50} units="°C" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("°C"));
  });
});

describe("AnalogGauge ticks", () => {
  it("renders tick marks by default", () => {
    const { container } = render(<AnalogGauge value={50} />);
    const tickGroups = container.querySelectorAll("g[key]");
    expect(container.querySelectorAll("line").length).toBeGreaterThan(0);
  });

  it("hides ticks when showTicks is false", () => {
    const { container } = render(<AnalogGauge value={50} showTicks={false} />);
    const lines = container.querySelectorAll("line");
    expect(lines.length).toBe(1);
  });
});

describe("AnalogGauge thresholds", () => {
  it("renders threshold arcs when provided", () => {
    const { container } = render(
      <AnalogGauge value={50} thresholds={{ lolo: 10, low: 20, high: 80, hihi: 90 }} />
    );
    const paths = container.querySelectorAll("path[opacity='0.4']");
    expect(paths.length).toBe(5);
  });

  it("renders no threshold arcs when not provided", () => {
    const { container } = render(<AnalogGauge value={50} />);
    const paths = container.querySelectorAll("path[opacity='0.4']");
    expect(paths.length).toBe(0);
  });

  it("handles partial thresholds", () => {
    const { container } = render(
      <AnalogGauge value={50} thresholds={{ high: 80, hihi: 90 }} />
    );
    const paths = container.querySelectorAll("path[opacity='0.4']");
    expect(paths.length).toBeGreaterThan(0);
  });
});

describe("AnalogGauge needle color", () => {
  it("uses currentColor for needle regardless of alarm", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="major" />);
    const needle = container.querySelector("line[stroke-width='2.5']") as SVGLineElement;
    expect(needle?.getAttribute("stroke")).toBe("currentColor");
  });

  it("uses currentColor for value text regardless of alarm", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="major" />);
    const valueText = container.querySelector("text[font-weight='600']") as SVGTextElement;
    expect(valueText?.getAttribute("fill")).toBe("currentColor");
  });
});

describe("AnalogGauge alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="none" />);
    expect(container.querySelector("svg.swapps-analog-gauge__alarm")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="none" />);
    const svg = container.querySelector("svg.swapps-analog-gauge__alarm") as HTMLElement;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="major" />);
    const svg = container.querySelector("svg.swapps-analog-gauge__alarm") as HTMLElement;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="major" />);
    expect(container.querySelector("svg.swapps-analog-gauge__alarm")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("AnalogGauge connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<AnalogGauge value={50} connected={false} />);
    expect(container.querySelector(".swapps-analog-gauge")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<AnalogGauge value={50} connected={true} />);
    expect(container.querySelector(".swapps-analog-gauge")!.getAttribute("style")).toContain("opacity: 1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    const { container } = render(<AnalogGauge value={50} alarmSeverity="disconnected" />);
    expect(container.querySelector(".swapps-analog-gauge")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<AnalogGauge value={50} connected={false} />);
    expect(container.querySelector(".swapps-analog-gauge")).toHaveAttribute("data-connected", "false");
  });
});

describe("AnalogGauge accessibility", () => {
  it("includes units in aria-label", () => {
    render(<AnalogGauge value={50} units="RPM" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("RPM"));
  });

  it("includes alarm severity in aria-label when active", () => {
    render(<AnalogGauge value={50} alarmSeverity="minor" />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("(minor)"));
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<AnalogGauge value={50} connected={false} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("shows --- in aria-label when disconnected", () => {
    render(<AnalogGauge value={50} connected={false} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-label", expect.stringContaining("---"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<AnalogGauge value={50} alarmSeverity="none" />);
    const label = screen.getByRole("meter").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });
});

describe("AnalogGauge className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<AnalogGauge value={50} />);
    expect(container.querySelector(".swapps-analog-gauge")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<AnalogGauge value={50} className="my-custom" />);
    expect(container.querySelector(".swapps-analog-gauge.my-custom")).toBeInTheDocument();
  });
});

describe("AnalogGauge edge cases", () => {
  it("handles min equal to max without crashing", () => {
    const { container } = render(<AnalogGauge value={50} min={50} max={50} />);
    expect(container.querySelector(".swapps-analog-gauge")).toBeInTheDocument();
  });

  it("handles negative ranges", () => {
    render(<AnalogGauge value={-25} min={-100} max={0} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "-25");
  });

  it("supports custom arcSpan", () => {
    const { container } = render(<AnalogGauge value={50} arcSpan={180} />);
    expect(container.querySelector(".swapps-analog-gauge")).toBeInTheDocument();
  });
});
