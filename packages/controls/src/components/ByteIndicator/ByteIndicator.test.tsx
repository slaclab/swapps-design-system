import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ByteIndicator } from "./ByteIndicator";

describe("ByteIndicator", () => {
  it("renders the correct number of bit cells", () => {
    const { container } = render(<ByteIndicator value={0} numBits={8} />);
    expect(container.querySelectorAll("[role='img']").length).toBe(8);
  });

  it("defaults to 8 bits", () => {
    const { container } = render(<ByteIndicator />);
    expect(container.querySelectorAll("[role='img']").length).toBe(8);
  });

  it("renders 16 bits when specified", () => {
    const { container } = render(<ByteIndicator numBits={16} />);
    expect(container.querySelectorAll("[role='img']").length).toBe(16);
  });

  it("renders 1 bit when specified", () => {
    const { container } = render(<ByteIndicator numBits={1} />);
    expect(container.querySelectorAll("[role='img']").length).toBe(1);
  });
});

describe("ByteIndicator bit values", () => {
  it("shows correct on/off state for value 0b1010", () => {
    render(<ByteIndicator value={0b1010} numBits={4} bitOrder="lsb" />);
    const bits = screen.getAllByRole("img");
    expect(bits[0]).toHaveAttribute("aria-label", expect.stringContaining("off"));
    expect(bits[1]).toHaveAttribute("aria-label", expect.stringContaining("on"));
    expect(bits[2]).toHaveAttribute("aria-label", expect.stringContaining("off"));
    expect(bits[3]).toHaveAttribute("aria-label", expect.stringContaining("on"));
  });

  it("shows all bits off for value 0", () => {
    render(<ByteIndicator value={0} numBits={4} />);
    const bits = screen.getAllByRole("img");
    bits.forEach((bit) => {
      expect(bit).toHaveAttribute("aria-label", expect.stringContaining("off"));
    });
  });

  it("shows all bits on for value 0xFF with 8 bits", () => {
    render(<ByteIndicator value={0xff} numBits={8} />);
    const bits = screen.getAllByRole("img");
    bits.forEach((bit) => {
      expect(bit).toHaveAttribute("aria-label", expect.stringContaining("on"));
    });
  });

  it("defaults value to 0", () => {
    render(<ByteIndicator numBits={4} />);
    const bits = screen.getAllByRole("img");
    bits.forEach((bit) => {
      expect(bit).toHaveAttribute("aria-label", expect.stringContaining("off"));
    });
  });
});

describe("ByteIndicator bit order", () => {
  it("renders MSB-first by default", () => {
    render(<ByteIndicator value={0b1000} numBits={4} />);
    const bits = screen.getAllByRole("img");
    expect(bits[0]).toHaveAttribute("aria-label", expect.stringContaining("Bit 3: on"));
    expect(bits[3]).toHaveAttribute("aria-label", expect.stringContaining("Bit 0: off"));
  });

  it("renders LSB-first when bitOrder is lsb", () => {
    render(<ByteIndicator value={0b1000} numBits={4} bitOrder="lsb" />);
    const bits = screen.getAllByRole("img");
    expect(bits[0]).toHaveAttribute("aria-label", expect.stringContaining("Bit 0: off"));
    expect(bits[3]).toHaveAttribute("aria-label", expect.stringContaining("Bit 3: on"));
  });
});

describe("ByteIndicator labels", () => {
  it("includes labels in aria-label when provided", () => {
    render(
      <ByteIndicator
        value={0b01}
        numBits={2}
        labels={["Beam On", "RF Ready"]}
        bitOrder="lsb"
      />
    );
    const bits = screen.getAllByRole("img");
    expect(bits[0]).toHaveAttribute("aria-label", "Bit 0: on – Beam On");
    expect(bits[1]).toHaveAttribute("aria-label", "Bit 1: off – RF Ready");
  });

  it("omits label portion when labels array is not provided", () => {
    render(<ByteIndicator value={1} numBits={2} bitOrder="lsb" />);
    const bits = screen.getAllByRole("img");
    expect(bits[0]).toHaveAttribute("aria-label", "Bit 0: on");
  });
});

describe("ByteIndicator orientation", () => {
  it("renders horizontally by default", () => {
    const { container } = render(<ByteIndicator numBits={4} />);
    const bitContainer = container.querySelector(".swapps-byte-indicator > div:last-child") as HTMLElement;
    expect(bitContainer.style.flexDirection).toBe("row");
  });

  it("renders vertically when orientation is vertical", () => {
    const { container } = render(<ByteIndicator numBits={4} orientation="vertical" />);
    const bitContainer = container.querySelector(".swapps-byte-indicator > div:last-child") as HTMLElement;
    expect(bitContainer.style.flexDirection).toBe("column");
  });
});

describe("ByteIndicator colors", () => {
  it("uses default on/off colors", () => {
    render(<ByteIndicator value={0b01} numBits={2} bitOrder="lsb" />);
    const bits = screen.getAllByRole("img");
    expect(bits[0].style.backgroundColor).not.toBe("");
    expect(bits[1].style.backgroundColor).not.toBe("");
  });

  it("uses custom on/off colors", () => {
    render(
      <ByteIndicator
        value={0b01}
        numBits={2}
        bitOrder="lsb"
        onColor="#ff0000"
        offColor="#0000ff"
      />
    );
    const bits = screen.getAllByRole("img");
    expect(bits[0].style.backgroundColor).not.toBe("");
    expect(bits[1].style.backgroundColor).not.toBe("");
  });
});

describe("ByteIndicator alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<ByteIndicator alarmSeverity="none" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<ByteIndicator alarmSeverity="none" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<ByteIndicator alarmSeverity="major" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<ByteIndicator alarmSeverity="major" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("does not use a colored border for alarm state", () => {
    const { container } = render(<ByteIndicator alarmSeverity="major" />);
    const bitContainer = container.querySelector(".swapps-byte-indicator > div:last-child") as HTMLElement;
    expect(bitContainer.style.borderColor).not.toContain("da1e28");
  });
});

describe("ByteIndicator connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<ByteIndicator connected={false} />);
    expect(container.querySelector(".swapps-byte-indicator")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<ByteIndicator connected={true} />);
    expect(container.querySelector(".swapps-byte-indicator")!.getAttribute("style")).toContain("opacity: 1");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    const { container } = render(<ByteIndicator alarmSeverity="disconnected" />);
    expect(container.querySelector(".swapps-byte-indicator")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<ByteIndicator connected={false} />);
    expect(container.querySelector(".swapps-byte-indicator")).toHaveAttribute("data-connected", "false");
  });
});

describe("ByteIndicator accessibility", () => {
  it("has role='group'", () => {
    render(<ByteIndicator />);
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("has an aria-label with the value", () => {
    render(<ByteIndicator value={42} />);
    expect(screen.getByRole("group")).toHaveAttribute("aria-label", expect.stringContaining("42"));
  });

  it("includes alarm severity in aria-label when active", () => {
    render(<ByteIndicator value={5} alarmSeverity="major" />);
    expect(screen.getByRole("group")).toHaveAttribute("aria-label", expect.stringContaining("(major)"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<ByteIndicator value={5} alarmSeverity="none" />);
    const label = screen.getByRole("group").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });

  it("includes disconnected in aria-label when connected is false", () => {
    render(<ByteIndicator value={5} connected={false} />);
    expect(screen.getByRole("group")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("each bit cell has role='img'", () => {
    render(<ByteIndicator numBits={4} />);
    expect(screen.getAllByRole("img").length).toBe(4);
  });
});

describe("ByteIndicator className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<ByteIndicator />);
    expect(container.querySelector(".swapps-byte-indicator")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<ByteIndicator className="my-custom" />);
    expect(container.querySelector(".swapps-byte-indicator.my-custom")).toBeInTheDocument();
  });
});
