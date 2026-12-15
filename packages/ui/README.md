# @swapps/ui

Reusable React components for accelerator and scientific application interfaces, built on [IBM Carbon Design System](https://carbondesignsystem.com/).

Part of the [SWAPPS Design System](https://slaclab.github.io/swapps-design-system/) developed at SLAC National Accelerator Laboratory.

## Installation

```bash
npm install @swapps/ui
```

Peer dependencies:

```bash
npm install react react-dom @carbon/react @carbon/icons-react
```

Load Carbon styles in your app entry:

```tsx
import '@carbon/react/es/styles.css';
import '@swapps/ui/styles';
```

## Components

### AppHeader

A configurable application header with organization branding, navigation with overflow handling, and utility icons.

```tsx
import { AppHeader } from '@swapps/ui';

<AppHeader
  orgName="SLAC"
  appTitle="Beam Monitor"
  navigation={[
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Devices', href: '/devices' },
  ]}
  utilities={{ themeToggle: true }}
/>
```

### AppShell

A full-page layout combining AppHeader with optional side and bottom panels.

```tsx
import { AppShell } from '@swapps/ui';

<AppShell
  orgName="SLAC"
  appTitle="Screen Builder"
  navigation={[{ label: 'Home', href: '/' }]}
  leftPanel={<DeviceTree />}
  rightPanel={<Inspector />}
  bottomPanel={<Console />}
>
  <MainContent />
</AppShell>
```

### SWAPPSThemeProvider

Wraps your app with Carbon theming and SWAPPS branding. AppHeader and AppShell automatically inherit the configured organization name, logo, and appearance.

```tsx
import { SWAPPSThemeProvider, AppHeader } from '@swapps/ui';

<SWAPPSThemeProvider
  config={{
    appearance: 'dark',
    branding: { organizationName: 'SLAC', logoUrl: '/logo.svg' },
  }}
>
  <AppHeader appTitle="My App" />
</SWAPPSThemeProvider>
```

## Documentation

Full documentation, interactive examples, and design guidance:

**[slaclab.github.io/swapps-design-system](https://slaclab.github.io/swapps-design-system/)**

## License

BSD-3-Clause — see [LICENSE](https://github.com/slaclab/swapps-design-system/blob/main/LICENSE).
