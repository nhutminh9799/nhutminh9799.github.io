const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
global.window = {};
require("../data/standing_areas.js");
require("../standing_layout.js");
const layout = window.OnePieceStandingLayout;
const areas = window.ONEPIECE_STANDING_AREAS;

for (const [image, zones] of Object.entries(areas)) {
  assert.ok(fs.existsSync(path.join(root, image)), image);
  for (const [l, t, r, b] of zones) {
    assert.ok(l >= 0 && t >= 0 && r <= 100 && b <= 100 && l < r && t < b, image);
  }
  const actors = Array.from({ length: 12 }, (_, i) => ({ point: [15 + i * 6, 35 + i * 4] }));
  const placed = layout.place(actors, image);
  assert.deepEqual(placed, layout.place(actors, image), image);
  for (const [x, y] of placed) {
    assert.ok(zones.some(([l, t, r, b]) => x >= l && x <= r && y >= t && y <= b), image);
  }
}
for (const projection of [[0.1, 0.12, 0.8, 0.76], [0.08, 0.12, 0.84, 0.78]]) {
  const point = layout.gridToImage(4.2, 7.3, 10, ...projection);
  const grid = layout.imageToGrid(...point, 10, ...projection);
  assert.ok(Math.abs(grid[0] - 4.2) < 1e-8 && Math.abs(grid[1] - 7.3) < 1e-8);
}
console.log("Standing layout checked for", Object.keys(areas).length, "maps.");
