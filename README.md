<div align="center">

<a href="https://octastrand.ai"><img src="assets/banner.svg" width="100%" alt="OctaStrand Starters: single-file web apps. Open one and it runs."></a>

<br>

[![License: MIT](https://img.shields.io/badge/license-MIT-5ee0c8?style=for-the-badge)](LICENSE)
[![No build step](https://img.shields.io/badge/build%20step-none-b48cff?style=for-the-badge)](#run-a-starter)
[![Three.js](https://img.shields.io/badge/three.js-r128-ff6b9d?style=for-the-badge&logo=threedotjs&logoColor=white)](3d-product-viewer/index.html)
[![Mobile ready](https://img.shields.io/badge/mobile-ready-ffb347?style=for-the-badge)](#what-every-starter-follows)
[![Website](https://img.shields.io/badge/octastrand.ai-visit-6bb8ff?style=for-the-badge)](https://octastrand.ai)

**[Website](https://octastrand.ai)** · **[The starters](#the-starters)** · **[Run one](#run-a-starter)** · **[Contributing](CONTRIBUTING.md)** · **[Security](SECURITY.md)**

</div>

---

OctaStrand Starters is a set of small, polished web apps. Each one is a single `index.html` with no build step and no install: open it in a browser and it works, on a laptop or a phone.

Use them to learn, as a base for your own project, or to see the kind of app OctaStrand builds from one plain-language request.

## The starters

<table>
<tr>
<td width="33%" align="center"><a href="3d-product-viewer/index.html"><img src="assets/preview-3d.svg" width="100%" alt="3D Product Viewer preview"></a></td>
<td width="33%" align="center"><a href="focus-timer/index.html"><img src="assets/preview-timer.svg" width="100%" alt="Focus Timer preview"></a></td>
<td width="33%" align="center"><a href="landing-page/index.html"><img src="assets/preview-landing.svg" width="100%" alt="Landing Page preview"></a></td>
</tr>
<tr>
<td valign="top"><h3>🧊 3D Product Viewer</h3>A real Three.js scene. Drag to rotate, pinch or scroll to zoom, and switch colors live.<br><br><sub>Three.js r128 from cdnjs</sub></td>
<td valign="top"><h3>⏱️ Focus Timer</h3>Focus and break modes, a progress ring, a soft chime, and today's sessions saved in the browser.<br><br><sub>No dependencies</sub></td>
<td valign="top"><h3>🚀 Landing Page</h3>A product page with drifting background light and cards that reveal as you scroll.<br><br><sub>No dependencies</sub></td>
</tr>
</table>

<sub>The pictures above are animated previews drawn for this page. Open a starter to see the real app.</sub>

## Run a starter

Clone the repository:

```bash
git clone https://github.com/Octastrand/octastrand-starters.git
cd octastrand-starters
```

Then open `index.html` at the top of the folder for the gallery, or any starter's own `index.html`. To serve the folder locally instead:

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

| | Rule | Why |
| :---: | --- | --- |
| 📄 | One file, no build step | Open it and it runs |
| 📌 | Pinned library versions | It keeps working years from now |
| 📱 | Touch and small screens | Works on any phone |
| 🌗 | Respects reduced motion | Comfortable for everyone |
| ♿ | Labels, focus and contrast | Usable with a keyboard or screen reader |

These rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

## About OctaStrand

[OctaStrand](https://octastrand.ai) is an AI platform where eight AI minds work on your request together.

| 🧭 Router | 🔎 Research Analyst | ✍️ Copywriter | 💻 Coder |
| :---: | :---: | :---: | :---: |
| **🔌 Integration Expert** | **🧮 Logic and Math** | **🎨 Designer** | **🧪 Synthesis Auditor** |

Describe an app or a site and OctaStrand builds it with its own live link, in real 3D when you ask for it. You can download the code at any time and host it wherever you like.

## Contributing

Bug reports, ideas and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE) © 2026 OctaStrand

<div align="center">
<br>

**Created by OctaStrand, built with Claude.**

<sub>If these starters help you, a ⭐ helps other people find them.</sub>

</div>
