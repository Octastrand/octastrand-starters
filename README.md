<div align="center">

<a href="https://octastrand.ai"><img src="assets/logo.png" width="112" alt="OctaStrand logo"></a>

# OctaStrand Starters

**Single-file web apps in the style [OctaStrand](https://octastrand.ai) builds. Open one and it runs.**

[![License: MIT](https://img.shields.io/badge/license-MIT-5ee0c8.svg)](LICENSE)
[![No build step](https://img.shields.io/badge/build%20step-none-b48cff.svg)](#run-a-starter)
[![Made with OctaStrand](https://img.shields.io/badge/made%20with-OctaStrand-e8a865.svg)](https://octastrand.ai)

[Website](https://octastrand.ai) · [The starters](#the-starters) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

</div>

---

OctaStrand Starters is a set of small, polished web apps. Each one is a single `index.html` with no build step and no install: open it in a browser and it works, on a laptop or a phone.

Use them to learn, as a base for your own project, or to see the kind of app OctaStrand builds from one plain-language request.

## The starters

| Starter | What it shows | Dependencies |
| --- | --- | --- |
| [**3D Product Viewer**](3d-product-viewer/index.html) | A real 3D scene. Drag to rotate, pinch or scroll to zoom, switch colors. | Three.js r128 (cdnjs) |
| [**Focus Timer**](focus-timer/index.html) | Focus and break modes, a progress ring, and today's session count saved in the browser. | None |
| [**Landing Page**](landing-page/index.html) | A product landing page with soft background motion and cards that reveal as you scroll. | None |

## Run a starter

Clone the repository:

```bash
git clone https://github.com/Octastrand/octastrand-starters.git
cd octastrand-starters
```

Then open any starter's `index.html` in your browser. To serve the folder locally instead:

```bash
python3 -m http.server 8000
```

and visit `http://localhost:8000`.

## Put one online

Each starter is a static file, so any static host works:

- **GitHub Pages:** in your fork, open **Settings**, then **Pages**, and publish from the `main` branch.
- **Netlify or Vercel:** drag the starter's folder into a new site.

## Make it yours

Every starter keeps its colors at the top of its `<style>` block, so a new look is a few lines:

```css
:root {
  --bg: #070b14;
  --ink: #e8edf7;
  --accent: #5ee0c8;
}
```

Change the text, swap the 3D shape for your own product, or add sections to the landing page.

## What every starter follows

- One file, no build step.
- Pinned library versions only.
- Works on touch screens and respects reduced motion.
- Labeled buttons, visible focus and readable contrast.

These rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

## About OctaStrand

[OctaStrand](https://octastrand.ai) is an AI platform where eight AI minds work on your request together: a router, a research analyst, a copywriter, a coder, an integration expert, a logic and math mind, a designer and a synthesis auditor. Describe an app or a site and OctaStrand builds it with its own live link. You can download the code at any time and host it wherever you like.

## Contributing

Bug reports, ideas and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) © 2026 OctaStrand
