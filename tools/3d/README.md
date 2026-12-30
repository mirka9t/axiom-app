# 3D source

- `web/src`: the engine (three.js), scenes, films and sound. After a change, from `tools/3d/web`:
  `npm i three esbuild` and then
  `npx esbuild src/index.js --bundle --minify --format=iife --target=es2020 --outfile=../../../js/x3.js`
- `blender`: the scripts that build and bake the models (Blender 4 or newer). The finished models are in `assets3d/`.

None of this is needed to run or publish AXIOM.
