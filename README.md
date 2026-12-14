# Small Currents Design

[Style guide](https://jforaker.github.io/small-currents-design/style-guide/) · [Design rules](docs/design-system.md) · [Version tags](https://github.com/jforaker/small-currents-design/tags)

Small Currents is a design system for the web, React Native and Swift. A single [token file](tokens/tokens.json) defines the palette, type scale, spacing and radii. Each platform gets names and values it can use directly.

The [color guide](https://jforaker.github.io/small-currents-design/style-guide/#color) shows how an accent works in context. Try Kelp on the activity chart, switch to Night, then copy the reference for your platform. Break, Trace, Scratch and Gauge are examples of apps using these colors.

| Platform | What ships |
| --- | --- |
| Web | [CSS colors](exports/css/), system appearance and a [Paper / Night switch](exports/web/) for JavaScript and React |
| React Native | [TypeScript tokens](exports/react-native/tokens.ts), appearance hook and app presets |
| Swift | [SmallCurrentsDesign](Package.swift) for SwiftUI, AppKit and UIKit |

## Use the tokens in another project

Start with the shared surfaces and ink. Pick an accent family for text, lines and dots. Its selection color covers an active row and its chart fill fades below a line. The examples use Cyanotype. Some identifiers keep their original app names for compatibility.

### Install for CSS, React, or React Native

Merge this into your app's `package.json`, run your package manager's install command, and commit the lockfile. This example pins `v1.9.0` from the [GitHub tags](https://github.com/jforaker/small-currents-design/tags).

```json
{
  "dependencies": {
    "small-currents-design": "github:jforaker/small-currents-design#v1.9.0"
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

The web theme switch is available from v1.9.0. Copy the bootstrap script into your app's public directory so it is served as a static file. For example, from a Vite app's root:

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

Use the color tables directly when your app manages appearance. The guide’s React Native copy option gives the reference for the displayed theme.

```tsx
import { useColorScheme } from 'react-native';
import { colors } from 'small-currents-design';

export function useAppColors() {
  const theme = useColorScheme() === 'dark' ? 'night' : 'paper';
  const palette = colors[theme];
  return {
    ...palette,
    accent: palette.scratchAccent,
    selection: palette.scratchSelection,
    chartFill: palette.scratchChartFill,
  };
}
```

For an existing preset, `useTokens('scratch')` resolves those three roles and follows system appearance. Pass `'paper'` or `'night'` as the second argument to override it. Register [Barlow](#fonts) in your app for the heading below.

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
.package(url: "https://github.com/jforaker/small-currents-design.git", exact: "1.9.0")
```

Add the library to your app target's `dependencies` array.

```swift
.product(name: "SmallCurrentsDesign", package: "small-currents-design")
```

In Xcode, add the same URL under **File → Add Package Dependencies**, select the exact version `1.9.0`, and add `SmallCurrentsDesign` to your target. See [Apple's Xcode instructions](https://developer.apple.com/documentation/xcode/adding-package-dependencies-to-your-app/).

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

## Developing the style guide

Install Node.js 22 and Python 3. The browser tests use Google Chrome. From the repo root, run these commands.

```sh
npm ci
npm run dev
```

Open [the local guide](http://127.0.0.1:8000/style-guide/) and refresh after editing. The dev server builds JavaScript in memory. For token changes, regenerate the CSS as well.

| Command | Purpose |
| --- | --- |
| `npm run generate` | Regenerate CSS, React Native, Swift and the browser bundle from source. |
| `npm run build:guide` | Rebuild only the checked-in browser bundle. |
| `npm test` | Check token references, preset compatibility and the guide in headless Chrome. |
| `swift build` | Compile the Swift package on macOS. |

To add an accent, define three Paper / Night pairs in [tokens.json](tokens/tokens.json) and reference them in `color.palettes` under `accent`, `selection` and `chartFill`. The guide picks up the family automatically. An example icon in [color.js](style-guide/color.js) is optional.

## Releasing a change

1. Edit the token source or component. Update the [design rules](docs/design-system.md) and add a [changelog entry](CHANGELOG.md) describing the impact on consumers.
2. For a package release, run `npm version minor --no-git-tag-version` for an additive feature. Use `patch` for a fix and `major` for a breaking change. Update the install examples to match. Guide-only edits can ship separately.
3. Run `npm run generate`, `npm test` and `swift build`. Review both themes and commit the generated changes with the source.
4. After the checks pass on the merged commit, create an annotated tag matching the package version and push that tag. Consumers can then update the tag and their lockfile.

[CI](.github/workflows/check.yml) rebuilds the outputs, runs the tests and compiles Swift. A pushed version tag also gets checked against the package version. CI does not publish packages or create tags.

## Fonts

Apps bundle their own fonts. The guide keeps the weights it uses in [style-guide/fonts](style-guide/fonts/). All three families come from google/fonts under the SIL Open Font License.

- Barlow (Light, Regular, Medium)
- IBM Plex Mono (Light, Regular, Medium)
- Cutive Mono (Regular; wordmarks only)

## Publishing the style guide

Open [the guide](style-guide/index.html) directly or serve the repository root on a static host. Keep `exports/`, `icons/` and `tokens/` alongside `style-guide/` so the styles, theme bootstrap, app icons and source links resolve.
