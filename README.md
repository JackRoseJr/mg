# Manufacturing Point: industry apps

Manufacturing Point split into small apps that load faster, one per industry, each with four games:
**Simulator**, **Quality**, **Safety** and **Make Something**. Lessons Learned, Quality University and the full
Master Campus are here too.

Produced by Jack Orville Rose Jr.

## Layout

| Path | What it is |
|---|---|
| `index.html`, `hub/` | The library page: one shelf per industry, a tile per game. `hub/apps.js` is generated. |
| `manufacturing-point/` | The shared app (code, Three.js, fonts, data). `manufacturing-point/index.html` is the Master Campus with all 257 plants. |
| `manufacturing-point/<industry>/<game>/` | One page per industry and game, e.g. `energy/quality/`. Generated. |
| `manufacturing-point/<industry>/` | Opens that industry's shelf in the library. Generated. |
| `manufacturing-point/lessons-learned/`, `quality-university/` | The two training apps. Generated. |
| `manufacturing-point/data/` | `mp-data.js` cut into parts, so an app loads only the parts it uses. Generated. |
| `manufacturing-point/apps/*.precache.json` | The files Setup saves on the device for each app. Generated. |
| `tools/apps.config.json` | Which plants and Industrial Park groups are in each industry, and the tabs of each game. |
| `tools/build.mjs` | Makes every generated file above. |

## How a split app works

Every app page is the Master Campus page with a `<base href>` pointing back to `manufacturing-point/`, so all
apps share one copy of the code and the browser cache. The build writes `window.MP_APP` into each page and lists only
the scripts that app needs:

- Industrial Park data only for industries that have park plants. Park plants from other industries are left out, and the
  ones that stay are packed into a compact grid (`mp-app-data.js`).
- Quality courses only in Simulator and Quality, and only the courses whose lessons are taught at this industry's stations.
- Animated quality/safety lessons only where they are used. Lessons Learned data only in the Lessons Learned app.
- Only this industry's sites are built and run (the existing campus mode). Main-campus plants stay in the data because
  the engine looks some of them up by name.
- Each game shows only its own side-panel tabs and opens on its main tab (`mp-app.js`).

The 3D part library (CAD packs) still loads from the `app-data` branch of jackrose2029/bk through `hub/remote.js`,
so this repository stays small. Each app's Setup saves only the packs its plants use.

## Changing things

1. Edit the source: `manufacturing-point/index.html`, `mp-data.js`, the other `.js` files, or `tools/apps.config.json`.
2. Run `node tools/build.mjs` (Node 18 or later, no packages needed). It prints each app's plant count, startup
   script size and Setup size.
3. Commit the generated files with your change.

To add an industry, add an entry to `industries` in `tools/apps.config.json`: plant ids from `mp-data.js` and Industrial
Park group ids (`mp`, `pr`, `ad`, `ee`, `mq`, `tr`, `cl`, `ft`, `ot`, `mt`, `en`, `cp`, `el`, `mc`, `tv`, `ch`, `fc`, `sv`).
To change a game, edit its `tabs` list. Not yet in any industry: P7 Universal Fabrication, P11 Additive Manufacturing,
the IT and IS campuses, the village, and the Aerospace & Defense, Other Industries and Services park groups.

## Publishing

Turn on GitHub Pages for the `main` branch, root folder. Every app and game page asks for the site PIN (`hub/pad.js`),
the same as on jackrose2029/bk. To open an app without the PIN, add its first folder to `FREE` in `hub/pad.js` and
`"free": 1` to its entries in `hub/apps.js`.
