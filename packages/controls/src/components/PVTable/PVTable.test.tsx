import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { PVTable } from "./PVTable";
import type { PVTableRow } from "./PVTable";

const basicRows: PVTableRow[] = [
  { id: "bpm-1", label: "BPM 1", value: 1.234, units: "mm", alarmSeverity: "none", connected: true },
  { id: "bpm-2", label: "BPM 2", value: -0.567, units: "mm", alarmSeverity: "minor", connected: true },
  { id: "bpm-3", label: "BPM 3", value: 42, units: "mm", alarmSeverity: "major", connected: true },
];

describe("PVTable", () => {
  it("renders a table element", () => {
    render(<PVTable rows={basicRows} />);
    expect(screen.getByRole("table")).toBeInTheDocument();
  });

  it("renders the correct number of rows", () => {
    render(<PVTable rows={basicRows} />);
    const rows = screen.getAllByRole("row");
    expect(rows.length).toBe(4);
  });

  it("renders default columns (label, value, units)", () => {
    render(<PVTable rows={basicRows} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Value")).toBeInTheDocument();
    expect(screen.getByText("Units")).toBeInTheDocument();
  });

  it("renders custom columns", () => {
    render(<PVTable rows={basicRows} columns={["label", "value", "units", "severity", "status"]} />);
    expect(screen.getByText("Alarm")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("shows 'No data.' when rows is empty", () => {
    render(<PVTable rows={[]} />);
    expect(screen.getByText("No data.")).toBeInTheDocument();
  });
});

describe("PVTable value formatting", () => {
  it("formats numeric values with default precision", () => {
    render(<PVTable rows={[{ id: "1", label: "X", value: 1.23456789, units: "mm" }]} />);
    expect(screen.getByRole("table")).toHaveTextContent("1.235");
  });

  it("respects custom precision", () => {
    render(<PVTable rows={[{ id: "1", label: "X", value: 1.23456789, units: "mm" }]} precision={5} />);
    expect(screen.getByRole("table")).toHaveTextContent("1.23457");
  });

  it("respects per-row precision", () => {
    render(<PVTable rows={[{ id: "1", label: "X", value: 1.23456789, units: "mm", precision: 1 }]} />);
    expect(screen.getByRole("table")).toHaveTextContent("1.2");
  });

  it("renders integers without decimal places", () => {
    render(<PVTable rows={[{ id: "1", label: "X", value: 42, units: "mm" }]} />);
    expect(screen.getByRole("table")).toHaveTextContent("42");
  });

  it("renders '---' for null/undefined values", () => {
    render(<PVTable rows={[{ id: "1", label: "X" }]} />);
    expect(screen.getByRole("table")).toHaveTextContent("---");
  });

  it("shows '---' for disconnected rows", () => {
    render(<PVTable rows={[{ id: "1", label: "X", value: 42, connected: false }]} />);
    expect(screen.getByRole("table")).toHaveTextContent("---");
  });
});

describe("PVTable value text never changes color", () => {
  it("does not color value text for alarm severity", () => {
    const { container } = render(
      <PVTable rows={[{ id: "1", label: "X", value: 42, alarmSeverity: "major" }]} />
    );
    const valueSpan = container.querySelector("span[style*='monospace']") as HTMLElement;
    expect(valueSpan.style.color).toBe("");
  });

  it("does not color value text for minor severity", () => {
    const { container } = render(
      <PVTable rows={[{ id: "1", label: "X", value: 42, alarmSeverity: "minor" }]} />
    );
    const valueSpan = container.querySelector("span[style*='monospace']") as HTMLElement;
    expect(valueSpan.style.color).toBe("");
  });
});

describe("PVTable severity column", () => {
  it("renders alarm pip in severity column", () => {
    const { container } = render(
      <PVTable rows={basicRows} columns={["label", "severity"]} />
    );
    const pips = container.querySelectorAll("svg");
    expect(pips.length).toBe(3);
  });

  it("shows severity label text for active alarms", () => {
    render(<PVTable rows={basicRows} columns={["label", "severity"]} />);
    expect(screen.getByRole("table")).toHaveTextContent("minor");
    expect(screen.getByRole("table")).toHaveTextContent("major");
  });

  it("does not show severity text for 'none'", () => {
    render(<PVTable rows={[{ id: "1", label: "X", alarmSeverity: "none" }]} columns={["label", "severity"]} />);
    const table = screen.getByRole("table");
    expect(table).not.toHaveTextContent("none");
  });

  it("hides alarm pip when severity is none", () => {
    const { container } = render(
      <PVTable rows={[{ id: "1", label: "X", alarmSeverity: "none" }]} columns={["label", "severity"]} />
    );
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("data-active", "false");
  });
});

describe("PVTable sorting", () => {
  it("sorts by column when header is clicked", () => {
    render(<PVTable rows={basicRows} columns={["label", "value"]} />);
    fireEvent.click(screen.getByText("Name"));
    const rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("BPM 1");
  });

  it("toggles sort direction on second click", () => {
    render(<PVTable rows={basicRows} columns={["label", "value"]} />);
    const header = screen.getByText("Name");
    fireEvent.click(header);
    fireEvent.click(header);
    expect(header).toHaveTextContent("↓");
  });

  it("sets aria-sort on sorted column", () => {
    render(<PVTable rows={basicRows} columns={["label", "value"]} />);
    fireEvent.click(screen.getByText("Name"));
    expect(screen.getByText(/Name/)).toHaveAttribute("aria-sort", "ascending");
  });

  it("does not sort when sortable is false", () => {
    render(<PVTable rows={basicRows} columns={["label", "value"]} sortable={false} />);
    fireEvent.click(screen.getByText("Name"));
    expect(screen.getByText("Name")).not.toHaveAttribute("aria-sort");
  });
});

describe("PVTable filtering", () => {
  it("does not show filter input by default", () => {
    render(<PVTable rows={basicRows} />);
    expect(screen.queryByPlaceholderText("Filter by name...")).not.toBeInTheDocument();
  });

  it("shows filter input when filterable", () => {
    render(<PVTable rows={basicRows} filterable />);
    expect(screen.getByPlaceholderText("Filter by name...")).toBeInTheDocument();
  });

  it("filters rows by label", () => {
    render(<PVTable rows={basicRows} filterable columns={["label", "value"]} />);
    fireEvent.change(screen.getByPlaceholderText("Filter by name..."), { target: { value: "BPM 1" } });
    const rows = screen.getAllByRole("row");
    expect(rows.length).toBe(2);
  });

  it("shows no-match message when filter has no results", () => {
    render(<PVTable rows={basicRows} filterable />);
    fireEvent.change(screen.getByPlaceholderText("Filter by name..."), { target: { value: "ZZZZZ" } });
    expect(screen.getByText("No matching rows.")).toBeInTheDocument();
  });
});

describe("PVTable status column", () => {
  it("shows 'Connected' for connected rows", () => {
    render(<PVTable rows={[{ id: "1", label: "X", connected: true }]} columns={["label", "status"]} />);
    expect(screen.getByRole("table")).toHaveTextContent("Connected");
  });

  it("shows 'Disconnected' for disconnected rows", () => {
    render(<PVTable rows={[{ id: "1", label: "X", connected: false }]} columns={["label", "status"]} />);
    expect(screen.getByRole("table")).toHaveTextContent("Disconnected");
  });
});

describe("PVTable className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(<PVTable rows={basicRows} />);
    expect(container.querySelector(".swapps-pv-table")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(<PVTable rows={basicRows} className="my-custom" />);
    expect(container.querySelector(".swapps-pv-table.my-custom")).toBeInTheDocument();
  });
});
