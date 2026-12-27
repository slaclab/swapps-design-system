import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PVLabel } from "./PVLabel";

describe("PVLabel", () => {
  it("renders a numeric value with default precision", () => {
    render(<PVLabel value={13.60289} />);
    expect(screen.getByRole("status")).toHaveTextContent("13.603");
  });

  it("renders a string value as-is", () => {
    render(<PVLabel value="Running" />);
    expect(screen.getByRole("status")).toHaveTextContent("Running");
  });

  it("renders '---' when value is null", () => {
    render(<PVLabel value={null} />);
    expect(screen.getByRole("status")).toHaveTextContent("---");
  });

  it("renders '---' when value is undefined", () => {
    render(<PVLabel />);
    expect(screen.getByRole("status")).toHaveTextContent("---");
  });

  it("renders NaN as 'NaN'", () => {
    render(<PVLabel value={NaN} />);
    expect(screen.getByRole("status")).toHaveTextContent("NaN");
  });

  it("renders Infinity as 'Infinity'", () => {
    render(<PVLabel value={Infinity} />);
    expect(screen.getByRole("status")).toHaveTextContent("Infinity");
  });

  it("renders -Infinity as '-Infinity'", () => {
    render(<PVLabel value={-Infinity} />);
    expect(screen.getByRole("status")).toHaveTextContent("-Infinity");
  });
});

describe("PVLabel precision", () => {
  it("uses default precision of 3", () => {
    render(<PVLabel value={1.23456789} />);
    expect(screen.getByRole("status")).toHaveTextContent("1.235");
  });

  it("respects custom precision", () => {
    render(<PVLabel value={1.23456789} precision={5} />);
    expect(screen.getByRole("status")).toHaveTextContent("1.23457");
  });

  it("supports precision of 0", () => {
    render(<PVLabel value={1.567} precision={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("2");
  });
});

describe("PVLabel units", () => {
  it("displays units after the value", () => {
    render(<PVLabel value={13.6} units="GeV" />);
    const el = screen.getByRole("status");
    expect(el).toHaveTextContent("13.600");
    expect(el).toHaveTextContent("GeV");
  });

  it("hides units when showUnits is false", () => {
    render(<PVLabel value={13.6} units="GeV" showUnits={false} />);
    const el = screen.getByRole("status");
    expect(el).toHaveTextContent("13.600");
    expect(el).not.toHaveTextContent("GeV");
  });

  it("does not render units span when units is empty", () => {
    const { container } = render(<PVLabel value={13.6} units="" />);
    const spans = container.querySelectorAll(".swapps-pv-label > span");
    expect(spans.length).toBe(0);
  });
});

describe("PVLabel display formats", () => {
  it("formats in default (fixed-point) mode", () => {
    render(<PVLabel value={3.14159} format="default" precision={2} />);
    expect(screen.getByRole("status")).toHaveTextContent("3.14");
  });

  it("formats in exponential mode", () => {
    render(<PVLabel value={2.41e-9} format="exponential" precision={2} />);
    expect(screen.getByRole("status")).toHaveTextContent("2.41e-9");
  });

  it("formats in engineering mode with SI prefix", () => {
    render(<PVLabel value={2.41e-9} format="engineering" precision={2} />);
    expect(screen.getByRole("status")).toHaveTextContent("2.41n");
  });

  it("formats engineering mode with kilo prefix", () => {
    render(<PVLabel value={4700} format="engineering" precision={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("4.7k");
  });

  it("formats engineering mode with mega prefix", () => {
    render(<PVLabel value={3.5e6} format="engineering" precision={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("3.5M");
  });

  it("formats engineering zero as '0'", () => {
    render(<PVLabel value={0} format="engineering" />);
    expect(screen.getByRole("status")).toHaveTextContent("0");
  });

  it("formats engineering with no prefix for values near 1", () => {
    render(<PVLabel value={42.5} format="engineering" precision={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("42.5");
  });

  it("falls back to exponential for very small engineering values", () => {
    render(<PVLabel value={1e-18} format="engineering" precision={2} />);
    expect(screen.getByRole("status")).toHaveTextContent("e");
  });

  it("formats in hex mode", () => {
    render(<PVLabel value={6719} format="hex" />);
    expect(screen.getByRole("status")).toHaveTextContent("0x1A3F");
  });

  it("formats in binary mode", () => {
    render(<PVLabel value={13} format="binary" />);
    expect(screen.getByRole("status")).toHaveTextContent("0b1101");
  });

  it("formats in string mode", () => {
    render(<PVLabel value={42} format="string" />);
    expect(screen.getByRole("status")).toHaveTextContent("42");
  });
});

describe("PVLabel alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="none" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is 'none'", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="none" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="major" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("shows the indicator for minor severity", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="minor" />);
    expect(container.querySelector("svg")).toHaveAttribute("data-active", "true");
  });

  it("shows the indicator for warning severity", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="warning" />);
    expect(container.querySelector("svg")).toHaveAttribute("data-active", "true");
  });

  it("shows the indicator for invalid severity", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="invalid" />);
    expect(container.querySelector("svg")).toHaveAttribute("data-active", "true");
  });

  it("shows the indicator for disconnected severity", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="disconnected" />);
    expect(container.querySelector("svg")).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<PVLabel value={1} alarmSeverity="major" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("never applies color to the text itself", () => {
    render(<PVLabel value={1} alarmSeverity="major" />);
    const el = screen.getByRole("status");
    expect(el.style.color).toBe("");
  });

  it("sets data-alarm attribute", () => {
    render(<PVLabel value={1} alarmSeverity="major" />);
    expect(screen.getByRole("status")).toHaveAttribute("data-alarm", "major");
  });

  it("sets data-connected attribute", () => {
    render(<PVLabel value={1} connected={true} />);
    expect(screen.getByRole("status")).toHaveAttribute("data-connected", "true");
  });
});

describe("PVLabel connected state", () => {
  it("shows value when connected", () => {
    render(<PVLabel value={42} connected={true} />);
    expect(screen.getByRole("status")).toHaveTextContent("42.000");
  });

  it("shows '---' when disconnected", () => {
    render(<PVLabel value={42} connected={false} />);
    expect(screen.getByRole("status")).toHaveTextContent("---");
  });

  it("reduces opacity when disconnected", () => {
    render(<PVLabel value={42} connected={false} />);
    expect(screen.getByRole("status").style.opacity).toBe("0.4");
  });

  it("has full opacity when connected", () => {
    render(<PVLabel value={42} connected={true} />);
    expect(screen.getByRole("status").style.opacity).toBe("1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    render(<PVLabel value={42} alarmSeverity="disconnected" />);
    expect(screen.getByRole("status")).toHaveTextContent("---");
    expect(screen.getByRole("status").style.opacity).toBe("0.4");
  });

  it("sets data-connected to false when disconnected", () => {
    render(<PVLabel value={42} connected={false} />);
    expect(screen.getByRole("status")).toHaveAttribute("data-connected", "false");
  });
});

describe("PVLabel accessibility", () => {
  it("has role='status'", () => {
    render(<PVLabel value={1} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("has aria-live='polite'", () => {
    render(<PVLabel value={1} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
  });

  it("includes value and units in aria-label", () => {
    render(<PVLabel value={13.6} units="GeV" precision={1} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "13.6 GeV");
  });

  it("includes alarm severity in aria-label", () => {
    render(<PVLabel value={1} alarmSeverity="major" precision={0} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "1 (major)");
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<PVLabel value={1} connected={false} />);
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(disconnected)")
    );
  });

  it("includes disconnected in aria-label when alarmSeverity is disconnected", () => {
    render(<PVLabel value={1} alarmSeverity="disconnected" />);
    expect(screen.getByRole("status")).toHaveAttribute(
      "aria-label",
      expect.stringContaining("(disconnected)")
    );
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<PVLabel value={1} alarmSeverity="none" />);
    const label = screen.getByRole("status").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });

  it("omits units from aria-label when showUnits is false", () => {
    render(<PVLabel value={1} units="mA" showUnits={false} precision={0} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-label", "1");
  });
});

describe("PVLabel className", () => {
  it("applies the base CSS class", () => {
    render(<PVLabel value={1} />);
    expect(screen.getByRole("status").classList.contains("swapps-pv-label")).toBe(true);
  });

  it("appends custom className", () => {
    render(<PVLabel value={1} className="my-custom" />);
    const el = screen.getByRole("status");
    expect(el.classList.contains("swapps-pv-label")).toBe(true);
    expect(el.classList.contains("my-custom")).toBe(true);
  });
});
