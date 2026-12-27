import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PVSymbol } from "./PVSymbol";
import type { SymbolDefinition } from "./PVSymbol";

const basicSymbols: SymbolDefinition[] = [
  { value: 0, label: "Closed", fill: "#da1e28" },
  { value: 1, label: "Open", fill: "#24a148" },
  { value: 2, label: "Moving", fill: "#f1c21b" },
];

describe("PVSymbol", () => {
  it("renders with role='img'", () => {
    render(<PVSymbol value={0} symbols={basicSymbols} />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("matches state and uses label for aria-label", () => {
    render(<PVSymbol value={1} symbols={basicSymbols} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Open");
  });

  it("falls back to 'State: <value>' for unmatched values", () => {
    render(<PVSymbol value={99} symbols={basicSymbols} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("State: 99"));
  });

  it("matches string values", () => {
    const symbols: SymbolDefinition[] = [
      { value: "ON", label: "Active", fill: "#24a148" },
    ];
    render(<PVSymbol value="ON" symbols={symbols} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Active");
  });
});

describe("PVSymbol rendering modes", () => {
  it("renders an img when src is provided", () => {
    const symbols: SymbolDefinition[] = [
      { value: 0, label: "Closed", src: "/valve-closed.svg" },
    ];
    const { container } = render(<PVSymbol value={0} symbols={symbols} />);
    const img = container.querySelector("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/valve-closed.svg");
  });

  it("renders children when provided and no src", () => {
    render(
      <PVSymbol value={0} symbols={basicSymbols}>
        <span data-testid="child-svg">SVG</span>
      </PVSymbol>
    );
    expect(screen.getByTestId("child-svg")).toBeInTheDocument();
  });

  it("renders a default circle when no src or children", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} />);
    const circle = container.querySelector("[aria-hidden='true'][style*='border-radius: 50%']");
    expect(circle).toBeInTheDocument();
  });
});

describe("PVSymbol dimensions", () => {
  it("defaults to 48x48", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} />);
    const symbolBox = container.querySelector(".swapps-pv-symbol > div:last-child") as HTMLElement;
    expect(symbolBox.style.width).toBe("48px");
    expect(symbolBox.style.height).toBe("48px");
  });

  it("accepts custom width and height", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} width={64} height={32} />);
    const symbolBox = container.querySelector(".swapps-pv-symbol > div:last-child") as HTMLElement;
    expect(symbolBox.style.width).toBe("64px");
    expect(symbolBox.style.height).toBe("32px");
  });
});

describe("PVSymbol rotation", () => {
  it("does not rotate by default", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} />);
    const symbolBox = container.querySelector(".swapps-pv-symbol > div:last-child") as HTMLElement;
    expect(symbolBox.style.transform).toBe("");
  });

  it("applies rotation when specified", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} rotation={90} />);
    const symbolBox = container.querySelector(".swapps-pv-symbol > div:last-child") as HTMLElement;
    expect(symbolBox.style.transform).toBe("rotate(90deg)");
  });
});

describe("PVSymbol alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="none" />);
    expect(container.querySelector("svg.swapps-pv-symbol__alarm")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="none" />);
    const svg = container.querySelector("svg.swapps-pv-symbol__alarm")!;
    expect((svg as HTMLElement).style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="major" />);
    const svg = container.querySelector("svg.swapps-pv-symbol__alarm")!;
    expect((svg as HTMLElement).style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="major" />);
    expect(container.querySelector("svg.swapps-pv-symbol__alarm")).toHaveAttribute("aria-hidden", "true");
  });

  it("does not use a colored border for alarm state", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="major" />);
    const symbolBox = container.querySelector(".swapps-pv-symbol > div:last-child") as HTMLElement;
    expect(symbolBox.style.border).toBe("");
  });
});

describe("PVSymbol connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} connected={false} />);
    expect(container.querySelector(".swapps-pv-symbol")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} connected={true} />);
    expect(container.querySelector(".swapps-pv-symbol")!.getAttribute("style")).toContain("opacity: 1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} alarmSeverity="disconnected" />);
    expect(container.querySelector(".swapps-pv-symbol")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} connected={false} />);
    expect(container.querySelector(".swapps-pv-symbol")).toHaveAttribute("data-connected", "false");
  });
});

describe("PVSymbol accessibility", () => {
  it("includes alarm severity in aria-label when active", () => {
    render(<PVSymbol value={1} symbols={basicSymbols} alarmSeverity="major" />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", "Open (major)");
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<PVSymbol value={1} symbols={basicSymbols} connected={false} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<PVSymbol value={1} symbols={basicSymbols} alarmSeverity="none" />);
    const label = screen.getByRole("img").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });
});

describe("PVSymbol className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} />);
    expect(container.querySelector(".swapps-pv-symbol")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<PVSymbol value={0} symbols={basicSymbols} className="my-custom" />);
    expect(container.querySelector(".swapps-pv-symbol.my-custom")).toBeInTheDocument();
  });
});
