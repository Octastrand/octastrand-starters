# Game Kit

The free libraries OctaStrand's Build can use for 3D games, kept here at fixed versions. Open `index.html` through a local server to see them work together: tap the brick wall to blow it up.

| File | What it does | Library | Licence |
| --- | --- | --- | --- |
| from npm | Draws the 3D scene | [three.js](https://github.com/mrdoob/three.js) 0.187.0 | MIT |
| from npm | Physics: things fall, collide, stack and drive | [Rapier](https://github.com/dimforge/rapier) 0.21.0 | Apache-2.0 |
| `quarks.js` | Explosions, sparks, smoke | [three.quarks](https://github.com/Alchemist0823/three.quarks) 0.18.0 | MIT |
| `postprocessing.js` | Bloom, tone, soft edges, depth of field | [postprocessing](https://github.com/pmndrs/postprocessing) 6.39.6 | Zlib |
| `howler.js` | Sound | [howler.js](https://github.com/goldfire/howler.js) 2.2.4 | MIT |
| `clouds.js` | Real sky and clouds you can fly through | [three-geospatial](https://github.com/takram-design-engineering/three-geospatial): clouds 0.7.6, atmosphere 0.19.1 | MIT |

[mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) belongs with these, but it runs on a computer next to Blender, not in a web page, so it is not in this folder.

`clouds.js` is heavy. Use it on computers and strong phones only, with the `low` setting first.

## Use it

```html
<script type="importmap">{"imports":{
  "three":"https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
  "three/addons/":"https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/",
  "@dimforge/rapier3d-compat":"https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.21.0/dist/rapier.mjs",
  "three.quarks":"https://cdn.jsdelivr.net/gh/Octastrand/octastrand-starters@COMMIT/game-kit/quarks.js",
  "postprocessing":"https://cdn.jsdelivr.net/gh/Octastrand/octastrand-starters@COMMIT/game-kit/postprocessing.js",
  "howler":"https://cdn.jsdelivr.net/gh/Octastrand/octastrand-starters@COMMIT/game-kit/howler.js",
  "octa-sky":"https://cdn.jsdelivr.net/gh/Octastrand/octastrand-starters@COMMIT/game-kit/clouds.js"
}}</script>
```

Replace `COMMIT` with a commit of this repository, so an app never changes under you.

## Build the files again

`source/` holds the small entry files. `clouds.js` also needs `stbn.bin` from three-geospatial one folder above it.

```bash
npm i --legacy-peer-deps three@0.187.0 three.quarks@0.18.0 postprocessing@6.39.6 howler@2.2.4 @takram/three-clouds@0.7.6 @takram/three-atmosphere@0.19.1 esbuild
npx esbuild source/quarks.js --bundle --minify --format=esm --external:three --outfile=quarks.js
```

Each library keeps its own licence, in `licenses/`.
