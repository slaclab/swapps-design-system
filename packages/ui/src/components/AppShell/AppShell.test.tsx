import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AppShell } from "./AppShell";

describe("AppShell", () => {
  it("renders the header with appTitle", () => {
    render(<AppShell appTitle="My App">Content</AppShell>);
    expect(screen.getByText("My App")).toBeInTheDocument();
  });

  it("renders the header with orgName", () => {
    render(
      <AppShell appTitle="My App" orgName="SLAC">
        Content
      </AppShell>
    );
    expect(screen.getByText("SLAC")).toBeInTheDocument();
  });

  it("renders children in the content area", () => {
    render(<AppShell appTitle="My App">Main content here</AppShell>);
    expect(screen.getByText("Main content here")).toBeInTheDocument();
  });

  it("applies custom className to root element", () => {
    const { container } = render(
      <AppShell appTitle="My App" className="custom-class">
        Content
      </AppShell>
    );
    expect(container.querySelector(".swapps-app-shell")).toHaveClass(
      "custom-class"
    );
  });
});

describe("AppShell left panel", () => {
  it("renders the left panel when provided", () => {
    render(
      <AppShell appTitle="My App" leftPanel={<div>Filter controls</div>}>
        Content
      </AppShell>
    );
    expect(screen.getByText("Filter controls")).toBeInTheDocument();
  });

  it("does not render the left panel when omitted", () => {
    const { container } = render(
      <AppShell appTitle="My App">Content</AppShell>
    );
    expect(
      container.querySelector(".swapps-app-shell__left-panel")
    ).not.toBeInTheDocument();
  });

  it("applies default width to the left panel", () => {
    const { container } = render(
      <AppShell appTitle="My App" leftPanel={<div>Filters</div>}>
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__left-panel");
    expect(panel).toHaveStyle({ width: "256px" });
  });

  it("applies custom width to the left panel", () => {
    const { container } = render(
      <AppShell
        appTitle="My App"
        leftPanel={<div>Filters</div>}
        leftPanelWidth={320}
      >
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__left-panel");
    expect(panel).toHaveStyle({ width: "320px" });
  });
});

describe("AppShell right panel", () => {
  it("renders the right panel when provided", () => {
    render(
      <AppShell appTitle="My App" rightPanel={<div>Properties</div>}>
        Content
      </AppShell>
    );
    expect(screen.getByText("Properties")).toBeInTheDocument();
  });

  it("does not render the right panel when omitted", () => {
    const { container } = render(
      <AppShell appTitle="My App">Content</AppShell>
    );
    expect(
      container.querySelector(".swapps-app-shell__right-panel")
    ).not.toBeInTheDocument();
  });

  it("applies default width to the right panel", () => {
    const { container } = render(
      <AppShell appTitle="My App" rightPanel={<div>Properties</div>}>
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__right-panel");
    expect(panel).toHaveStyle({ width: "256px" });
  });

  it("applies custom width to the right panel", () => {
    const { container } = render(
      <AppShell
        appTitle="My App"
        rightPanel={<div>Properties</div>}
        rightPanelWidth={280}
      >
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__right-panel");
    expect(panel).toHaveStyle({ width: "280px" });
  });
});

describe("AppShell bottom panel", () => {
  it("renders the bottom panel when provided", () => {
    render(
      <AppShell appTitle="My App" bottomPanel={<div>Code preview</div>}>
        Content
      </AppShell>
    );
    expect(screen.getByText("Code preview")).toBeInTheDocument();
  });

  it("does not render the bottom panel when omitted", () => {
    const { container } = render(
      <AppShell appTitle="My App">Content</AppShell>
    );
    expect(
      container.querySelector(".swapps-app-shell__bottom-panel")
    ).not.toBeInTheDocument();
  });

  it("applies default height to the bottom panel", () => {
    const { container } = render(
      <AppShell appTitle="My App" bottomPanel={<div>Code</div>}>
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__bottom-panel");
    expect(panel).toHaveStyle({ height: "200px" });
  });

  it("applies custom height to the bottom panel", () => {
    const { container } = render(
      <AppShell
        appTitle="My App"
        bottomPanel={<div>Code</div>}
        bottomPanelHeight={150}
      >
        Content
      </AppShell>
    );
    const panel = container.querySelector(".swapps-app-shell__bottom-panel");
    expect(panel).toHaveStyle({ height: "150px" });
  });
});

describe("AppShell header props forwarding", () => {
  it("forwards navigation items to AppHeader", () => {
    render(
      <AppShell
        appTitle="My App"
        navigation={[
          { label: "Home", href: "/" },
          { label: "Data", href: "/data" },
        ]}
      >
        Content
      </AppShell>
    );
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Data")).toBeInTheDocument();
  });

  it("forwards headerProps to AppHeader", () => {
    render(
      <AppShell
        appTitle="My App"
        headerProps={{ search: <input placeholder="Search..." /> }}
      >
        Content
      </AppShell>
    );
    expect(screen.getByPlaceholderText("Search...")).toBeInTheDocument();
  });

  it("forwards linkAs and onNavigate to AppHeader", () => {
    const RouterLink = React.forwardRef<
      HTMLAnchorElement,
      React.AnchorHTMLAttributes<HTMLAnchorElement>
    >(function RouterLink(props, ref) {
      return <a ref={ref} data-router-link="" {...props} />;
    });
    const onNavigate = vi.fn();
    render(
      <AppShell
        appTitle="My App"
        navigation={[{ label: "Data", href: "/data" }]}
        headerProps={{
          linkAs: RouterLink,
          onNavigate,
          admin: { href: "/admin" },
        }}
      >
        Content
      </AppShell>
    );
    expect(screen.getByRole("link", { name: "Data" })).toHaveAttribute(
      "data-router-link"
    );
    fireEvent.click(screen.getByText("Admin"));
    expect(onNavigate).toHaveBeenCalledWith("/admin");
  });
});

describe("AppShell full layout", () => {
  it("renders all panels and content together", () => {
    const { container } = render(
      <AppShell
        orgName="SLAC"
        appTitle="Screen Builder"
        navigation={[{ label: "Home", href: "/" }]}
        leftPanel={<div>Assets</div>}
        leftPanelWidth={120}
        rightPanel={<div>Inspector</div>}
        rightPanelWidth={140}
        bottomPanel={<div>Code</div>}
        bottomPanelHeight={80}
      >
        Canvas
      </AppShell>
    );
    expect(screen.getByText("SLAC")).toBeInTheDocument();
    expect(screen.getByText("Screen Builder")).toBeInTheDocument();
    expect(screen.getByText("Assets")).toBeInTheDocument();
    expect(screen.getByText("Inspector")).toBeInTheDocument();
    expect(screen.getByText("Code")).toBeInTheDocument();
    expect(screen.getByText("Canvas")).toBeInTheDocument();
    expect(
      container.querySelector(".swapps-app-shell__left-panel")
    ).toBeInTheDocument();
    expect(
      container.querySelector(".swapps-app-shell__right-panel")
    ).toBeInTheDocument();
    expect(
      container.querySelector(".swapps-app-shell__bottom-panel")
    ).toBeInTheDocument();
  });
});

describe("AppShell accessibility", () => {
  it("renders a main landmark for the content area", () => {
    render(<AppShell appTitle="My App">Content</AppShell>);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  });

  it("labels the left panel aside", () => {
    render(
      <AppShell appTitle="My App" leftPanel={<div>Nav</div>}>
        Content
      </AppShell>
    );
    expect(
      screen.getByRole("complementary", { name: "Left panel" })
    ).toBeInTheDocument();
  });

  it("labels the right panel aside", () => {
    render(
      <AppShell appTitle="My App" rightPanel={<div>Props</div>}>
        Content
      </AppShell>
    );
    expect(
      screen.getByRole("complementary", { name: "Right panel" })
    ).toBeInTheDocument();
  });

  it("supports custom panel labels", () => {
    render(
      <AppShell
        appTitle="My App"
        leftPanel={<div>Nav</div>}
        leftPanelLabel="Device tree"
        rightPanel={<div>Props</div>}
        rightPanelLabel="Inspector"
      >
        Content
      </AppShell>
    );
    expect(
      screen.getByRole("complementary", { name: "Device tree" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("complementary", { name: "Inspector" })
    ).toBeInTheDocument();
  });
});
