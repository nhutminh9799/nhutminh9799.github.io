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
const cast = new Set();
const checked = new Set();
const artwork = file => {
  if (checked.has(file)) return;
  assert.ok(fs.existsSync(file), file);
  const png = fs.readFileSync(file);
  assert.equal(png.toString("ascii", 1, 4), "PNG", file);
  if (file.includes("fullbody/")) {
    assert.equal(png[25], 6, file);
    assert.ok(png.readUInt32BE(20) > 100, file);
  }
  checked.add(file);
};
assert.equal(byId.size, ONEPIECE_CHARACTERS.length, "Duplicate character keys");
for (const c of byId.values()) {
  assert.ok(c.arcs.length, c.key);
  for (const id of c.arcs) assert.ok(islands.has(id), c.key + " " + id);
  artwork(c.png);
  if (c.portrait) artwork(c.portrait);
  for (const stage of c.evolutions) artwork(stage.png);
}
const rows = [];
for (const saga of ONEPIECE_SAGAS) {
  const arcs = ONEPIECE_ARCS.filter(arc => arc.sagaId === saga.id);
  assert.ok(arcs.length, saga.id);
  for (const arc of arcs) {
    artwork("assets/islands/" + arc.id + ".png");
    const residents = ONEPIECE_CHARACTERS.filter(c => c.arcs.includes(arc.id));
    function checkPerson(key) {
      const c = byId.get(key);
      assert.ok(residents.includes(c), arc.id + " " + key);
      assert.ok(c.fullBody && c.evolutions.every(st => !st.png.includes("archetypes")), key);
      cast.add(key);
    }
    arc.pirates.forEach(p => checkPerson(p.key));
    for (const building of arc.buildings) {
      assert.ok(!scenes.has(building.id), building.id);
      scenes.add(building.id);
      assert.ok(building.cast?.length, building.id);
      assert.equal(new Set(building.cast).size, building.cast.length, building.id);
      building.cast.forEach(checkPerson);
      const profile = ONEPIECE_INDOORS.getIndoorProfile(building, arc);
      artwork(profile.image);
      artwork(profile.submapImage);
      for (const file of Object.values(profile.costumes || {})) artwork(file);
      if (profile.positions) assert.equal(building.cast.length, profile.positions.length);
    }
    rows.push([saga.nameVi, arc.nameVi, arc.buildings.length, residents.length,
      residents.filter(c => c.fullBody).length, residents.filter(c => c.portrait).length,
      residents.filter(c => !c.fullBody && !c.portrait).length]);
  }
}
const count = test => ONEPIECE_CHARACTERS.filter(test).length;
const stats = {
  sagas: ONEPIECE_SAGAS.length, maps: islands.size, places: scenes.size, featured: cast.size,
  profiles: byId.size, full: count(c => c.fullBody), portraits: count(c => c.portrait),
  common: count(c => !c.portrait && !c.fullBody), checked: checked.size,
};
console.log(stats);
if (process.argv.includes("--report")) {
  fs.writeFileSync("cast-audit.md", [
    "# Ảnh nhân vật theo bản đồ", "",
    `Đã kiểm tra ${stats.places} địa điểm trên ${stats.maps} bản đồ thuộc ${stats.sagas} saga. Cả ${stats.featured} hồ sơ được chọn cho các địa điểm và các vị trí chính trên đảo đều dùng PNG toàn thân.`, "",
    `Trong ${stats.profiles} hồ sơ có ${stats.full} hồ sơ với ảnh toàn thân riêng, ${stats.portraits} hồ sơ có chân dung và ${stats.common} hồ sơ còn dùng hình chung. Nhóm cuối gồm 50 đơn vị Pacifista Mark III cùng mẫu. Một hồ sơ có thể xuất hiện trên nhiều đảo. Ảnh mới là tranh minh họa tạo bằng AI, có thể khác nguyên tác.`, "",
    "| Saga | Đảo | Địa điểm | Cư dân | Toàn thân | Chân dung | Hình chung |", "|---|---|---:|---:|---:|---:|---:|",
    ...rows.map(row => "| " + row.join(" | ") + " |"), "",
    "Chạy `node onepiece/tools/cast-index.cjs` rồi `node onepiece/tools/audit-cast.cjs --report` để cập nhật sau khi thêm PNG vào `onepiece/assets/fullbody`.", "",
  ].join("\n"));
}
