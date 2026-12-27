# @swapps/controls

Scientific control widgets for accelerator and laboratory interfaces, following [High Performance HMI](https://pas.istec.org/) design principles.

Part of the [SWAPPS Design System](https://slaclab.github.io/swapps-design-system/) developed at SLAC National Accelerator Laboratory.

## Installation

```bash
npm install @swapps/controls
```

Peer dependencies:

```bash
npm install react react-dom
```

## Components

### PVLabel

Displays a process variable value with units, precision formatting, and alarm indication. Text always renders in a consistent neutral color — alarm severity is shown via a dedicated indicator icon, not by recoloring text.

```tsx
import { PVLabel } from '@swapps/controls';

<PVLabel value={13.602} units="GeV" precision={3} />

<PVLabel
  value={2.41e-9}
  units="Torr"
  format="exponential"
  precision={2}
  alarmSeverity="minor"
/>
```

### Additional Widgets

- **ScaleIndicator** — Linear bar gauge with configurable thresholds
- **AnalogGauge** — Circular gauge with alarm zones
- **ByteIndicator** — Bit-level status display
- **MultiStateIndicator** — Discrete state visualization
- **PVTable** — Tabular PV display
- **PVSymbol** — SVG symbol with dynamic state
- **ImageViewer** — Camera/image display with ROI overlays
- **EmbeddedDisplay** — Nested display container
- **TemplateRepeater** — Dynamic widget repetition

## Documentation

Full documentation, interactive examples, and design guidance:

**[slaclab.github.io/swapps-design-system](https://slaclab.github.io/swapps-design-system/)**

## License

BSD-3-Clause — see [LICENSE](https://github.com/slaclab/swapps-design-system/blob/main/LICENSE).
