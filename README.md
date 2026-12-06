# Pocketknife (published build)

Minified, bundled copy of [Pocketknife](https://pocketknife.vibefactory.in/): small private tools that run entirely in your browser and work offline.

**Don't edit these files by hand.** They're generated from the source repository `benilraj06/cc_testing` by `tools/build.mjs`:

```bash
cd tools && npm install && cd ..
node tools/build.mjs ../pocketknife-www
node tests/smoke.js --root ../pocketknife-www
```

Licences of bundled code: qrcode-generator by Kazuhiko Arase (MIT, inside `js/app.js`), jsQR by Cosmo Wolfe (Apache-2.0, `js/vendor/jsqr.js`).
