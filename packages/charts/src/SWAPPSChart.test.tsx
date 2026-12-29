import React from "react";
import { render, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { SWAPPSChart } from "./SWAPPSChart";
import type { EChartsOption } from "echarts";
import * as echarts from "echarts";

let capturedProps: Record<string, unknown> = {};
let mockInstance: Record<string, unknown> = {};

vi.mock("echarts-for-react/lib/core", () => {
  const MockChart = React.forwardRef(function MockChart(
    props: Record<string, unknown>,
    ref: React.Ref<unknown>
  ) {
    capturedProps = props;

    React.useImperativeHandle(ref, () => ({
      getEchartsInstance: () => mockInstance,
    }));

    React.useEffect(() => {
      if (typeof props.onChartReady === "function") {
        (props.onChartReady as (inst: unknown) => void)(mockInstance);
      }
    }, [props.onChartReady]);

    return React.createElement("div", {
      "data-testid": "echarts-core",
      "data-option": JSON.stringify(props.option),
      "data-not-merge": String(props.notMerge),
      "data-lazy-update": String(props.lazyUpdate),
      style: props.style as React.CSSProperties,
    });
  });
  return { default: MockChart };
});

vi.mock("echarts", () => ({
  connect: vi.fn(),
}));

const baseOption: EChartsOption = {
  xAxis: { type: "value" },
  yAxis: { type: "value" },
  series: [],
};

beforeEach(() => {
  capturedProps = {};
  mockInstance = {
    group: "",
    dispose: vi.fn(),
    getDataURL: vi.fn(),
  };
  vi.clearAllMocks();
});

describe("SWAPPSChart rendering", () => {
  it("renders without crashing", () => {
    const { container } = render(<SWAPPSChart option={baseOption} />);
    expect(container.querySelector(".swapps-chart")).toBeInTheDocument();
  });

  it("applies the base CSS class", () => {
    const { container } = render(<SWAPPSChart option={baseOption} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.classList.contains("swapps-chart")).toBe(true);
  });

  it("appends custom className without trailing space", () => {
    const { container } = render(
      <SWAPPSChart option={baseOption} className="my-chart" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toBe("swapps-chart my-chart");
  });

  it("does not produce trailing space without className", () => {
    const { container } = render(<SWAPPSChart option={baseOption} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toBe("swapps-chart");
  });

  it("sets role='img' when ariaLabel is provided", () => {
    const { container } = render(
      <SWAPPSChart option={baseOption} ariaLabel="Temperature chart" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.getAttribute("role")).toBe("img");
  });

  it("does not set role when ariaLabel is absent", () => {
    const { container } = render(<SWAPPSChart option={baseOption} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.getAttribute("role")).toBeNull();
  });

  it("sets aria-label when provided", () => {
    const { container } = render(
      <SWAPPSChart option={baseOption} ariaLabel="My chart" />
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.getAttribute("aria-label")).toBe("My chart");
  });

  it("forwards ref to the outer div", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<SWAPPSChart ref={ref} option={baseOption} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current?.classList.contains("swapps-chart")).toBe(true);
  });
});

describe("SWAPPSChart option passthrough", () => {
  it("passes option to the inner chart", () => {
    const { getByTestId } = render(<SWAPPSChart option={baseOption} />);
    const chart = getByTestId("echarts-core");
    expect(chart.getAttribute("data-option")).toBe(JSON.stringify(baseOption));
  });

  it("passes notMerge=true", () => {
    render(<SWAPPSChart option={baseOption} notMerge={true} />);
    expect(capturedProps.notMerge).toBe(true);
  });

  it("defaults notMerge to false", () => {
    render(<SWAPPSChart option={baseOption} />);
    expect(capturedProps.notMerge).toBe(false);
  });

  it("passes lazyUpdate=true", () => {
    render(<SWAPPSChart option={baseOption} lazyUpdate={true} />);
    expect(capturedProps.lazyUpdate).toBe(true);
  });

  it("defaults lazyUpdate to false", () => {
    render(<SWAPPSChart option={baseOption} />);
    expect(capturedProps.lazyUpdate).toBe(false);
  });

  it("passes replaceMerge string through", () => {
    render(<SWAPPSChart option={baseOption} replaceMerge="series" />);
    expect(capturedProps.replaceMerge).toBe("series");
  });

  it("passes replaceMerge array through", () => {
    render(
      <SWAPPSChart option={baseOption} replaceMerge={["series", "xAxis"]} />
    );
    expect(capturedProps.replaceMerge).toEqual(["series", "xAxis"]);
  });

  it("replaceMerge is undefined when not provided", () => {
    render(<SWAPPSChart option={baseOption} />);
    expect(capturedProps.replaceMerge).toBeUndefined();
  });
});

describe("SWAPPSChart style", () => {
  it("applies default 100% width/height style", () => {
    const { getByTestId } = render(<SWAPPSChart option={baseOption} />);
    const chart = getByTestId("echarts-core");
    expect(chart.style.width).toBe("100%");
    expect(chart.style.height).toBe("100%");
  });

  it("merges custom style with defaults", () => {
    const { getByTestId } = render(
      <SWAPPSChart
        option={baseOption}
        style={{ width: "500px", height: "300px" }}
      />
    );
    const chart = getByTestId("echarts-core");
    expect(chart.style.width).toBe("500px");
    expect(chart.style.height).toBe("300px");
  });
});

describe("SWAPPSChart init options", () => {
  it("defaults renderer to canvas", () => {
    render(<SWAPPSChart option={baseOption} />);
    const opts = capturedProps.opts as Record<string, unknown>;
    expect(opts.renderer).toBe("canvas");
  });

  it("passes svg renderer when specified", () => {
    render(<SWAPPSChart option={baseOption} opts={{ renderer: "svg" }} />);
    const opts = capturedProps.opts as Record<string, unknown>;
    expect(opts.renderer).toBe("svg");
  });

  it("passes devicePixelRatio when specified", () => {
    render(
      <SWAPPSChart option={baseOption} opts={{ devicePixelRatio: 3 }} />
    );
    const opts = capturedProps.opts as Record<string, unknown>;
    expect(opts.devicePixelRatio).toBe(3);
  });

  it("passes locale when specified", () => {
    render(<SWAPPSChart option={baseOption} opts={{ locale: "ZH" }} />);
    const opts = capturedProps.opts as Record<string, unknown>;
    expect(opts.locale).toBe("ZH");
  });

  it("devicePixelRatio and locale are undefined when not specified", () => {
    render(<SWAPPSChart option={baseOption} />);
    const opts = capturedProps.opts as Record<string, unknown>;
    expect(opts.devicePixelRatio).toBeUndefined();
    expect(opts.locale).toBeUndefined();
  });
});

describe("SWAPPSChart group and echarts.connect", () => {
  it("sets instance.group and calls echarts.connect when group is provided", () => {
    render(<SWAPPSChart option={baseOption} group="linked-charts" />);
    expect(mockInstance.group).toBe("linked-charts");
    expect(echarts.connect).toHaveBeenCalledWith("linked-charts");
  });

  it("does not call echarts.connect when group is not provided", () => {
    render(<SWAPPSChart option={baseOption} />);
    expect(echarts.connect).not.toHaveBeenCalled();
  });
});

describe("SWAPPSChart onReady callback", () => {
  it("fires onReady with the chart instance", () => {
    const onReady = vi.fn();
    render(<SWAPPSChart option={baseOption} onReady={onReady} />);
    expect(onReady).toHaveBeenCalledTimes(1);
    expect(onReady).toHaveBeenCalledWith(mockInstance);
  });

  it("does not throw when onReady is not provided", () => {
    expect(() => {
      render(<SWAPPSChart option={baseOption} />);
    }).not.toThrow();
  });
});

describe("SWAPPSChart onEvents", () => {
  it("passes stable event wrappers to the inner chart", () => {
    const onClick = vi.fn();
    render(
      <SWAPPSChart option={baseOption} onEvents={{ click: onClick }} />
    );
    const events = capturedProps.onEvents as Record<
      string,
      (...args: unknown[]) => void
    >;
    expect(events).toBeDefined();
    expect(typeof events.click).toBe("function");
  });

  it("event wrapper invokes the original handler with params and instance", () => {
    const onClick = vi.fn();
    render(
      <SWAPPSChart option={baseOption} onEvents={{ click: onClick }} />
    );
    const events = capturedProps.onEvents as Record<
      string,
      (...args: unknown[]) => void
    >;
    act(() => {
      events.click({ seriesIndex: 0 });
    });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith({ seriesIndex: 0 }, mockInstance);
  });

  it("onEvents is undefined when not provided", () => {
    render(<SWAPPSChart option={baseOption} />);
    expect(capturedProps.onEvents).toBeUndefined();
  });
});
