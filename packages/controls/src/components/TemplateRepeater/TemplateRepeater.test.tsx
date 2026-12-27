import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { TemplateRepeater } from "./TemplateRepeater";

const items = [
  { id: "a", name: "Alpha" },
  { id: "b", name: "Beta" },
  { id: "c", name: "Gamma" },
];

describe("TemplateRepeater", () => {
  it("renders a list container", () => {
    render(<TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />);
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("renders one listitem per data entry", () => {
    render(<TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />);
    expect(screen.getAllByRole("listitem").length).toBe(3);
  });

  it("renders each item's content", () => {
    render(<TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />);
    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByText("Beta")).toBeInTheDocument();
    expect(screen.getByText("Gamma")).toBeInTheDocument();
  });

  it("passes index to renderItem", () => {
    render(
      <TemplateRepeater
        data={items}
        renderItem={(item, i) => <span>{`${i}: ${item.name}`}</span>}
      />
    );
    expect(screen.getByText("0: Alpha")).toBeInTheDocument();
    expect(screen.getByText("2: Gamma")).toBeInTheDocument();
  });
});

describe("TemplateRepeater layouts", () => {
  it("renders as column flex (list) by default", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />
    );
    const root = container.querySelector(".swapps-template-repeater") as HTMLElement;
    expect(root.style.flexDirection).toBe("column");
  });

  it("renders as grid when layout='grid'", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} layout="grid" columns={2} />
    );
    const root = container.querySelector(".swapps-template-repeater") as HTMLElement;
    expect(root.style.display).toBe("grid");
    expect(root.style.gridTemplateColumns).toBe("repeat(2, 1fr)");
  });

  it("renders as horizontal flex when layout='horizontal'", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} layout="horizontal" />
    );
    const root = container.querySelector(".swapps-template-repeater") as HTMLElement;
    expect(root.style.display).toBe("flex");
    expect(root.style.flexWrap).toBe("wrap");
  });

  it("applies custom gap", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} gap="2rem" />
    );
    const root = container.querySelector(".swapps-template-repeater") as HTMLElement;
    expect(root.style.gap).toBe("2rem");
  });

  it("defaults gap to 1rem", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />
    );
    const root = container.querySelector(".swapps-template-repeater") as HTMLElement;
    expect(root.style.gap).toBe("1rem");
  });
});

describe("TemplateRepeater empty state", () => {
  it("renders emptyMessage when data is empty", () => {
    render(
      <TemplateRepeater data={[]} renderItem={() => null} emptyMessage="No devices." />
    );
    expect(screen.getByText("No devices.")).toBeInTheDocument();
  });

  it("renders nothing when data is empty and no emptyMessage", () => {
    const { container } = render(
      <TemplateRepeater data={[]} renderItem={() => null} />
    );
    const listitems = container.querySelectorAll("[role='listitem']");
    expect(listitems.length).toBe(0);
  });

  it("renders ReactNode emptyMessage", () => {
    render(
      <TemplateRepeater data={[]} renderItem={() => null} emptyMessage={<strong>Empty!</strong>} />
    );
    expect(screen.getByText("Empty!")).toBeInTheDocument();
  });
});

describe("TemplateRepeater loading state", () => {
  it("shows skeleton placeholders when loading", () => {
    const { container } = render(
      <TemplateRepeater data={[]} renderItem={() => null} loading columns={4} />
    );
    const skeletons = container.querySelectorAll("[role='listitem']");
    expect(skeletons.length).toBe(4);
  });

  it("sets aria-busy when loading", () => {
    render(
      <TemplateRepeater data={[]} renderItem={() => null} loading />
    );
    expect(screen.getByRole("list")).toHaveAttribute("aria-busy", "true");
  });

  it("sets aria-label to 'Loading items' when loading", () => {
    render(
      <TemplateRepeater data={[]} renderItem={() => null} loading />
    );
    expect(screen.getByRole("list")).toHaveAttribute("aria-label", "Loading items");
  });

  it("does not render data items when loading", () => {
    render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} loading />
    );
    expect(screen.queryByText("Alpha")).not.toBeInTheDocument();
  });
});

describe("TemplateRepeater keys", () => {
  it("uses item.id as key when available", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />
    );
    expect(container.querySelectorAll("[role='listitem']").length).toBe(3);
  });

  it("uses custom keyExtractor", () => {
    const { container } = render(
      <TemplateRepeater
        data={items}
        renderItem={(item) => <span>{item.name}</span>}
        keyExtractor={(item) => `custom-${item.id}`}
      />
    );
    expect(container.querySelectorAll("[role='listitem']").length).toBe(3);
  });

  it("falls back to index for items without id", () => {
    const noIdItems = [{ name: "X" }, { name: "Y" }];
    const { container } = render(
      <TemplateRepeater data={noIdItems} renderItem={(item) => <span>{item.name}</span>} />
    );
    expect(container.querySelectorAll("[role='listitem']").length).toBe(2);
  });
});

describe("TemplateRepeater className", () => {
  it("applies the base CSS class", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} />
    );
    expect(container.querySelector(".swapps-template-repeater")).toBeInTheDocument();
  });

  it("appends custom className", () => {
    const { container } = render(
      <TemplateRepeater data={items} renderItem={(item) => <span>{item.name}</span>} className="my-custom" />
    );
    expect(container.querySelector(".swapps-template-repeater.my-custom")).toBeInTheDocument();
  });
});
