# Buck Thunder

A side-scrolling run-and-gun platform game in the style of early 1990s PC shareware. It is separate from the Fence Estimator and is not served by it.

Open `index.html` in a browser to play. There is nothing to install or build.

- `index.html`: the whole game (art, levels, physics, sound). Levels are in the `LV` array.
- `solve.test.js`: checks that every level can be finished and every key and letter reached. Run it after changing a level: `node game/solve.test.js` (needs Playwright).
