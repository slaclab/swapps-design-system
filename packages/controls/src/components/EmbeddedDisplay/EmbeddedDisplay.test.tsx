import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { EmbeddedDisplay } from "./EmbeddedDisplay";

beforeEach(() => {
  vi.restoreAllMocks();
});

describe("EmbeddedDisplay", () => {
  it("renders the container element", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" />);
    expect(container.querySelector(".swapps-embedded-display")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" className="my-class" />);
    expect(container.querySelector(".swapps-embedded-display.my-class")).toBeInTheDocument();
  });

  it("applies custom width and height", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" width={400} height={300} />);
    const el = container.querySelector(".swapps-embedded-display") as HTMLElement;
    expect(el.style.width).toBe("400px");
    expect(el.style.height).toBe("300px");
  });

  it("defaults width to 100% and height to auto", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" />);
    const el = container.querySelector(".swapps-embedded-display") as HTMLElement;
    expect(el.style.width).toBe("100%");
    expect(el.style.height).toBe("auto");
  });
});

describe("EmbeddedDisplay loading='manual'", () => {
  it("shows 'Display not loaded.' in manual mode", () => {
    render(<EmbeddedDisplay src="/test" loading="manual" />);
    expect(screen.getByText("Display not loaded.")).toBeInTheDocument();
  });

  it("does not attempt to import in manual mode", () => {
    render(<EmbeddedDisplay src="/test" loading="manual" />);
    expect(screen.queryByText("Loading display…")).not.toBeInTheDocument();
  });
});

describe("EmbeddedDisplay loading='eager'", () => {
  it("shows loading state initially", () => {
    render(<EmbeddedDisplay src="/nonexistent-module" loading="eager" />);
    expect(screen.getByText("Loading display…")).toBeInTheDocument();
  });

  it("shows custom fallback during loading", () => {
    render(
      <EmbeddedDisplay src="/nonexistent" loading="eager" fallback={<span>Custom loading...</span>} />
    );
    expect(screen.getByText("Custom loading...")).toBeInTheDocument();
  });

  it("shows error state when import fails", async () => {
    const onError = vi.fn();
    render(<EmbeddedDisplay src="/bad-module" loading="eager" onError={onError} />);
    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });
    expect(onError).toHaveBeenCalled();
  });

  it("displays the failed src path in the error", async () => {
    render(<EmbeddedDisplay src="/bad-module" loading="eager" />);
    await waitFor(() => {
      expect(screen.getByText("/bad-module")).toBeInTheDocument();
    });
  });
});

describe("EmbeddedDisplay loading='lazy'", () => {
  it("starts in idle state", () => {
    const observe = vi.fn();
    const disconnect = vi.fn();
    vi.stubGlobal("IntersectionObserver", class {
      constructor() {}
      observe = observe;
      unobserve = vi.fn();
      disconnect = disconnect;
    });

    const { container } = render(<EmbeddedDisplay src="/test" loading="lazy" />);
    expect(container.querySelector(".swapps-embedded-display")).toBeInTheDocument();
    expect(observe).toHaveBeenCalled();

    vi.unstubAllGlobals();
  });
});

describe("EmbeddedDisplay overflow", () => {
  it("defaults to visible overflow", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" />);
    const el = container.querySelector(".swapps-embedded-display") as HTMLElement;
    expect(el.style.overflow).toBe("visible");
  });

  it("applies scroll overflow", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" overflow="scroll" />);
    const el = container.querySelector(".swapps-embedded-display") as HTMLElement;
    expect(el.style.overflow).toBe("scroll");
  });

  it("applies hidden overflow", () => {
    const { container } = render(<EmbeddedDisplay src="/test" loading="manual" overflow="hidden" />);
    const el = container.querySelector(".swapps-embedded-display") as HTMLElement;
    expect(el.style.overflow).toBe("hidden");
  });
});
