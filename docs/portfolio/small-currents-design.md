---
id: small-currents-design
title: Small Currents Design — one palette across web and native apps
category: project
kind: fact
summary: Small Currents Design generates CSS, React Native and Swift tokens from a single source. The interactive guide shows how an accent changes the same interface in Paper and Night.
tags: [design-system, design-tokens, react-native, swift, swiftpm, css, theming, release-engineering]
visibility: public
clearance: pending
verification: evidenced
updated: 2026-12-14
evidence:
  - kind: repository
    label: Small Currents Design source repository and README
    ref: https://github.com/jforaker/small-currents-design
  - kind: owner-statement
    label: Jake Foraker on ownership, portfolio visibility, current use, and motivation
related: []
project:
  name: Small Currents Design
  tagline: One token source for the web, React Native and Swift.
  status: shipped
  statusDetail: The private Node package and Swift library use Git tags. Version 1.9.0 introduced the Paper / Night switch for web apps.
  ownership: independent
  featured: false
  domains: [Design systems, Cross-platform UI]
  stack: [Python, JSON, TypeScript, React Native, Swift, SwiftPM, CSS, HTML]
  highlights:
    - Generates React Native and Swift tokens and CSS color stylesheets from a single JSON source.
    - Groups accents with selection backgrounds and chart fills for both Paper and Night.
    - Includes a web theme switch and a guide with copyable platform references.
  demonstrates:
    - Checks generated files, theme behavior and version tags in a GitHub Actions workflow.
    - Packages shared design data for native and web consumers with platform-specific theme resolution.
  limitations:
    - Distribution of the individual apps is not recorded.
    - App projects bundle their own fonts. CSS generation covers color tokens.
  media:
    - asset: small-currents-design/style-guide-paper.png
      alt: Small Currents style guide introduction and switch in the Paper theme.
    - asset: small-currents-design/style-guide-night.png
      alt: Small Currents style guide introduction and switch in the Night theme.
    - asset: small-currents-design/style-guide-components.png
      alt: Theme switch at its exported size with a React usage example.
    - asset: small-currents-design/style-guide-color.png
      alt: Shared swatches and four accent families above a weekly distance chart.
      caption: The guide uses sample activity data to show how color roles work together.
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

Break, Trace, Scratch and Gauge use the same color roles. The guide lets a developer try those roles on an activity chart and copy the matching platform references. Existing apps can keep their original token names and pin a Git tag.

## Limitations

Individual app distribution and measured outcomes are not recorded. App projects bundle their own fonts.

## What it demonstrates

Jake defined semantic tokens and interaction rules that can be shared across products, then exposed the tokens in forms that React Native, Swift, and web consumers can use.
