// Shared ground-plane placement for the atlas, local maps and indoor scenes.
// All positions are image percentages, with the origin at the top left.
(function (root) {
  "use strict";
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const cleanPath = path => (path || "").split(/[?#]/)[0].replace(/^\.\//, "");
  const areaCache = new Map();
  function areasFor(path, hints = []) {
    const key = cleanPath(path);
    const authored = root.ONEPIECE_STANDING_AREAS?.[key];
    if (authored?.length) return authored;
    // Unillustrated locations can still use their existing room or landmark anchors.
    return hints.length ? hints.map(([x, y]) => [
      clamp(x - 3, 1, 98), clamp(y - 1, 1, 98),
      clamp(x + 3, 2, 99), clamp(y + 4, 2, 99),
    ]) : [[38, 58, 62, 82]];
  }
  function candidates(areas, step) {
    const key = JSON.stringify([areas, step]);
    if (areaCache.has(key)) return areaCache.get(key);
    const points = [];
    for (const [l, t, r, b] of areas) {
      for (let y = t; y <= b; y += step) {
        for (let x = l; x <= r; x += step) points.push([x, y]);
      }
    }
    if (areaCache.size > 400) areaCache.clear();
    areaCache.set(key, points);
    return points;
  }
  function box(x, y, width, height, below) {
    return [x - width / 2, y - height, x + width / 2, y + below];
  }
  function overlap(a, b) {
    return Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) *
      Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  }
  function inside(x, y, a) {
    return x >= a[0] && x <= a[2] && y >= a[1] && y <= a[3];
  }
  // Keep each person's preferred location when it is on the ground. Otherwise
  // choose a nearby ground point, accounting for the space occupied by sprites.
  function place(actors, path, options = {}) {
    const hints = options.hints || [];
    const areas = areasFor(path, hints);
    const width = options.width || 4.2;
    const height = options.height || 7.5;
    const below = options.below ?? 2;
    const occupied = (options.obstacles || []).slice();
    const points = candidates(areas, options.step || 2.5);
    const size = width * (height + below);
    return actors.map((actor, i) => {
      const actorAreas = actor.areas?.length ? actor.areas : areas;
      const actorPoints = actorAreas === areas ? points : candidates(actorAreas, options.step || 2.5);
      const preferred = actor.point || hints[i % Math.max(1, hints.length)] || [50, 70];
      const px = Number.isFinite(preferred[0]) ? preferred[0] : 50;
      const py = Number.isFinite(preferred[1]) ? preferred[1] : 70;
      let best = null, bestScore = Infinity;
      function consider(x, y) {
        const bounds = box(x, y, width, height, below);
        if (bounds[0] < 0 || bounds[2] > 100 || bounds[1] < 0 || bounds[3] > 100) return;
        const dx = x - px, dy = (y - py) * 0.7;
        let score = (dx * dx + dy * dy) * 0.012;
        if (score >= bestScore) return;
        for (const other of occupied) {
          const shared = overlap(bounds, other);
          if (shared) score += 180 * shared / size;
          if (score >= bestScore) return;
        }
        if (score < bestScore) { bestScore = score; best = [x, y]; }
      }
      for (const a of actorAreas) consider(clamp(px, a[0], a[2]), clamp(py, a[1], a[3]));
      for (const [x, y] of actorPoints) consider(x, y);
      const result = best || [clamp(px, 5, 95), clamp(py, 12, 95)];
      occupied.push(box(result[0], result[1], width, height, below));
      return result;
    });
  }
  function gridToImage(gx, gy, grid, left, top, spanX, spanY) {
    return [100 * (left + (gx - 0.5) / grid * spanX),
      100 * (top + (gy - 0.5) / grid * spanY)];
  }
  function imageToGrid(x, y, grid, left, top, spanX, spanY) {
    return [0.5 + (x / 100 - left) / spanX * grid,
      0.5 + (y / 100 - top) / spanY * grid];
  }
  function obstacle(x, y, width = 5, height = 6) {
    return [x - width / 2, y - height / 2, x + width / 2, y + height / 2];
  }
  root.OnePieceStandingLayout = { place, areasFor, gridToImage, imageToGrid, obstacle };
})(window);
