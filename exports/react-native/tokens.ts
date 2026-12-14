/**
 * Small Currents Design System — tokens for React Native.
 * Generated from tokens.json (v4). Do not edit by hand: change the design system, then regenerate.
 *
 * Type: Barlow (grotesk), IBM Plex Mono (labels, Trace numerals), Cutive Mono (wordmarks only).
 * Paper is the light theme, Night the dark theme. Every color has a value for each.
 * Rules that ride along with these values live in the design system README:
 *  - An accent is only ever text, a 1px line or a dot. Never a fill.
 *  - Selected rows shift to the instrument's selection ground. No edge bars.
 *  - Destructive actions are clay text. There is no red ground.
 */
import { useColorScheme } from 'react-native';

export type ThemeName = 'paper' | 'night';

export const colors = {
  paper: {
    /** The main page or canvas. Use raised for a layer above it and track for a recessed control. */
    ground: "#F6F5F1",
    /** Use for sidebars and selected segments. A hairline separates this layer from the page. */
    raised: "#FCFBF8",
    /** The recessed surface behind a stepper or segmented control. */
    track: "#EDEAE3",
    /** Use for headings, body text and numbers. Keep the reading in ink even when its status changes. */
    ink: "#161616",
    /** Use for supporting text, units beside a number and inactive segments. */
    inkSoft: "#4A4843",
    /** Use for short labels, timestamps and chart axes. Set longer descriptions in soft ink. */
    label: "#73706A",
    /** A 1px divider between rows, blocks or panels. */
    rule: "rgba(22, 22, 22, 0.12)",
    /** Outline a control or mark both edges of a highlighted interval. */
    ruleStrong: "rgba(22, 22, 22, 0.20)",
    /** Empty rating dots and unfilled progress ticks. */
    sand: "#D8D3C9",
    /** Kelp accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    nominal: "#4C6A55",
    /** Kelp selection. Apply it across the whole active row, tab or cell. */
    nominalSelection: "#E8EAE5",
    /** Kelp chart fill. Fade from this color under the line to transparent at the baseline. */
    nominalChartFill: "#D4D9D2",
    /** Phosphor accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    phosphor: "#5C6B24",
    /** Phosphor selection. Apply it across the whole active row, tab or cell. */
    phosphorSelection: "#EAEAE1",
    /** Phosphor chart fill. Fade from this color under the line to transparent at the baseline. */
    phosphorChartFill: "#D7D9C8",
    /** Cyanotype accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    scratchAccent: "#2F5872",
    /** Cyanotype selection. Apply it across the whole active row, tab or cell. */
    scratchSelection: "#E6E8E7",
    /** Cyanotype chart fill. Fade from this color under the line to transparent at the baseline. */
    scratchChartFill: "#CED6D8",
    /** Slate accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    gaugeAccent: "#4A5866",
    /** Slate selection. Apply it across the whole active row, tab or cell. */
    gaugeSelection: "#E7E8E8",
    /** Slate chart fill. Fade from this color under the line to transparent at the baseline. */
    gaugeChartFill: "#D3D7DB",
    /** Highlight a search match or a time interval. Mark the edges with a strong rule and keep the label outside. */
    window: "#E7E4DD",
    /** Signals a warning or a fair reading. Pair it with a word or count. */
    ochre: "#7C5D29",
    /** Use for stop controls, destructive actions and poor readings. Keep the surrounding surface neutral. */
    clay: "#A0583F",
    /** The Small Currents studio accent, used for links and section numbers in this guide. */
    survey: "#334A94",
    /** Text selection on Small Currents studio pages. */
    surveyWash: "#DBDDE4",
  },
  night: {
    /** The main page or canvas. Use raised for a layer above it and track for a recessed control. */
    ground: "#111110",
    /** Use for sidebars and selected segments. A hairline separates this layer from the page. */
    raised: "#1C1C1A",
    /** The recessed surface behind a stepper or segmented control. */
    track: "#0B0B0A",
    /** Use for headings, body text and numbers. Keep the reading in ink even when its status changes. */
    ink: "#ECEAE4",
    /** Use for supporting text, units beside a number and inactive segments. */
    inkSoft: "#B5B2AA",
    /** Use for short labels, timestamps and chart axes. Set longer descriptions in soft ink. */
    label: "#8C8A84",
    /** A 1px divider between rows, blocks or panels. */
    rule: "rgba(255, 255, 255, 0.10)",
    /** Outline a control or mark both edges of a highlighted interval. */
    ruleStrong: "rgba(255, 255, 255, 0.20)",
    /** Empty rating dots and unfilled progress ticks. */
    sand: "#3A3935",
    /** Kelp accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    nominal: "#93AE98",
    /** Kelp selection. Apply it across the whole active row, tab or cell. */
    nominalSelection: "#212420",
    /** Kelp chart fill. Fade from this color under the line to transparent at the baseline. */
    nominalChartFill: "#2B302B",
    /** Phosphor accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    phosphor: "#B3C07A",
    /** Phosphor selection. Apply it across the whole active row, tab or cell. */
    phosphorSelection: "#24261D",
    /** Phosphor chart fill. Fade from this color under the line to transparent at the baseline. */
    phosphorChartFill: "#313425",
    /** Cyanotype accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    scratchAccent: "#8EAEC4",
    /** Cyanotype selection. Apply it across the whole active row, tab or cell. */
    scratchSelection: "#202426",
    /** Cyanotype chart fill. Fade from this color under the line to transparent at the baseline. */
    scratchChartFill: "#2A3034",
    /** Slate accent for links, dots and chart lines. Use its selection color for larger surfaces. */
    gaugeAccent: "#9AAFC6",
    /** Slate selection. Apply it across the whole active row, tab or cell. */
    gaugeSelection: "#212326",
    /** Slate chart fill. Fade from this color under the line to transparent at the baseline. */
    gaugeChartFill: "#2A2F34",
    /** Highlight a search match or a time interval. Mark the edges with a strong rule and keep the label outside. */
    window: "#24221E",
    /** Signals a warning or a fair reading. Pair it with a word or count. */
    ochre: "#B29362",
    /** Use for stop controls, destructive actions and poor readings. Keep the surrounding surface neutral. */
    clay: "#C5876F",
    /** The Small Currents studio accent, used for links and section numbers in this guide. */
    survey: "#A0B1DB",
    /** Text selection on Small Currents studio pages. */
    surveyWash: "#2A3042",
  },
} as const;

export type ColorToken = keyof typeof colors.paper;
export type ThemeColors = { [K in ColorToken]: string };

/** Each instrument owns one accent and the two grounds tinted from it. */
export const instruments = {
  break: { model: 'SC-01', accent: 'nominal', selection: 'nominalSelection', chartFill: 'nominalChartFill' },
  trace: { model: 'SC-02', accent: 'phosphor', selection: 'phosphorSelection', chartFill: 'phosphorChartFill' },
  scratch: { model: 'SC-03', accent: 'scratchAccent', selection: 'scratchSelection', chartFill: 'scratchChartFill' },
  gauge: { model: 'SC-04', accent: 'gaugeAccent', selection: 'gaugeSelection', chartFill: 'gaugeChartFill' },
} as const satisfies Record<string, { model: string; accent: ColorToken; selection: ColorToken; chartFill: ColorToken }>;

export type Instrument = keyof typeof instruments;

/**
 * PostScript names of the bundled font files, by weight.
 * Check these against the .ttf/.otf files the app actually ships and adjust here only.
 */
export const fontFaces = {
  grotesk: { 300: "Barlow-Light", 400: "Barlow-Regular", 500: "Barlow-Medium" },
  mark: { 400: "CutiveMono-Regular" },
  mono: { 300: "IBMPlexMono-Light", 400: "IBMPlexMono-Regular", 500: "IBMPlexMono-Medium" },
  personal: { 400: "CourierPrime-Regular" },
} as const;

export const type = {
    /** Numerals · Break's hero reading. Barlow Light. */
    numeralXl: { fontFamily: fontFaces.grotesk[300], fontSize: 112, lineHeight: 112, letterSpacing: -3.36 },
    /** Numerals · Secondary reading; unit beside it at 16px in ink-soft. */
    numeralL: { fontFamily: fontFaces.grotesk[300], fontSize: 60, lineHeight: 60, letterSpacing: 0 },
    /** Mono numerals · Trace's readings. Plex Mono 300, never Courier. */
    numeralMono: { fontFamily: fontFaces.mono[300], fontSize: 56, lineHeight: 56, letterSpacing: -1.12 },
    /** Grotesk · Screen titles. */
    title: { fontFamily: fontFaces.grotesk[400], fontSize: 36, lineHeight: 41, letterSpacing: 0 },
    /** Grotesk · Wordmarks only: Break, Trace, Scratch, Gauge, Small Currents. Cutive Mono caps, tracked. Never in UI chrome. */
    mark: { fontFamily: fontFaces.mark[400], fontSize: 24, lineHeight: 24, letterSpacing: 10.08 },
    /** Grotesk · Place names and pills: Barlow Medium caps. */
    place: { fontFamily: fontFaces.grotesk[500], fontSize: 18, lineHeight: 22, letterSpacing: 2.52 },
    /** Grotesk */
    heading: { fontFamily: fontFaces.grotesk[400], fontSize: 22, lineHeight: 29, letterSpacing: 0 },
    /** Grotesk */
    body: { fontFamily: fontFaces.grotesk[400], fontSize: 15, lineHeight: 23, letterSpacing: 0 },
    /** Grotesk */
    small: { fontFamily: fontFaces.grotesk[400], fontSize: 13, lineHeight: 20, letterSpacing: 0 },
    /** Label mono · Always caps, always tracked. */
    label: { fontFamily: fontFaces.mono[400], fontSize: 11, lineHeight: 15, letterSpacing: 1.76 },
} as const;

export const space = {
  1: 4, // Base unit. Gap between a numeral and its unit.
  2: 8, // Label to value.
  3: 12, // Row padding, tight.
  4: 16, // Row padding, default; mobile side gutter.
  6: 24, // Between blocks.
  8: 32, // Between blocks, roomy.
  12: 48, // Between sections.
  16: 64, // Between sections, roomy.
} as const;

export const radius = {
  none: 0, // Panels, rows, cells, charts.
  sm: 2, // Small controls.
  md: 7, // Desktop controls: segmented controls, steppers, secondary buttons.
  round: 999, // Pills, dots and ring buttons.
} as const;

/** Motion stays short and settling. Numbers count; only a live dot loops. */
export const motion = { maxDuration: 160, easing: 'ease-out' } as const;

/** Verdict levels, shared by every instrument. Good uses the instrument's own accent. */
/** Quota-style readings (how much is left, as in Gauge): above 50% good, 20–50% fair, below 20% poor. */
export const quotaThresholds = { fair: 50, poor: 20 } as const;
export function quotaVerdict(percentLeft: number): 'good' | 'fair' | 'poor' {
  if (percentLeft < quotaThresholds.poor) return 'poor';
  if (percentLeft <= quotaThresholds.fair) return 'fair';
  return 'good';
}

export function verdictColor(level: 'good' | 'fair' | 'poor', instrument: Instrument, c: ThemeColors): string {
  if (level === 'good') return c[instruments[instrument].accent];
  return level === 'fair' ? c.ochre : c.clay;
}

/** Resolve a theme for one instrument: all tokens plus accent, selection and chartFill. */
export function tokensFor(instrument: Instrument, themeName: ThemeName) {
  const c: ThemeColors = colors[themeName];
  const i = instruments[instrument];
  return {
    ...c,
    accent: c[i.accent],
    selection: c[i.selection],
    chartFill: c[i.chartFill],
    model: i.model,
    themeName,
  };
}

/** Follows the system appearance unless the user picked Paper or Night in settings. */
export function useTokens(instrument: Instrument, override?: ThemeName) {
  const scheme = useColorScheme();
  return tokensFor(instrument, override ?? (scheme === 'dark' ? 'night' : 'paper'));
}
