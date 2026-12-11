---
id: small-currents-design
title: Small Currents Design — shared design system for four apps
category: project
kind: fact
summary: Small Currents Design provides shared design tokens, component specs, and icons for Break, Trace, Scratch, and Gauge. The design package is released on GitHub at v1.8.2 and its browser guide is labeled a working draft. Jake uses it for his personal projects. Individual app distribution is not recorded.
tags: [design-system, design-tokens, react-native, swift, swiftpm, css, theming, component-specs]
visibility: public
clearance: pending
verification: evidenced
updated: 2026-12-10
evidence:
  - kind: repository
    label: Small Currents Design source repository and README
    ref: https://github.com/jforaker/small-currents-design
  - kind: owner-statement
    label: Jake Foraker on ownership, portfolio visibility, current use, and motivation
related: []
project:
  name: Small Currents Design
  tagline: Shared design tokens and component rules for four Small Currents apps.
  status: shipped
  statusDetail: The design package is tagged v1.8.2 on GitHub, and the README links to a hosted working-draft guide. The guide also runs locally on a static server. The Node package is marked private in package.json. Jake is the sole user and uses it for his personal projects.
  ownership: independent
  featured: false
  domains: [Design systems, Cross-platform UI]
  stack: [Python, JSON, TypeScript, React Native, Swift, SwiftPM, CSS, HTML]
  highlights:
    - Generates React Native and Swift tokens and CSS color stylesheets from a single JSON source.
    - Defines Paper and Night color sets and maps four instruments to their accent, selection ground, and chart fill.
    - Includes seven component specs and browser previews plus platform icon assets.
  demonstrates:
    - Defines reusable UI rules across four products while retaining distinct visual identities.
    - Packages shared design data for native and web consumers with platform-specific theme resolution.
  limitations:
    - Distribution of the individual apps is not recorded.
    - App projects bundle their own fonts. CSS generation covers color tokens.
  media:
    - asset: small-currents-design/style-guide-paper.png
      alt: Small Currents style guide introduction and design principles in the Paper theme.
    - asset: small-currents-design/style-guide-night.png
      alt: Small Currents style guide introduction and design principles in the Night theme.
    - asset: small-currents-design/style-guide-components.png
      alt: Component guide with an annotated Trace reading, navigation, and a chart.
      caption: The throughput and latency values are sample data from the guide.
  diagrams:
    - id: token-pipeline
      title: How the shared tokens reach each platform
      groups:
        - { id: source, label: Source and build }
        - { id: outputs, label: Platform outputs }
      nodes:
        - { id: tokens, label: Token JSON, group: source, kind: source, detail: Defines colors and shared type and layout values. }
        - { id: generator, label: Python generator, group: source, kind: process, detail: Generates platform-specific files. }
        - { id: react-native, label: React Native, group: outputs, kind: interface, detail: Exposes typed tokens and a theme hook. }
        - { id: swift, label: Swift package, group: outputs, kind: interface, detail: Exposes generated Swift token types. }
        - { id: css, label: CSS, group: outputs, kind: interface, detail: Exposes semantic color properties. }
      edges:
        - { from: tokens, to: generator }
        - { from: generator, to: react-native }
        - { from: generator, to: swift }
        - { from: generator, to: css }
---
## Problem

Jake wanted a consistent way to design his personal apps and keep them in sync. He also wanted to learn how to maintain a design system across native mobile, macOS, and the web.

## Approach

A Python script generates React Native, Swift, and CSS exports from JSON tokens. The written rules, component examples, and browser guide show how to use those values in Paper and Night.

## Outcomes

Jake uses the system for his personal projects. The repository contains a versioned design package, seven component specs with HTML previews, and a browser style guide. Release v1.8.2 includes the CSS entry point for system appearance.

## Limitations

The guide describes itself as a working draft. Individual app distribution and measured outcomes are not recorded. App projects bundle their own fonts.

## What it demonstrates

Jake defined semantic tokens and interaction rules that can be shared across products, then exposed the tokens in forms that React Native, Swift, and web consumers can use.
