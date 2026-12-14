# Small Currents

Quiet, instrument-like software that looks like a well-made field notebook. Calm, precise, analog, never flashy.

Start with the reading. Pick the type that makes it easiest to compare, then use color to show selection and state. Break, Trace, Scratch and Gauge are four examples of this approach.

## Principles

- **Calm.** Nothing moves, glows or asks for attention unless it means something. Color is held back for state.
- **Precise.** The reading is the hero. Numerals run big and light; labels whisper beside them in small, spaced mono.
- **Analog.** Paper, ink and hairlines. No glass, no shadows, no gradients except a chart's fading fill.

## Color

Each color has a **Paper** and a **Night** value. Use the semantic reference so it follows appearance. The [interactive palette](https://jforaker.github.io/small-currents-design/style-guide/#color) shows both themes and copies references for CSS, React Native and SwiftUI.

### Accent families

Pick a family for the surface you’re designing. Each family supplies a line color, a selection ground and a chart fill. For example, the same Cyanotype used for links in Scratch can draw a distance chart in an activity tracker.

| Family | Accent | Selection | Chart fill | Example |
| --- | --- | --- | --- | --- |
| Kelp | `nominal` | `nominal-selection` | `nominal-chart-fill` | Break |
| Phosphor | `phosphor` | `phosphor-selection` | `phosphor-chart-fill` | Trace |
| Cyanotype | `scratch-accent` | `scratch-selection` | `scratch-chart-fill` | Scratch |
| Slate | `gauge-accent` | `gauge-selection` | `gauge-chart-fill` | Gauge |

Survey is the studio accent for the site and guide. Survey Wash is its text selection color.

### Verdicts

One scale for every instrument:

- **Good**: the instrument's own accent. Never a second green beside the chart.
- **Fair**: `ochre`.
- **Poor**: `clay`.
- **Idle dots and ticks**: `sand`.

Quota readings (how much is left, as in Gauge) use fixed cutoffs: above 50% left is good, 20–50% is fair, below 20% is poor. Filled ticks take the verdict color; the numeral stays in ink. The export carries these as `quotaThresholds` and `quotaVerdict()`.

A verdict is a word in label mono plus five dots. The dots carry the count, so meaning never rests on hue alone.

### State grounds

- **Selection** says where you are: selected rows, nav items and cells shift to the instrument's `*-selection` ground. No edge bars, left borders or tinted rounded rows.
- **Window** says when it matters: a marked span (Break's best window, Trace's test interval, a Scratch search match) sits on `window`, with a `rule-strong` hairline at each edge. Labels go outside it.
- **Chart fill** says how much: the area under a line fades from `*-chart-fill` to nothing.
- **Destructive** has no ground. `clay` is always Stop, and a destructive action is clay text on the normal ground.

### The one rule

An accent appears only as text, a 1px line or a dot. Never as a button fill, card tint or background.

## Type

Three voices and a mark:
1. **Grotesk** speaks: Barlow for headings, body and place names. It was drawn from California road signs and license plates: slightly narrow, softly finished, built to be read at a glance.
2. **Label mono** labels: IBM Plex Mono for labels, units, metadata and tab bars. Always caps, always tracked +0.16 em.
3. **Numerals** measure: light, never bold. Break reads in Barlow Light 300 (`numeral-xl`); Trace measures in Plex Mono 300 (`numeral-mono`).
4. **Mark**: Cutive Mono, a typewriter face, sets the wordmarks (BREAK, TRACE, SCRATCH, GAUGE, SMALL CURRENTS) and nothing else. Caps, tracked +0.42 em, one weight. Never in tab bars, labels, headers or body.

Wordmarks are typed, not drawn: Cutive Mono caps with a Plex Mono descriptor at about 2/5 size (SURF CONDITIONS, NETWORK ANALYZER, FAST NOTES, AI USAGE) and "by Small Currents". The only accent on a mark is its status dot.

Each Small Currents instrument carries a model number, set in label mono beside the mark and on the About screen: **SC-01** Break, **SC-02** Trace, **SC-03** Scratch, **SC-04** Gauge. New instruments take the next number; numbers are never reused.

## App icons

Each instrument's icon rereads one familiar shape, built the same way:
- A square, full-bleed canvas.
- Registration ticks at the edges.
- Three lines.
- One dot in the instrument's accent.

- **SC-01 Break: Peel.** Swell lines wrapping a point, peeling right. Graphite ground, chalk lines, `nominal` dot. Break uses this one icon in every appearance.
- **SC-02 Trace: Signal.** Wifi arcs cut like a section drawing. Paper ground, graphite arcs. The dot should be `phosphor`.
- **SC-03 Scratch: Stroke.** One quick stroke of ink on paper. It has no dot: the stroke is the mark.
- **SC-04 Gauge: Ticks.** Gauge's own reading turned into the mark: twelve ticks between two hairline rules, the spent ones in `sand`, the leading tick and a dot above it in `gauge-accent`. Night ground.

### Menu-bar items

A menu-bar instrument (Gauge) uses a monochrome template glyph, never tinted, so macOS can invert it. Beside it sits one small dot that is live: it takes the verdict color of the lowest reading (accent, `ochre` or `clay`). It is the only icon in the family whose color changes with state.

The [icon directory](../icons/) holds the platform assets.

## Components

The [Paper / Night switch](../README.md#paper--night-switch-in-react) ships for React and plain JavaScript. The icon is 32px inside a 44px button. It shows the current theme and names the next action for screen readers.

### App patterns

These examples describe how to put the tokens together in an app. Each app implements its own controls.

- **Reading**: label, big light numeral, unit; a sparkline and its peak to the right, divided by a full hairline.
- **Navigation**: mono labels with ⌘ shortcuts; the active item is a selection ground, nothing else.
- **Chart**: 1px accent line over a dot grid, fill fading to nothing, optional window band, labels outside the plot.
- **Verdict**: dots plus word; live dot; progress ticks.
- **Ring button**: the reading's start and stop. A 1px ring with a centre dot, never a filled disc.
- **Pills**: place pickers in one scrolling row. The selected pill sits on the selection ground; the rest are outlined in `rule-strong`.
- **Settings row**: label and description left, control right; segmented controls sit in a track.

## Layout

- **Hairlines, not boxes.** 1px `rule` only.
- **Spacing.** 4-pt base. Rows 12–16, blocks 24–32, sections 48–64.
- **Radius.** 0 for panels, rows and charts; 2 and 7 for small and desktop controls; pills, dots and ring buttons fully round.
- **Elevation.** None. Layers separate by a ground shift and a hairline.
- **Motion.** 0–160 ms, ease-out. Numbers count, they don't bounce. Only a live dot loops.

## Voice

Say what the instrument sees. Numbers before adjectives. Sentence case, full stops. No exclamation marks, no emoji, no cheerleading.

- Write: "Download is 21% lower than your reference." / "Calm wind throughout the window. Expect 2–3 ft surf." / "Changes apply immediately. There is no Save button."
- Not: "Uh oh! Your internet seems kind of slow today." / "Don't worry — we'll auto-save everything for you!"

## Exports

The [token source](../tokens/tokens.json) drives CSS, React Native and Swift. See the [platform examples](../README.md#use-the-tokens-in-another-project) for installation and the [release process](../README.md#releasing-a-change) for updates.
