# Small Currents Design

[link](https://jforaker.github.io/small-currents-design/style-guide/)

The design system for Small Currents' four instruments: SC-01 Break, SC-02 Trace, SC-03 Scratch and SC-04 Gauge. Quiet, instrument-like software that looks like a well-made field notebook.

## What's here

| Path                             | What                                                                                                                           |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `tokens/tokens.json`             | **The source of truth.** Every color (Paper and Night), the type styles, spacing and radius.                                   |
| `docs/design-system.md`          | The rules: color, verdicts, state grounds, type, marks, app icons, layout and voice.                                           |
| `components/`                    | Seven component specs (`README.md`) with HTML previews: Reading, Navigation, Chart, Verdict, Ring button, Pills, Settings row. |
| `exports/react-native/tokens.ts` | Generated for the apps. **Don't edit it by hand.**                                                                             |
| `exports/css/tokens.css`         | Generated CSS custom properties for web projects. **Don't edit it by hand.**                                                   |
| `scripts/generate-tokens.py`     | Regenerates the export from `tokens.json`.                                                                                     |
| `icons/break/`                   | Break's Peel icon: the iOS 1024 icon, Icon Composer layers and Android mipmaps.                                                |
| `icons/trace/`                   | Trace's Signal icon (reference PNG).                                                                                           |
| `icons/scratch/`                 | Scratch's Stroke icon.                                                                                                         |
| `icons/gauge/`                   | Gauge's Ticks icon: SVG and 1024 masters, the macOS iconset, and the menu-bar template glyph.                                  |
| `style-guide/index.html`         | The editorial style guide as one self-contained page; the starting point for the studio homepage.                              |

## Use the tokens in another project

Use the platform export below for theme-aware colors. The examples use Scratch's cyanotype accent for status text. Use your instrument's accent for text, thin lines, and dots, and its selection token for selected surfaces. See the [design system rules](docs/design-system.md) and [token source](tokens/tokens.json).

### Install for CSS, React, or React Native

Merge this into your app's `package.json`, run your package manager's install command, and commit the lockfile. This example pins `v1.8.2` from the [GitHub tags](https://github.com/jforaker/small-currents-design/tags).

```json
{
  "dependencies": {
    "small-currents-design": "github:jforaker/small-currents-design#v1.8.2"
  }
}
```

### CSS

Add the import at the top of your global stylesheet using a build tool that resolves package imports.

```css
@import "small-currents-design/auto.css";

body {
  background-color: var(--ground);
  color: var(--ink);
}

.reading-status {
  background-color: var(--raised);
  border-bottom: 1px solid var(--rule);
}

.reading-status__state {
  color: var(--scratch-accent);
}
```

```html
<section class="reading-status">
  <h2>Reading</h2>
  <p class="reading-status__state">Ready</p>
</section>
```

`auto.css` follows the system color scheme. Use `small-currents-design/css` for a Paper default. Both support `data-theme="paper"` and `data-theme="night"` on `<html>` or a themed subtree, with `light` and `dark` as aliases. For a site without a build step, serve [both generated CSS files](exports/css/) next to your stylesheet and use `@import "./auto-theme.css";` or `@import "./tokens.css";`.

### React (web)

Import the CSS once in your app entry point (or root layout). React components can use the same CSS custom properties in stylesheets or inline styles. The package root is the React Native API.

```js
import 'small-currents-design/auto.css';
```

```jsx
import React from 'react';

export function ReadingStatus() {
  return (
    <section style={{ backgroundColor: 'var(--raised)', color: 'var(--ink)' }}>
      <h2>Reading</h2>
      <p style={{ color: 'var(--scratch-accent)' }}>Ready</p>
    </section>
  );
}
```

### Paper / Night switch in React

Install a revision of this package that includes the theme switch exports. Copy the bootstrap script into your app's public directory so it is served as a static file. For example, from a Vite app's root:

```sh
mkdir -p public
cp node_modules/small-currents-design/exports/web/theme-init.js public/small-currents-theme-init.js
```

Add this classic script to the document's `<head>` before styles and the React entry point. Use the public URL for your deployment and leave off `async`, `defer`, and `type="module"` so it restores the choice before the first paint.

```html
<script src="/small-currents-theme-init.js"></script>
```

Import the component and its styles in your React app:

```jsx
import 'small-currents-design/auto.css';
import 'small-currents-design/theme-switch.css';
import { ThemeSwitch } from 'small-currents-design/theme-switch/react';

export function App() {
  return <header><ThemeSwitch /></header>;
}
```

Use `var(--ground)` and `var(--ink)` for your app's background and text. The page and icon follow the system color scheme until the first click. The switch then sets `data-theme` on `<html>` and saves the Paper or Night choice in local storage. If your React framework hydrates `<html>` itself, put `suppressHydrationWarning` on that element so React accepts the theme attribute set by the head script.

For other web consumers, use the same head script and styles, then call `mountThemeSwitch(container)` from `small-currents-design/theme-switch`. It appends the button to an existing DOM element and returns a cleanup function.

### React Native

Use `useTokens(instrument, override?)` in a component. The hook follows the system by default. Pass `'paper'` or `'night'` as the second argument when the app has an explicit theme preference. This example uses `Barlow-Regular`, which the app registers as a font. See [Fonts](#fonts).

```tsx
import { Text, View } from 'react-native';
import { space, type, useTokens } from 'small-currents-design';

export function ReadingStatus() {
  const tokens = useTokens('scratch');

  return (
    <View style={{ backgroundColor: tokens.raised, padding: space[4] }}>
      <Text accessibilityRole="header" style={[type.heading, { color: tokens.ink }]}>
        Reading
      </Text>
      <Text style={[type.body, { color: tokens.accent }]}>Ready</Text>
    </View>
  );
}
```

Use `tokensFor('scratch', 'paper')` when you need an explicit theme outside a React component.

### Swift Package Manager

In SwiftPM, add this entry to the `dependencies` array in `Package.swift`.

```swift
.package(url: "https://github.com/jforaker/small-currents-design.git", exact: "1.8.2")
```

Add the library to your app target's `dependencies` array.

```swift
.product(name: "SmallCurrentsDesign", package: "small-currents-design")
```

In Xcode, add the same URL under **File → Add Package Dependencies**, select the exact version `1.8.2`, and add `SmallCurrentsDesign` to your target. See [Apple's Xcode instructions](https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app/).

Commit your app's `Package.resolved`. The package supports iOS 15+ and macOS 14+.

Use `.color` for SwiftUI or `.platform` for `UIColor` and `NSColor`. Colors follow the effective appearance. Register `Barlow-Regular` in the app to use `ScratchType.heading.font`.

```swift
import SwiftUI
import SmallCurrentsDesign

struct ReadingStatus: View {
    var body: some View {
        VStack(alignment: .leading, spacing: ScratchSpace.s2) {
            Text("Reading")
                .font(ScratchType.heading.font)
                .foregroundStyle(ScratchTokens.ink.color)
                .accessibilityAddTraits(.isHeader)

            Text("Ready")
                .foregroundStyle(ScratchTokens.scratchAccent.color)
        }
        .padding(ScratchSpace.s4)
        .background(ScratchTokens.raised.color)
    }
}
```

### Example prompt for a coding agent

> Use `small-currents-design` tokens in this project. Follow the README example for the project's platform. Keep the project's existing theme preference, and use semantic tokens for backgrounds, text, and borders. Use the accent and selection tokens for this instrument. Check the design system rules before styling components.

## Changing a value

1. Edit `tokens/tokens.json`.
2. Run `python3 scripts/generate-tokens.py`.
   This writes the React Native, CSS and Swift exports. Never edit the generated files by hand.
3. Update `docs/design-system.md` if a rule changed.
4. Bump `version` in `package.json`, merge, and tag the release to match (`v1.6.0`).
5. In each app, bump the `small-currents-design` dependency to the new tag. When migrating from `@scratch-studios/design`, also update imports and any native file references into `node_modules`.

## CSS colors

Import `small-currents-design/css` (or `small-currents-design/tokens.css`) to use every color as a semantic custom property: `--ground`, `--raised`, `--track`, `--ink`, `--ink-soft`, `--label`, `--rule`, `--rule-strong`, `--sand`, `--nominal`, `--nominal-selection`, `--nominal-chart-fill`, `--phosphor`, `--phosphor-selection`, `--phosphor-chart-fill`, `--scratch-accent`, `--scratch-selection`, `--scratch-chart-fill`, `--gauge-accent`, `--gauge-selection`, `--gauge-chart-fill`, `--window`, `--ochre`, `--clay`, `--survey`, and `--survey-wash`.

The guide's color names are available too. Fixed colors use `--paper`, `--night`, `--card`, `--graphite`, `--chalk`, `--stone`, `--ash`, `--track-paper`, `--track-night`, `--ink-soft-paper`, `--ink-soft-night`, `--sand-paper`, and `--sand-night`. The theme-aware pigment aliases are `--kelp`, `--phosphor`, `--cyanotype`, `--slate`, `--ochre`, `--clay`, and `--survey`.

## Fonts

The fonts are bundled in each app, not here. All three are under the SIL Open Font License, from the google/fonts repo:

- Barlow (Light, Regular, Medium)
- IBM Plex Mono (Light, Regular, Medium)
- Cutive Mono (Regular; wordmarks only)

## Publishing the style guide

`style-guide/index.html` runs as is on any static host (GitHub Pages, Netlify, Cloudflare Pages). Its fonts and images are embedded in the page.

## Mirrors

The same system lives as two claude.ai artifacts:
**Small Currents Design System** and **Small Currents Style Guide**. When values change, update this repo and the artifact together so they don't drift.
