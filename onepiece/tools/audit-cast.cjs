// Run with node onepiece/tools/audit-cast.cjs from the repository root.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
process.chdir(path.resolve(__dirname, ".."));
global.window = global;
for (const source of ["characters_db", "voyage_arcs", "cast_art", "cast", "indoor_scenes"]) {
  require("../data/" + source + ".js");
}
const byId = new Map(ONEPIECE_CHARACTERS.map(c => [c.key, c]));
const islands = new Set(ONEPIECE_ARCS.map(a => a.id));
const scenes = new Set();
const maps = new Set();
const perspectives = new Set();
const cast = new Set();
const pendingSceneArt = new Set();
const checked = new Set();
const artwork = file => {
  if (checked.has(file)) return;
  assert.ok(fs.existsSync(file), file);
  const buf = fs.readFileSync(file);
  if (file.endsWith(".webp")) {
    assert.equal(buf.toString("ascii", 0, 4), "RIFF", file);
    assert.equal(buf.toString("ascii", 8, 12), "WEBP", file);
  } else {
    assert.equal(buf.toString("ascii", 1, 4), "PNG", file);
    if (file.includes("fullbody/")) {
      assert.equal(buf[25], 6, file);
      assert.ok(buf.readUInt32BE(20) > 100, file);
    }
  }
  checked.add(file);
};
assert.equal(byId.size, ONEPIECE_CHARACTERS.length, "Duplicate character keys");
for (const c of byId.values()) {
  assert.ok(c.arcs.length, c.key);
  for (const id of c.arcs) assert.ok(islands.has(id), c.key + " " + id);
  artwork(c.png);
  if (c.earlyLook) artwork(c.earlyLook.png);
  if (c.portrait) artwork(c.portrait);
  for (const stage of c.evolutions) artwork(stage.png);
}
const rows = [];
const missing = [];
const previews = new Set();
function checkPreview(id) {
  const file = "assets/previews/" + id + ".webp";
  if (previews.has(file)) return;
  assert.equal(fs.readFileSync(file).toString("ascii", 8, 12), "WEBP", file);
  previews.add(file);
}
for (const saga of ONEPIECE_SAGAS) {
  const arcs = ONEPIECE_ARCS.filter(arc => arc.sagaId === saga.id);
  assert.ok(arcs.length, saga.id);
  for (const arc of arcs) {
    artwork("assets/islands/" + arc.id + ".webp");
    checkPreview(arc.id);
    const residents = ONEPIECE_CHARACTERS.filter(c => c.arcs.includes(arc.id));
    const pending = residents.filter(c => !c.fullBody);
    if (pending.length) {
      missing.push("<details>", `<summary>${arc.nameVi} · ${pending.length} hồ sơ</summary>`, "");
      for (const [label, group] of [
        ["Đã có chân dung", pending.filter(c => c.portrait)],
        ["Còn dùng hình chung", pending.filter(c => !c.portrait)],
      ]) {
        const names = group.filter(c => !c.key.startsWith("px_iii_")).map(c => c.originalName || c.name).sort();
        const units = group.length - names.length;
        if (units) names.push(`Pacifista Mark III (${units} đơn vị)`);
        if (names.length) missing.push(`**${label}** · ${names.join(", ")}`, "");
      }
      missing.push("</details>", "");
    }
    function checkPerson(key, allowPending = false) {
      const c = byId.get(key);
      assert.ok(residents.includes(c), arc.id + " " + key);
      if (allowPending && ["fishman_island", "elbaf", "thriller_bark"].includes(arc.id) && !c.fullBody) {
        // Arc maps render a named interactive marker for pending art.
        pendingSceneArt.add(key);
      } else {
        assert.ok(c.fullBody && c.evolutions.every(st => !st.png.includes("archetypes")), key);
      }
      cast.add(key);
    }
    arc.pirates.forEach(p => checkPerson(p.key));
    for (const building of arc.locations) {
      assert.ok(!scenes.has(building.id), building.id);
      scenes.add(building.id);
      assert.ok(building.cast?.length || (["fishman_island", "elbaf", "thriller_bark"].includes(arc.id) && building.laterCast?.length), building.id);
      assert.equal(new Set(building.cast).size, building.cast.length, building.id);
      building.cast.forEach(key => checkPerson(key, true));
      const profile = ONEPIECE_INDOORS.getIndoorProfile(building, arc);
      if (building.laterCast) {
        assert.equal(new Set(building.laterCast).size, building.laterCast.length, building.id);
        building.laterCast.forEach(key => checkPerson(key, true));
        assert.equal(building.laterCast.length, profile.laterPositions.length);
      }
      assert.match(profile.submapImage, arc.id === "fishman_island" ? /^assets\/submaps\/(?:submap_|fishman_)/ : /^assets\/submaps\/submap_/, building.id);
      // Regional maps share the artwork but must open on distinct landmarks.
      const view = profile.region ? profile.submapImage + "#" + profile.focus : profile.submapImage;
      assert.ok(!maps.has(view), "Duplicate map destination " + view);
      maps.add(view);
      if (profile.region) {
        assert.equal(profile.destinations[profile.focus], building.id);
        for (const id of [...profile.destinations, ...(building.links || [])]) {
          if (id) assert.ok(arc.locations.some(place => place.id === id), id);
        }
      }
      assert.ok(profile.rooms.length, building.id);
      if (profile.zones) assert.equal(profile.zones.length, profile.rooms.length, building.id);
      for (const [x, y] of profile.zones || []) {
        assert.ok(x >= 0 && x <= 10.5 && y >= 0 && y <= 10.5, building.id);
      }
      if (profile.image !== profile.submapImage) {
        assert.ok(!perspectives.has(profile.image), "Duplicate scene " + profile.image);
        perspectives.add(profile.image);
      }
      for (const [pin, floor] of Object.entries(ONEPIECE_INDOORS.PIN_INTERIORS[building.id] || {})) {
        assert.ok(profile.rooms[pin], building.id + " missing indoor entrance");
        for (const level of [floor, ...(floor.levels || [])]) {
          artwork(level.image);
          assert.ok(level.rooms.length, level.name);
          for (const [x, y, label] of level.rooms) {
            assert.ok(x > 0 && x < 100 && y > 0 && y < 100 && label, level.name);
          }
          for (const [key, [x, y]] of Object.entries(level.residents || {})) {
            assert.ok(building.cast.includes(key) || (["fishman_island", "elbaf", "thriller_bark"].includes(arc.id) && building.laterCast?.includes(key)), level.name + " unknown resident " + key);
            assert.ok(x > 0 && x < 100 && y > 0 && y < 100, level.name);
          }
        }
      }
      artwork(profile.image);
      artwork(profile.submapImage);
      checkPreview(path.basename(profile.submapImage, path.extname(profile.submapImage)));
      for (const [key, file] of Object.entries(profile.costumes || {})) {
        assert.ok(building.cast.includes(key), key);
        assert.equal(byId.get(key).earlyLook.png, file);
        artwork(file);
      }
      for (const [key, file] of Object.entries(profile.laterCostumes || {})) {
        assert.ok(building.laterCast?.includes(key), key);
        artwork(file);
      }
      if (profile.positions) assert.equal(building.cast.length, profile.positions.length);
    }
    rows.push([saga.nameVi, arc.nameVi, arc.locations.length, residents.length,
      residents.filter(c => c.fullBody).length, residents.filter(c => c.portrait).length,
      residents.filter(c => !c.fullBody && !c.portrait).length]);
  }
}
const count = test => ONEPIECE_CHARACTERS.filter(test).length;
const stats = {
  sagas: ONEPIECE_SAGAS.length, maps: islands.size, places: scenes.size, featured: cast.size, pendingSceneArt: pendingSceneArt.size,
  profiles: byId.size, full: count(c => c.fullBody), portraits: count(c => c.portrait),
  distinct: new Set(ONEPIECE_CHARACTERS.filter(c => c.fullBody).map(c => c.png)).size,
  common: count(c => !c.portrait && !c.fullBody), checked: checked.size, previews: previews.size,
};
console.log(stats);
if (process.argv.includes("--report")) {
  fs.writeFileSync("cast-audit.md", [
    "# Ảnh nhân vật theo bản đồ", "",
    `Đã kiểm tra ${stats.places} địa điểm trên ${stats.maps} bản đồ thuộc ${stats.sagas} saga. Trong ${stats.featured} hồ sơ được chọn cho các địa điểm và các vị trí chính trên đảo, ${stats.pendingSceneArt} hồ sơ còn chờ PNG riêng.`, "",
    `Trong ${stats.profiles} hồ sơ có ${stats.full} hồ sơ với ảnh toàn thân, ${stats.portraits} hồ sơ có chân dung và ${stats.common} hồ sơ còn dùng hình chung. Nhóm cuối gồm 50 đơn vị Pacifista Mark III cùng mẫu. Một hồ sơ có thể xuất hiện trên nhiều đảo.`, "",
    `Có ${stats.distinct} tệp ảnh toàn thân chính. Các hồ sơ trùng nhân vật dùng chung một ảnh. Số này không tính trang phục bổ sung và các giai đoạn khác. Ảnh mới là tranh minh họa tạo bằng AI, có thể khác nguyên tác. Kiểm tra tự động xác nhận liên kết và định dạng tệp, chưa xác minh ngoại hình từng nhân vật.`, "",
    "| Saga | Đảo | Địa điểm | Cư dân | Toàn thân | Chân dung | Hình chung |", "|---|---|---:|---:|---:|---:|---:|",
    ...rows.map(row => "| " + row.join(" | ") + " |"), "",
    "## Hồ sơ còn thiếu ảnh toàn thân theo đảo", "",
    ...missing,
    "Chạy `node onepiece/tools/cast-index.cjs` rồi `node onepiece/tools/audit-cast.cjs --report` để cập nhật sau khi thêm PNG vào `onepiece/assets/fullbody`.", "",
  ].join("\n"));
}
