# @swapps/charts

ECharts wrapper and theming utilities for scientific visualization in accelerator and laboratory interfaces.

Part of the [SWAPPS Design System](https://slaclab.github.io/swapps-design-system/) developed at SLAC National Accelerator Laboratory.

## Installation

```bash
npm install @swapps/charts
```

Peer dependencies:

```bash
npm install echarts echarts-for-react react react-dom
```

## Quick Start

```tsx
import { SWAPPSChart, useChartTheme, timeSeriesOption } from '@swapps/charts';

function LivePlot({ data }) {
  const theme = useChartTheme();
  const option = timeSeriesOption(theme, {
    series: [{ name: 'BPM X', data }],
    dataZoom: true,
  });

  return <SWAPPSChart option={option} ariaLabel="Live BPM readings" />;
}
```

## Exports

### Component

- **SWAPPSChart** — `forwardRef` wrapper around ECharts with lifecycle management, group linking, and stable event bindings

### Theme & Styling

- **useChartTheme()** — React hook returning the current light/dark `ChartTheme`
- **CHART_THEMES** — Light and dark theme token objects
- **baseChartOption()** — Builds a base ECharts option with consistent styling
- **chartAxisStyle()** — Axis label, line, tick, and grid styling

### Palette

- **CATEGORICAL_PALETTE** — 14-color light/dark palettes from Carbon data-viz tokens
- **seriesColor()** — Cycling color accessor by index and mode

### Chart-Type Factories

- **timeSeriesOption()** — Time-axis line charts with optional dataZoom
- **waveformOption()** — Array/waveform display with auto-indexed X axis
- **scatterOption()** — X-Y scatter with optional color-mapped third dimension
- **eventOption()** — Discrete event markers with categories and markLines
- **archiverOption()** — Historical data with optional error bands and dataZoom
- **formulaSeriesConfig()** — Computed/formula overlay series config

### Utilities

- **formatAxisTick()** — Smart scientific number formatting for axis labels
- **formatValue()** — Significant-digit formatting for tooltips
- **captureChartPng()** — Export chart as PNG data URL
- **dataUrlToBlob()** — Convert data URL to Blob for downloads

## Documentation

Full documentation, interactive examples, and design guidance:

**[slaclab.github.io/swapps-design-system](https://slaclab.github.io/swapps-design-system/)**

## License

BSD-3-Clause — see [LICENSE](https://github.com/slaclab/swapps-design-system/blob/main/LICENSE).
