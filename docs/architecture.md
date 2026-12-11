# Architecture

[Token JSON](../tokens/tokens.json) defines semantic colors, type styles, spacing, and radii. A [Python generator](../scripts/generate-tokens.py) writes the checked-in platform exports. The browser guide, component specs, and icon assets are maintained alongside the token pipeline.

```mermaid
flowchart LR
    T["Token JSON"] --> G["Python generator"]
    G --> RN["React Native TypeScript"]
    G --> SW["Swift token types"]
    G --> CSS["CSS color stylesheets"]
    RN --> RA["React Native consumers"]
    SW --> SP["SmallCurrentsDesign SwiftPM product"]
    CSS --> W["Web consumers"]
    D["Design rules and component specs"] --> P["Style guide and HTML previews"]
    I["Platform icon assets"] --> C["App projects"]
```

React Native resolves Paper or Night using the system appearance or an explicit override and adds the selected instrument's accent, selection ground, and chart fill. SwiftPM exposes the generated Swift types under `SmallCurrentsDesign`. Web consumers can select a theme using `data-theme` or import the stylesheet that follows the system appearance. The static guide bundles its own presentation resources and examples. App projects bundle their own fonts.
