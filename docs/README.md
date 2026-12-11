# Small Currents Design

Small Currents Design is the shared design system for Break (surf conditions), Trace (network analysis), Scratch (fast notes), and Gauge (AI usage). Jake Foraker built it to keep the designs of his personal projects in sync while learning to maintain a design system across native mobile, macOS, and the web. Each app shares color, typography, spacing, and component rules and keeps its own accent.

The design package is tagged `v1.8.2` on GitHub. The [browser style guide](https://jforaker.github.io/small-currents-design/style-guide/) presents the rules and examples and labels itself a working draft. Jake is the sole user of the system and uses it for his personal projects. Distribution of the individual apps is not recorded here.

## Run locally

From the repository root, start a static server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the `/style-guide/` path on port 8000 in your browser. Use the Paper and Night controls to switch themes. To see an individual component, open its preview, such as `/components/Reading/preview.html`, on the same server.

## Change a token

Edit [tokens.json](../tokens/tokens.json) and run `python3 scripts/generate-tokens.py`. The script writes the React Native, Swift, and CSS exports. Update the [design rules](design-system.md) when a rule changes. Consumer projects can pin a Git tag, and Swift apps import the `SmallCurrentsDesign` library product.

See the [architecture](architecture.md) and [technical decisions](decisions.md). Screenshots from the running guide show [Paper](screenshots/style-guide-paper.png), [Night](screenshots/style-guide-night.png), and [components with sample readings](screenshots/style-guide-components.png).
