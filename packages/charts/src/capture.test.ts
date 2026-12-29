import { describe, it, expect, vi } from "vitest";
import { captureChartPng, dataUrlToBlob } from "./capture";
import type { ECharts } from "echarts";

describe("captureChartPng", () => {
  it("calls getDataURL with default options", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    captureChartPng(mockInstance);

    expect(mockInstance.getDataURL).toHaveBeenCalledWith({
      type: "png",
      pixelRatio: 2,
      backgroundColor: "#ffffff",
    });
  });

  it("returns the data URL from getDataURL", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    const result = captureChartPng(mockInstance);
    expect(result).toBe("data:image/png;base64,abc");
  });

  it("uses custom pixelRatio when provided", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    captureChartPng(mockInstance, { pixelRatio: 4 });

    expect(mockInstance.getDataURL).toHaveBeenCalledWith(
      expect.objectContaining({ pixelRatio: 4 })
    );
  });

  it("uses custom backgroundColor when provided", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    captureChartPng(mockInstance, { backgroundColor: "#000000" });

    expect(mockInstance.getDataURL).toHaveBeenCalledWith(
      expect.objectContaining({ backgroundColor: "#000000" })
    );
  });
});

describe("dataUrlToBlob", () => {
  it("converts a PNG data URL to a Blob", () => {
    const dataUrl = "data:image/png;base64,iVBORw0KGgo=";
    const blob = dataUrlToBlob(dataUrl);
    expect(blob).toBeInstanceOf(Blob);
    expect(blob.type).toBe("image/png");
  });

  it("converts a JPEG data URL to a Blob", () => {
    const dataUrl = "data:image/jpeg;base64,/9j/4AAQ";
    const blob = dataUrlToBlob(dataUrl);
    expect(blob.type).toBe("image/jpeg");
  });

  it("produces a blob with the correct byte length", () => {
    const raw = "Hello";
    const base64 = btoa(raw);
    const dataUrl = `data:text/plain;base64,${base64}`;
    const blob = dataUrlToBlob(dataUrl);
    expect(blob.size).toBe(raw.length);
  });

  it("falls back to image/png for a well-formed data URL", () => {
    const dataUrl = "data:image/png;base64,iVBORw0KGgo=";
    const blob = dataUrlToBlob(dataUrl);
    expect(blob.type).toBe("image/png");
  });

  it("captureChartPng preserves defaults when only pixelRatio overridden", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    captureChartPng(mockInstance, { pixelRatio: 4 });

    expect(mockInstance.getDataURL).toHaveBeenCalledWith({
      type: "png",
      pixelRatio: 4,
      backgroundColor: "#ffffff",
    });
  });

  it("captureChartPng preserves defaults when only backgroundColor overridden", () => {
    const mockInstance = {
      getDataURL: vi.fn().mockReturnValue("data:image/png;base64,abc"),
    } as unknown as ECharts;

    captureChartPng(mockInstance, { backgroundColor: "#000000" });

    expect(mockInstance.getDataURL).toHaveBeenCalledWith({
      type: "png",
      pixelRatio: 2,
      backgroundColor: "#000000",
    });
  });
});
