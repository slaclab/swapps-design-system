import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ImageViewer } from "./ImageViewer";

const mockPutImageData = vi.fn();
const mockCreateImageData = vi.fn(() => ({
  data: new Uint8ClampedArray(64 * 4),
}));

beforeEach(() => {
  HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
    createImageData: mockCreateImageData,
    putImageData: mockPutImageData,
  })) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  mockPutImageData.mockClear();
  mockCreateImageData.mockClear();
});

const testData = new Float32Array(64).fill(0.5);

describe("ImageViewer", () => {
  it("renders a canvas element", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("sets canvas width and height", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} />);
    const canvas = container.querySelector("canvas")!;
    expect(canvas).toHaveAttribute("width", "8");
    expect(canvas).toHaveAttribute("height", "8");
  });

  it("has role='img' on the canvas", () => {
    render(<ImageViewer data={testData} width={8} height={8} />);
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("includes dimensions in aria-label", () => {
    render(<ImageViewer data={testData} width={8} height={8} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("8×8"));
  });
});

describe("ImageViewer rendering", () => {
  it("calls putImageData on mount", () => {
    render(<ImageViewer data={testData} width={8} height={8} />);
    expect(mockPutImageData).toHaveBeenCalled();
  });

  it("creates image data with correct dimensions", () => {
    render(<ImageViewer data={testData} width={8} height={8} />);
    expect(mockCreateImageData).toHaveBeenCalledWith(8, 8);
  });
});

describe("ImageViewer color maps", () => {
  it("accepts named color maps without error", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} colorMap="grey" />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("accepts custom color map arrays", () => {
    const custom = Array.from({ length: 256 }, (_, i) => [i, i, i]);
    const { container } = render(<ImageViewer data={testData} width={8} height={8} colorMap={custom} />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("defaults to viridis", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });
});

describe("ImageViewer color bar", () => {
  it("does not show color bar by default", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} />);
    const colorBars = container.querySelectorAll("[aria-hidden='true'][style*='linear-gradient']");
    expect(colorBars.length).toBe(0);
  });

  it("shows color bar when enabled", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} showColorBar />);
    const colorBars = container.querySelectorAll("[aria-hidden='true'][style*='linear-gradient']");
    expect(colorBars.length).toBe(1);
  });
});

describe("ImageViewer alarm indicator", () => {
  it("always renders the alarm indicator SVG", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="none" />);
    expect(container.querySelector("svg.swapps-image-viewer__alarm")).toBeInTheDocument();
  });

  it("hides the indicator visually when severity is none", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="none" />);
    const svg = container.querySelector("svg.swapps-image-viewer__alarm") as HTMLElement;
    expect(svg.style.opacity).toBe("0");
    expect(svg).toHaveAttribute("data-active", "false");
  });

  it("shows the indicator when severity is active", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="major" />);
    const svg = container.querySelector("svg.swapps-image-viewer__alarm") as HTMLElement;
    expect(svg.style.opacity).toBe("1");
    expect(svg).toHaveAttribute("data-active", "true");
  });

  it("hides alarm indicator from screen readers", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="major" />);
    expect(container.querySelector("svg.swapps-image-viewer__alarm")).toHaveAttribute("aria-hidden", "true");
  });

  it("does not use a colored border", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="major" />);
    const root = container.querySelector(".swapps-image-viewer") as HTMLElement;
    expect(root.style.border).toBe("");
  });
});

describe("ImageViewer connected state", () => {
  it("reduces opacity when disconnected", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} connected={false} />);
    expect(container.querySelector(".swapps-image-viewer")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("has full opacity when connected", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} connected={true} />);
    expect(container.querySelector(".swapps-image-viewer")!.getAttribute("style")).not.toContain("opacity: 0.4");
  });

  it("treats alarmSeverity='disconnected' as disconnected", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="disconnected" />);
    expect(container.querySelector(".swapps-image-viewer")!.getAttribute("style")).toContain("opacity: 0.4");
  });

  it("sets data-connected attribute", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} connected={false} />);
    expect(container.querySelector(".swapps-image-viewer")).toHaveAttribute("data-connected", "false");
  });
});

describe("ImageViewer accessibility", () => {
  it("includes disconnected in aria-label when disconnected", () => {
    render(<ImageViewer data={testData} width={8} height={8} connected={false} />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("(disconnected)"));
  });

  it("includes alarm severity in aria-label when active", () => {
    render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="major" />);
    expect(screen.getByRole("img")).toHaveAttribute("aria-label", expect.stringContaining("(major)"));
  });

  it("omits alarm status from aria-label when severity is none", () => {
    render(<ImageViewer data={testData} width={8} height={8} alarmSeverity="none" />);
    const label = screen.getByRole("img").getAttribute("aria-label") ?? "";
    expect(label).not.toContain("(");
  });
});

describe("ImageViewer className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} />);
    expect(container.querySelector(".swapps-image-viewer")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<ImageViewer data={testData} width={8} height={8} className="my-custom" />);
    expect(container.querySelector(".swapps-image-viewer.my-custom")).toBeInTheDocument();
  });
});
