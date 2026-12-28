/* ============================================================================
   ONE PIECE GRAND ATLAS — FULL APPLICATION CONTROLLER
   - 32 Ultra-HD 16:9 3D Islands + Spacious Residence Links
   - Character artwork and profiles
   - 30-Level Power Classification (EX+, EX, EX- ... F+, F, F-)
   - Dynamic Per-Character Aura Effects & 6-Axis Hexagonal Power Radar Chart
   ============================================================================ */

(function () {
  "use strict";

  const SAGAS = window.ONEPIECE_SAGAS || [];
  const ARCS = window.ONEPIECE_ARCS || [];
  const CHARS = window.ONEPIECE_CHARACTERS || [];
  const INDOORS = window.ONEPIECE_INDOORS || null;
  const DF_SYSTEMS = window.DEVIL_FRUIT_SYSTEMS || [];
  const DEVIL_FRUITS = window.ONEPIECE_DEVIL_FRUITS || [];
  const SUNNY_DATA = window.THOUSAND_SUNNY_DATA || null;
  const { WorldVoyage25D, Island25D, IndoorSubmap25D, FACTION_COLORS, resolveCharStageForArc, getTierStyle } = window.OnePieceMap25D;

  const TIER_GROUPS = [
    { id: "EX",  label: "EX",  title: "Thần Thoại · Đỉnh Cao Lịch Sử", color: "#fde047", glow: "rgba(253, 224, 71, 0.55)" },
    { id: "SSS", label: "SSS", title: "Tứ Hoàng · Đô Đốc · Huyền Thoại", color: "#f43f5e", glow: "rgba(244, 63, 94, 0.5)" },
    { id: "SS",  label: "SS",  title: "Chỉ Huy Tứ Hoàng YC1 · Thất Vũ Hải", color: "#c084fc", glow: "rgba(192, 132, 252, 0.48)" },
    { id: "S",   label: "S",   title: "Cán Bộ Chủ Chốt · SWORD · Cửu Hồng Bao", color: "#38bdf8", glow: "rgba(56, 189, 248, 0.45)" },
    { id: "A",   label: "A",   title: "Cao Thủ Tân Thế Giới · Đội Trưởng", color: "#34d399", glow: "rgba(52, 211, 153, 0.42)" },
    { id: "B",   label: "B",   title: "Thuyền Trưởng Đại Hải Trình", color: "#fb923c", glow: "rgba(251, 146, 60, 0.4)" },
    { id: "C",   label: "C",   title: "Chiến Binh Biển Xanh · Sĩ Quan", color: "#a3e635", glow: "rgba(163, 230, 53, 0.35)" },
    { id: "D",   label: "D",   title: "Hải Tặc & Binh Sĩ Phổ Thông", color: "#94a3b8", glow: "rgba(148, 163, 184, 0.32)" },
    { id: "E",   label: "E",   title: "Chiến Đấu Sơ Cấp · Thợ Thuyền", color: "#cbd5e1", glow: "rgba(203, 213, 225, 0.28)" },
    { id: "F",   label: "F",   title: "Thường Dân · Không Chiến Đấu", color: "#64748b", glow: "rgba(100, 116, 139, 0.25)" },
  ];
  const TIER_META = Object.fromEntries(TIER_GROUPS.map((t) => [t.id, t]));
  const SKY_SPRITE_SCALE = {
    su_c239_1422: 0.48,
    holy_c241_620: 1.22,
    fuza_c241_469: 1.18,
    pierre_c237_1130: 1.05,
    nola_c255_1067: 1.18,
    amazon_c238_28: 0.78,
    aisa_c249_15: 0.7,
  };
  const FISHMAN_SPRITE_SCALE = {
    ichika_c608_641: 0.55, nika_c608_1055: 0.55, sanka_c608_1310: 0.55,
    yonka_c608_1597: 0.55, yonka_two_c608_1598: 0.55, zururin_c621_1623: 0.65,
    pappag_c195_1109: 0.62, shirahoshi: 1.35, neptune_c611_1046: 1.25,
    hoe_c611_614: 1.25, surume_c604_1432: 1.2, wadatsumi_c606_1557: 1.3,
    underbite_c625_1516: 1.25, scales_c647_1323: 1.25, ankoro_c606_35: 1.2,
  };

  const FX_LABELS = {
    nika: "☀️ TRỐNG GIẢI PHÓNG NIKA",
    conqueror: "⚡ HAKI BÁ VƯƠNG",
    magma: "🌋 DUNG NHAM HỦY DIỆT",
    ice: "❄️ BĂNG GIÁ VĨNH CỬU",
    light: "✨ TỐC ĐỘ ÁNH SÁNG",
    darkness: "🌑 HỐ ĐEN BÓNG TỐI",
    dragon: "🐉 LONG UY THANH LONG",
    flame: "🔥 HỎA DIỄM / IFRIT",
    lightning: "⚡ LÔI ĐÌNH THIÊN LÔI",
    spirit: "👻 LINH HỒN / ÁC QUỶ",
    gravity: "🪐 TRỌNG LỰC VŨ TRỤ",
    sword: "⚔️ KIẾM KHÍ HẮC KIẾM",
    cyber: "🤖 CÔNG NGHỆ TƯƠNG LAI",
    giant: "🪓 UY LỰC KHỔNG LỒ ELBAF",
    holy: "👑 QUYỀN NĂNG THÁNH ĐỊA",
    ocean: "🌊 HẢI LƯU ĐẠI DƯƠNG",
    wind: "🌪️ BÃO TỐ CÁCH MẠNG",
    quake: "💥 CHẤN ĐỘNG HỦY DIỆT",
  };

  function rankModText(rank) {
    if (!rank) return "Bình thường";
    const base = rank.replace(/[+-]$/, "");
    if (rank.endsWith("+")) return `Hạng ${rank} · Cao nhất của bậc ${base}`;
    if (rank.endsWith("-")) return `Hạng ${rank} · Hơi nhỉnh / Cận bậc ${base}`;
    return `Hạng ${rank} · Chuẩn bình thường bậc ${base}`;
  }

  // =========================================================================
  // 0. 6-AXIS HEXAGONAL POWER RADAR SVG GENERATOR
  // =========================================================================
  const RADAR_AXES = ["Sức Mạnh", "Tốc Độ", "Haki", "DF/Kỹ Năng", "Chịu Đựng", "Trí Tuệ"];

  function buildHexRadarSVG(stats, rankGroup, size = 240) {
    const vals = Array.isArray(stats) && stats.length === 6 ? stats : [50, 50, 50, 50, 50, 50];
    const meta = TIER_META[rankGroup] || TIER_META.S;
    const col = meta.color;
    const vw = size + 56;
    const vh = size;
    const cx = vw / 2;
    const cy = vh / 2;
    const R = size * 0.31;

    const ptAt = (idx, frac) => {
      const ang = -Math.PI / 2 + (idx * Math.PI) / 3;
      return [cx + Math.cos(ang) * R * frac, cy + Math.sin(ang) * R * frac];
    };

    // Concentric hexagon grid rings
    const rings = [0.2, 0.4, 0.6, 0.8, 1.0].map((f) => {
      const pts = [0, 1, 2, 3, 4, 5].map((i) => ptAt(i, f).map((n) => n.toFixed(1)).join(",")).join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    }).join("");

    // Radial spokes
    const spokes = [0, 1, 2, 3, 4, 5].map((i) => {
      const [x, y] = ptAt(i, 1);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    }).join("");

    // Character data polygon
    const dataCoords = vals.map((v, i) => ptAt(i, Math.max(0.08, Math.min(1, v / 100))));
    const polyPts = dataCoords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

    // Glowing vertices
    const dots = dataCoords.map(([x, y]) =>
      `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="#ffffff" stroke="${col}" stroke-width="2"/>`
    ).join("");

    // Axis labels + numeric values
    const labels = RADAR_AXES.map((lbl, i) => {
      const [lx, ly] = ptAt(i, 1.24);
      const anchor = Math.abs(lx - cx) < 6 ? "middle" : lx > cx ? "start" : "end";
      const dy = ly < cy - 8 ? -4 : ly > cy + 8 ? 10 : 4;
      return `
        <text x="${lx.toFixed(1)}" y="${(ly + dy - 6).toFixed(1)}" text-anchor="${anchor}" fill="#e2e8f0" font-size="9.5" font-weight="700" font-family="Be Vietnam Pro, sans-serif">${lbl}</text>
        <text x="${lx.toFixed(1)}" y="${(ly + dy + 6).toFixed(1)}" text-anchor="${anchor}" fill="${col}" font-size="10" font-weight="800" font-family="Chakra Petch, sans-serif">${vals[i]}</text>
      `;
    }).join("");

    const gradId = `hexGrad_${rankGroup}_${Math.floor(Math.random() * 100000)}`;
    return `
      <svg viewBox="0 0 ${vw} ${vh}" width="100%" height="${vh}" style="max-width:${vw}px;overflow:visible" role="img" aria-label="Biểu đồ lục giác sức mạnh: ${RADAR_AXES.map((a, i) => `${a} ${vals[i]}`).join(", ")}">
        <defs>
          <radialGradient id="${gradId}" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="${col}" stop-opacity="0.58"/>
            <stop offset="100%" stop-color="${col}" stop-opacity="0.16"/>
          </radialGradient>
        </defs>
        ${rings}
        ${spokes}
        <polygon points="${polyPts}" fill="url(#${gradId})" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>
    `;
  }

  function buildMiniHexSVG(stats, rankGroup) {
    const vals = Array.isArray(stats) && stats.length === 6 ? stats : [50, 50, 50, 50, 50, 50];
    const col = (TIER_META[rankGroup] || TIER_META.S).color;
    const cx = 24, cy = 24, R = 19;
    const pt = (i, f) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 3;
      return `${(cx + Math.cos(a) * R * f).toFixed(1)},${(cy + Math.sin(a) * R * f).toFixed(1)}`;
    };
    const outer = [0, 1, 2, 3, 4, 5].map((i) => pt(i, 1)).join(" ");
    const data = vals.map((v, i) => pt(i, Math.max(0.12, v / 100))).join(" ");
    return `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" class="mini-hex-svg">
      <polygon points="${outer}" fill="rgba(15,23,42,0.7)" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <polygon points="${data}" fill="${col}" fill-opacity="0.42" stroke="${col}" stroke-width="1.6"/>
    </svg>`;
  }

  // Build quick lookup maps
  const charByKey = Object.create(null);
  const charsByArc = Object.create(null);
  for (const a of ARCS) charsByArc[a.id] = [];

  for (const c of CHARS) {
    charByKey[c.key] = c;
    const targetArcs = Array.isArray(c.arcs) && c.arcs.length ? c.arcs : [c.debutArc];
    for (const aid of targetArcs) {
      if (charsByArc[aid]) charsByArc[aid].push(c);
    }
  }

  const sagaById = Object.create(null);
  for (const s of SAGAS) sagaById[s.id] = s;
  const evoFeaturedChars = CHARS.filter((c) => c.hasCustomEvo || c.role === "MAIN" || c.role === "FEATURED").slice(0, 24);

  let currentArcId = ARCS[0]?.id || "romance_dawn";
  let activeSagaFilter = "all";
  let autoVoyageTimer = null;
  let currentSpotlightKey = "luffy";
  let currentSpotlightStageIdx = 0;

  let filteredChars = CHARS.slice();
  let visibleCharLimit = 60;
  let islandResidentLimit = 18;
  let islandResidentQuery = "";
  let activeModalChar = null;
  let powerSurgeOn = true;

  const navTabs = document.querySelectorAll(".nav-tab");
  const viewSections = {
    voyage: document.getElementById("view-voyage"),
    evolutions: document.getElementById("view-evolutions"),
    characters: document.getElementById("view-characters"),
    tierlist: document.getElementById("view-tierlist"),
    devilfruits: document.getElementById("view-devilfruits"),
    sunny: document.getElementById("view-sunny"),
  };

  document.getElementById("navArcCount").textContent = `${ARCS.length} Đảo 3D`;
  document.getElementById("navEvoCount").textContent = `${evoFeaturedChars.length}`;
  document.getElementById("navCharCount").textContent = CHARS.length.toLocaleString("vi-VN");
  document.getElementById("totalCharNum").textContent = CHARS.length.toLocaleString("vi-VN");
  const navFruitCountEl = document.getElementById("navFruitCount");
  if (navFruitCountEl) navFruitCountEl.textContent = `${DEVIL_FRUITS.length} Trái`;
  document.body.classList.add("power-surge-on");

  // =========================================================================
  // 1. TAB NAVIGATION
  // =========================================================================
  function switchView(viewName) {
    navTabs.forEach((tab) => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    for (const [k, el] of Object.entries(viewSections)) {
      if (!el) continue;
      const show = k === viewName;
      el.hidden = !show;
      el.classList.toggle("is-active", show);
    }
    const titles = {
      voyage: "Bản Đồ Đảo 3D & Chỗ Sinh Sống (Tập 1 → Elbaf) | One Piece Grand Atlas",
      evolutions: "Giai Đoạn Tiến Hóa Nhân Vật Full-Body PNG | One Piece Grand Atlas",
      characters: `Toàn Bộ ${CHARS.length} Nhân Vật One Piece Canon PNG | One Piece Grand Atlas`,
      tierlist: "Bảng Xếp Hạng Sức Mạnh EX+ → F− | One Piece Grand Atlas",
      devilfruits: `Hệ Thống Trái Ác Quỷ (${DEVIL_FRUITS.length} Trái Canon · 100% PNG Độc Bản) | One Piece Grand Atlas`,
      sunny: "Nội Thất 12 Phòng Tàu Thousand Sunny & Chức Năng | One Piece Grand Atlas",
    };
    document.title = titles[viewName] || document.title;

    if (viewName !== "voyage" && autoVoyageTimer) btnAuto.click();
    if (viewName === "voyage") {
      requestAnimationFrame(() => {
        worldMap.resize();
        islandMap.resize();
      });
    } else if (viewName === "tierlist") {
      renderTierList();
    } else if (viewName === "devilfruits") {
      renderDevilFruitsView();
    } else if (viewName === "sunny") {
      renderSunnyView();
    }
  }

  navTabs.forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));

  // =========================================================================
  // 2. 3D ISLAND & GRAND VOYAGE MAPS
  // =========================================================================
  const calloutEl = document.getElementById("isoCallout");
  const calloutTag = document.getElementById("calloutTag");
  const calloutTitle = document.getElementById("calloutTitle");
  const calloutDesc = document.getElementById("calloutDesc");

  const worldMap = new WorldVoyage25D(
    document.getElementById("worldMapCanvas"),
    ARCS,
    SAGAS,
    { onSelectArc: (arcId) => selectArc(arcId) }
  );

  const islandMap = new Island25D(
    document.getElementById("islandMapCanvas"),
    charByKey,
    {
      onHover: (hit) => {
        if (!hit) {
          calloutEl.hidden = true;
          return;
        }
        calloutEl.hidden = false;
        if (hit.kind === "building") {
          calloutTag.textContent = `🏛️ ${hit.data.village || "ĐỊA ĐIỂM NỔI TIẾNG"}`;
          calloutTitle.textContent = hit.data.name;
          calloutDesc.textContent = `${hit.data.desc}`;
        } else if (hit.kind === "pirate") {
          const ch = charByKey[hit.data.key];
          const rk = hit.data.rank || (ch ? ch.rank : "S");
          const stageTxt = hit.data.stageLabel ? ` · ${hit.data.stageLabel}` : "";
          calloutTag.textContent = `🏆 Hạng ${rk} (Thời Điểm Arc Này)${stageTxt}`;
          calloutTitle.textContent = `${hit.data.name} (${hit.data.bounty})`;
          calloutDesc.textContent = `🏠 ${hit.data.homePlace || "Trên đảo này"} — “${hit.data.quote}”`;
        }
      },
      onSelectBuilding: (b) => {
        calloutEl.hidden = false;
        calloutTag.textContent = `🏛️ ${b.village || "ĐỊA ĐIỂM 3D"}`;
        calloutTitle.textContent = b.name;
        calloutDesc.textContent = b.desc;
        if (b.id === "sunny_coated") {
          switchView("sunny");
          return;
        }
        const arc = ARCS.find((a) => a.id === currentArcId);
        enterLandmark(b, arc);
      },
      onSelectPirate: (p) => {
        const ch = charByKey[p.key];
        if (ch) openCharModal(ch, typeof p.stageIdx === "number" ? p.stageIdx : undefined,
          ["thriller_bark", "romance_dawn"].includes(currentArcId) || window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key] ? p.png : null);
      },
      onZoomChange: (z) => {
        const pct = Math.round(z * 100);
        const sl = document.getElementById("islandZoomSlider");
        const bd = document.getElementById("islandZoomPct");
        if (sl) sl.value = String(pct);
        if (bd) bd.textContent = `${pct}%`;
      },
    }
  );

  document.getElementById("btnRotLeft").addEventListener("click", () => islandMap.rotateCamera(-1));
  document.getElementById("btnRotRight").addEventListener("click", () => islandMap.rotateCamera(1));
  document.getElementById("btnZoomIn").addEventListener("click", () => islandMap.setZoom(islandMap.targetZoom + 0.3));
  document.getElementById("btnZoomOut").addEventListener("click", () => islandMap.setZoom(islandMap.targetZoom - 0.3));
  document.getElementById("btnResetCam").addEventListener("click", () => islandMap.resetCamera());
  document.getElementById("islandZoomSlider")?.addEventListener("input", (e) => {
    islandMap.setZoom(Number(e.target.value) / 100);
  });
  const btnWheelZoom = document.getElementById("btnToggleWheelZoom");
  btnWheelZoom?.addEventListener("click", () => {
    islandMap.wheelZoomEnabled = !islandMap.wheelZoomEnabled;
    btnWheelZoom.classList.toggle("is-on", islandMap.wheelZoomEnabled);
    btnWheelZoom.setAttribute("aria-pressed", String(islandMap.wheelZoomEnabled));
  });

  const btnPirates = document.getElementById("btnTogglePirates");
  document.querySelector(".iso-legend").hidden = true;
  btnPirates.addEventListener("click", () => {
    islandMap.showPirates = !islandMap.showPirates;
    document.querySelector(".iso-legend").hidden = !islandMap.showPirates;
    btnPirates.classList.toggle("is-on", islandMap.showPirates);
    btnPirates.setAttribute("aria-pressed", String(islandMap.showPirates));
  });

  const btnHomes = document.getElementById("btnToggleHomes");
  btnHomes.addEventListener("click", () => {
    if (!islandMap.showPirates) btnPirates.click();
    islandMap.showHomes = !islandMap.showHomes;
    btnHomes.classList.toggle("is-on", islandMap.showHomes);
    btnHomes.setAttribute("aria-pressed", String(islandMap.showHomes));
  });

  const btnDense = document.getElementById("btnToggleDense");
  const CROWD_CYCLE = ["medium", "all", "normal"];
  const CROWD_LABELS = {
    normal: "Mật độ vừa",
    medium: "Mật độ cao",
    all: "Toàn bộ cư dân",
  };
  btnDense.addEventListener("click", () => {
    const idx = CROWD_CYCLE.indexOf(islandMap.crowdMode);
    const next = CROWD_CYCLE[(idx + 1) % CROWD_CYCLE.length];
    if (!islandMap.showPirates) btnPirates.click();
    islandMap.setCrowdMode(next);
    btnDense.textContent = CROWD_LABELS[next];
    btnDense.classList.toggle("is-on", next !== "normal");
    btnDense.setAttribute("aria-pressed", String(next !== "normal"));
  });

  const btnVillages = document.getElementById("btnToggleVillages");
  btnVillages.addEventListener("click", () => {
    islandMap.showVillages = !islandMap.showVillages;
    btnVillages.classList.toggle("is-on", islandMap.showVillages);
    btnVillages.setAttribute("aria-pressed", String(islandMap.showVillages));
  });

  const btnNight = document.getElementById("btnToggleNight");
  btnNight.addEventListener("click", () => {
    islandMap.nightMode = !islandMap.nightMode;
    btnNight.classList.toggle("is-on", islandMap.nightMode);
    btnNight.setAttribute("aria-pressed", String(islandMap.nightMode));
  });

  // =========================================================================
  // 3. SAGA BAR, 32-ARC RAIL & ISLAND RESIDENTS DIRECTORY
  // =========================================================================
  const resSearchInput = document.getElementById("islandResidentSearch");
  const btnShowMoreRes = document.getElementById("btnShowMoreResidents");

  const sagaSelect = document.getElementById("sagaBar");
  sagaSelect.add(new Option("Tất cả saga", "all"));
  for (const saga of SAGAS) sagaSelect.add(new Option(saga.nameVi, saga.id));
  sagaSelect.addEventListener("change", () => {
    activeSagaFilter = sagaSelect.value;
    const first = ARCS.find(a => a.sagaId === activeSagaFilter);
    if (first) selectArc(first.id);
    else renderArcRail();
  });

  for (const id of ["worldToggle", "layerToggle"]) {
    const toggle = document.getElementById(id);
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
      if (id === "worldToggle") worldMap.resize();
    });
  }
  const pins = document.getElementById("btnTogglePins");
  pins.addEventListener("click", () => {
    islandMap.showPins = !islandMap.showPins;
    pins.classList.toggle("is-on", islandMap.showPins);
    pins.setAttribute("aria-pressed", String(islandMap.showPins));
    calloutEl.hidden = true;
  });

  const panelTabs = document.querySelectorAll(".island-tabs button");
  for (const tab of panelTabs) {
    tab.addEventListener("click", () => {
      for (const other of panelTabs) {
        other.setAttribute("aria-pressed", String(other === tab));
        document.getElementById(other.getAttribute("aria-controls")).hidden = other !== tab;
      }
    });
  }

  function locateResident(key) {
    const arc = ARCS.find(a => a.id === currentArcId);
    if (["fishman_island", "elbaf", "thriller_bark"].includes(arc?.id)) {
      const locations = arc.locations;
      const priority = arc.id === "thriller_bark"
        ? ["hogback_lab", "perona_room", "dead_forest", "graveyard_huts", "ryuma_tower", "perona_garden", "thriller_mansion", "mast_castle", "tb_escape_ship", "tb_former_ship"]
        : arc.id === "elbaf"
        ? ["walrus_school", "owl_library", "sheeps_house", "land_of_gods", "land_of_gods_yggdrasil", "loki_chains", "aurust_castle", "western_village_b", "yggdrasil_tree"]
        : ["gyoverly_hills", "johns_candies", "mermaid_cove", "coral_village", "fishman_candy_factory", "sea_forest", "fishman_district", "noah_ark", "ryugu_palace", "gyoncorde_plaza"];
      const place = priority.map(id => locations.find(location => location.id === id))
        .find(location => location?.cast.includes(key));
      const historical = locations.find(location => location.laterCast?.includes(key));
      if (place || historical) {
        openLandmarkModal(place || historical, arc, place ? "early" : "later");
        setSubmapLayer("actors");
        submap25D.focusOnActor(key);
      } else {
        const ch = charByKey[key];
        if (ch) {
          const era = resolveCharStageForArc?.(ch, arc.order);
          openCharModal(ch, era?.stageIdx,
            ["thriller_bark", "romance_dawn"].includes(arc.id) || window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key] ? era?.png : null);
        }
      }
      return;
    }
    if (arc?.archipelago) {
      const entry = arc.archipelago.find(i => i.minister === key) ||
        arc.archipelagoExtras.find(i => i.id === "germa_kingdom" && key !== "sanji" && i.cast.includes(key));
      const place = arc.locations.find(b => b.id === entry?.id) ||
        arc.locations.find(b => b.cast.includes(key) && !arc.buildings.includes(b));
      if (place) {
        enterLandmark(place, arc);
        return;
      }
      if (entry) {
        tottoSearch.value = entry.name;
        renderTottoLand(arc);
        renderTottoDetails(entry, arc);
        tottoDialog.showModal();
        return;
      }
    }
    if (!islandMap.showPirates) btnPirates.click();
    islandMap.focusOnResident(key);
    islandMap.canvas.scrollIntoView({ block: "nearest" });
  }

  function renderArcRail() {
    const rail = document.getElementById("arcRail");
    rail.innerHTML = "";
    const list = activeSagaFilter === "all" ? ARCS : ARCS.filter((a) => a.sagaId === activeSagaFilter);

    for (const arc of list) {
      const saga = sagaById[arc.sagaId];

      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `arc-chip ${arc.id === currentArcId ? "is-active" : ""} ${arc.id === "elbaf" ? "is-elbaf" : ""}`;
      btn.style.setProperty("--arc-col", saga ? saga.color : "#fbbf24");
      btn.innerHTML = `
        <img loading="lazy" src="assets/previews/${arc.id}.webp${arc.mapVersion ? "?v=" + arc.mapVersion : ""}" alt="">
        <span class="arc-chip-num">${String(arc.order).padStart(2, "0")}</span>
        <strong class="arc-chip-title">${arc.name}</strong>
      `;
      btn.setAttribute("aria-pressed", String(arc.id === currentArcId));
      btn.addEventListener("click", () => selectArc(arc.id));
      li.appendChild(btn);
      rail.appendChild(li);
    }
    const active = rail.querySelector(".is-active");
    if (active) rail.scrollLeft = active.offsetLeft - (rail.clientWidth - active.offsetWidth) / 2;
  }

  function renderIslandResidentList(arc) {
    const pList = document.getElementById("mapPirateList");
    pList.innerHTML = "";

    const seen = new Set();
    const combined = [];
    for (const p of arc.pirates || []) {
      const ch = charByKey[p.key];
      if (!ch || seen.has(ch.key)) continue;
      seen.add(ch.key);
      combined.push({ ch, role: p.role });
    }
    const locals = (charsByArc[arc.id] || []).slice().sort((a,b) =>
      Number(b.fullBody) - Number(a.fullBody) || Number(!!b.portrait) - Number(!!a.portrait));
    for (const ch of locals) {
      if (seen.has(ch.key)) continue;
      seen.add(ch.key);
      combined.push({ ch, role: ch.epithet });
    }

    const q = islandResidentQuery.trim().toLowerCase();
    const filtered = q
      ? combined.filter(({ ch }) => `${ch.name} ${ch.homePlace} ${ch.rank} ${ch.factionVi}`.toLowerCase().includes(q))
      : combined;

    document.getElementById("mapPirateCount").textContent = `${filtered.length}`;

    const slice = filtered.slice(0, islandResidentLimit);
    const frag = document.createDocumentFragment();
    const arcOrder = arc.order || 1;
    for (const item of slice) {
      const ch = item.ch;
      const era = resolveCharStageForArc ? resolveCharStageForArc(ch, arcOrder) : null;
      const col = FACTION_COLORS[ch.faction] || "#fbbf24";
      const eraRank = (era && era.rank) || ch.rank;
      const eraGroup = (era && era.rankGroup) || ch.rankGroup;
      const eraPng = (era && era.png) || ch.png;
      const eraOvr = (era && era.powerScore) || ch.powerScore;
      const eraBounty = (era && era.bounty) || ch.bounty;
      const eraIdx = era ? era.stageIdx : undefined;
      const tMeta = TIER_META[eraGroup] || TIER_META.C;
      const li = document.createElement("li");
      li.className = "resident-row";
      li.style.setProperty("--fac", col);
      li.innerHTML = `
        <button type="button" class="map-pirate-btn" data-action="info">
          <img src="${ch.portrait || eraPng}?v=10" alt="${ch.name}" width="48" height="58" loading="lazy">
          <span class="mp-info">
            <span class="mp-name-line">
              <strong>${ch.name}</strong>
              <span class="rank-pill rank-${eraGroup}" style="--rc:${tMeta.color}">${eraRank}</span>
            </span>
            <span class="mp-home">🏠 ${ch.homePlace || arc.nameVi}</span>
            <span class="mp-bounty">OVR ${eraOvr} · ${eraBounty}</span>
          </span>
        </button>
        <button type="button" class="btn-locate-pin" data-action="locate" aria-label="Tìm vị trí nhà của ${ch.name} trên bản đồ 3D">📍</button>
      `;
      if (["fishman_island", "elbaf", "thriller_bark"].includes(arc.id) && !ch.fullBody && !ch.portrait) {
        const pending = document.createElement("span");
        pending.className = "lm-art-pending";
        pending.textContent = "?";
        pending.title = "Chưa có PNG riêng";
        li.querySelector("img").replaceWith(pending);
      }
      li.querySelector('[data-action="info"]').addEventListener("click", () => openCharModal(ch, eraIdx,
        ["thriller_bark", "romance_dawn"].includes(arc.id) || window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key] ? eraPng : null));
      li.querySelector('[data-action="locate"]').addEventListener("click", () => {
        locateResident(ch.key);
        calloutEl.hidden = false;
        calloutTag.textContent = `🏆 Hạng ${eraRank} (Thời Điểm Arc Này) · 🏠 CHỖ SINH SỐNG`;
        calloutTitle.textContent = `${ch.name} — ${ch.homePlace || arc.nameVi}`;
        calloutDesc.textContent = `Đã phóng bản đồ 3D tới khu vực sinh sống của ${ch.name} (${era ? era.stageLabel : ch.epithet}).`;
      });
      frag.appendChild(li);
    }
    pList.appendChild(frag);

    const remaining = filtered.length - islandResidentLimit;
    btnShowMoreRes.hidden = remaining <= 0;
    if (remaining > 0) {
      btnShowMoreRes.textContent = `Xem thêm cư dân trên đảo này (còn ${remaining} nhân vật)`;
    }
  }

  resSearchInput.addEventListener("input", () => {
    islandResidentQuery = resSearchInput.value;
    islandResidentLimit = 24;
    const arc = ARCS.find((a) => a.id === currentArcId);
    if (arc) renderIslandResidentList(arc);
  });

  btnShowMoreRes.addEventListener("click", () => {
    islandResidentLimit += 36;
    const arc = ARCS.find((a) => a.id === currentArcId);
    if (arc) renderIslandResidentList(arc);
  });

  // Keep the atlas uncluttered on first visit without changing other islands' layer settings.
  let skyResidents = false;
  let otherResidents = true;
  const tottoDialog = document.getElementById("tottoLandDialog");
  const tottoSearch = document.getElementById("tottoSearch");
  const tottoGrid = document.getElementById("tottoIslandGrid");
  const tottoDetails = document.getElementById("tottoIslandDetails");
  const tottoButton = document.getElementById("btnTottoLand");
  const searchKey = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

  function renderTottoLand(arc) {
    const [capital, cacao, ...outerIslands] = arc.archipelago;
    const germa = arc.archipelagoExtras.find(i => i.id === "germa_kingdom");
    const entries = [capital, cacao, germa, ...outerIslands,
      ...arc.archipelagoExtras.filter(i => i.id !== "germa_kingdom")];
    const filter = searchKey(tottoSearch.value.trim());
    tottoGrid.replaceChildren();
    tottoGrid.hidden = false;
    tottoDetails.hidden = true;
    let visibleCount = 0;
    for (const entry of entries) {
      const place = arc.locations.find(b => b.id === entry.id);
      const minister = charByKey[entry.minister];
      const label = minister?.originalName || minister?.name || "";
      const residentNames = (entry.cast || []).map(key => charByKey[key]?.name || "").join(" ");
      if (!searchKey([entry.name, entry.town, label, residentNames].join(" ")).includes(filter)) continue;
      visibleCount++;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "totto-tile";
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      if (place) {
        const map = INDOORS.getIndoorProfile(place, arc).submapImage;
        img.src = entry.central ? "assets/previews/whole_cake.webp" : map.replace("assets/submaps/", "assets/previews/");
      } else {
        const person = minister || charByKey[entry.cast?.[0]];
        if (person?.fullBody) {
          img.src = person.png;
          img.className = "totto-resident-thumb";
        } else img.hidden = true;
      }
      const info = document.createElement("span");
      info.className = "totto-tile-info";
      const title = document.createElement("strong");
      title.textContent = entry.name;
      const town = document.createElement("small");
      town.textContent = entry.town;
      const resident = document.createElement("small");
      resident.textContent = entry.ministerLabel || label || ((entry.cast?.length || place?.cast?.length || 0) + " nhân vật");
      info.append(title, town, resident);
      if (!place) {
        const pending = document.createElement("small");
        pending.className = "totto-pending";
        pending.textContent = "Chưa có ảnh submap · Xem hồ sơ";
        info.appendChild(pending);
      }
      button.append(img, info);
      button.addEventListener("click", () => {
        if (place) {
          tottoDialog.close();
          enterLandmark(place, arc);
        } else renderTottoDetails(entry, arc);
      });
      tottoGrid.appendChild(button);
    }
    document.getElementById("tottoResultCount").textContent = visibleCount + " địa điểm";
  }

  function renderTottoDetails(entry, arc) {
    tottoGrid.hidden = true;
    tottoDetails.hidden = false;
    tottoDetails.replaceChildren();
    const back = document.createElement("button");
    back.className = "ctrl-btn";
    back.type = "button";
    back.textContent = "← Danh sách đảo";
    back.addEventListener("click", () => renderTottoLand(arc));
    const title = document.createElement("h3");
    title.textContent = entry.name;
    const description = document.createElement("p");
    description.textContent = entry.desc || entry.town;
    const status = document.createElement("p");
    status.className = "totto-pending";
    status.textContent = "Ảnh submap đang được hoàn thiện.";
    const residents = document.createElement("div");
    residents.className = "totto-roster";
    for (const key of entry.cast || [entry.minister]) {
      const ch = charByKey[key];
      if (!ch) continue;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "totto-res-card";
      const era = resolveCharStageForArc?.(ch, arc.order);
      const tier = era?.rankGroup || ch.rankGroup;
      const tierColor = (TIER_META[tier] || TIER_META.C).color;
      card.style.setProperty("--rc", tierColor);
      const rank = document.createElement("span");
      rank.className = "lm-res-rank rank-" + tier;
      rank.textContent = era?.rank || ch.rank;
      const art = document.createElement("img");
      if (ch.fullBody || ch.portrait) art.src = ch.portrait || era?.png || ch.png;
      else art.hidden = true;
      art.alt = "";
      const name = document.createElement("strong");
      name.textContent = ch.originalName || ch.name;
      card.append(rank, art, name);
      card.addEventListener("click", () => {
        tottoDialog.close();
        openCharModal(ch, era?.stageIdx);
      });
      residents.appendChild(card);
    }
    tottoDetails.append(back, title, description, status, residents);
  }

  tottoButton.addEventListener("click", () => {
    const arc = ARCS.find(a => a.id === currentArcId);
    if (!arc?.archipelago) return;
    tottoSearch.value = "";
    renderTottoLand(arc);
    tottoDialog.showModal();
  });
  tottoSearch.addEventListener("input", () => {
    const arc = ARCS.find(a => a.id === currentArcId);
    if (arc?.archipelago) renderTottoLand(arc);
  });

  function selectArc(arcId) {
    const arc = ARCS.find((a) => a.id === arcId);
    if (!arc) return;
    if (currentArcId === "skypiea") skyResidents = islandMap.showPirates;
    else otherResidents = islandMap.showPirates;
    const showResidents = arc.id === "skypiea" ? skyResidents : otherResidents;
    if (islandMap.showPirates !== showResidents) btnPirates.click();
    currentArcId = arc.id;
    tottoButton.hidden = !arc.archipelago;
    if (activeSagaFilter !== "all" && activeSagaFilter !== arc.sagaId) {
      activeSagaFilter = "all";
      sagaSelect.value = "all";
    }
    islandResidentLimit = 18;
    islandResidentQuery = "";
    resSearchInput.value = "";

    const arcResidents = charsByArc[arc.id] || [];
    panelTabs[0].click();
    worldMap.setSelectedArc(arc.id);
    islandMap.loadArc(arc, arcResidents);
    calloutEl.hidden = true;

    document.getElementById("arcStepBadge").textContent = `${arc.order} / ${ARCS.length}`;
    document.getElementById("isoArcOrder").textContent = `${arc.sea}`;
    document.getElementById("isoArcTitle").textContent = arc.nameVi;
    document.getElementById("isoArcMeta").textContent = [arc.chapters, arc.episodes].filter(Boolean).join(" · ");
    document.getElementById("arcBountyText").textContent = arc.bountyUpdate;
    document.getElementById("arcSummary").textContent = arc.summary;

    const vList = document.getElementById("villageList");
    vList.innerHTML = "";
    document.getElementById("villageCount").textContent = String((arc.villages || []).length);
    for (const v of arc.villages || []) {
      const li = document.createElement("li");
      li.className = "village-item";
      const vBtn = document.createElement("button");
      vBtn.type = "button";
      vBtn.className = "village-item-btn";
      vBtn.innerHTML = `<strong>🏘️ ${v.name}</strong><p>${v.desc}</p>`;
      vBtn.addEventListener("click", () => {
        const blds = arc.buildings || [];
        if (blds.length) {
          let bestB = blds[0], bestD = Infinity;
          for (const bb of blds) {
            const d = Math.hypot((bb.gx || 0) - (v.gx || 0), (bb.gy || 0) - (v.gy || 0));
            if (d < bestD) { bestD = d; bestB = bb; }
          }
          if (bestB.id === "sunny_coated") {
            switchView("sunny");
            return;
          }
          openLandmarkModal(bestB, arc);
        }
      });
      li.appendChild(vBtn);
      vList.appendChild(li);
    }

    const bList = document.getElementById("buildingList");

    bList.innerHTML = "";
    bList.scrollTop = 0;
    const visiblePlaces = arc.archipelago || ["fishman_island", "elbaf", "thriller_bark"].includes(arc.id) ? arc.locations : arc.buildings;
    document.getElementById("buildingCount").textContent = String(visiblePlaces.length);
    for (const b of visiblePlaces) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "building-btn";
      const preview = INDOORS.getIndoorProfile(b, arc).submapImage
        .replace(/^assets\/(submaps|indoors|sunny)\//, "assets/previews/").replace(/\.(png|webp)$/, ".webp") + "?v=12";
      btn.innerHTML = `
        <img src="${preview}" alt="" loading="lazy" width="80" height="54">
        <span class="place-index">${bList.childElementCount + 1}</span>
        <span class="b-info">
          <strong>${b.name.split("(")[0].trim()}</strong>
          <small>${b.village || arc.nameVi}</small>
        </span>
        <span aria-hidden="true">›</span>
      `;
      btn.addEventListener("mouseenter", () => { islandMap.previewId = b.id; });
      btn.addEventListener("mouseleave", () => { islandMap.previewId = null; });
      const enterSubmap = () => {
        islandMap.selectedItem = { kind: "building", data: b };
        calloutEl.hidden = false;
        calloutTag.textContent = `🏛️ ${b.village}`;
        calloutTitle.textContent = b.name;
        calloutDesc.textContent = b.desc;
        enterLandmark(b, arc);
      };
      btn.addEventListener("click", enterSubmap);
      li.appendChild(btn);
      bList.appendChild(li);

    }

    renderIslandResidentList(arc);
    renderArcRail();
  }

  document.getElementById("btnPrevArc").addEventListener("click", () => {
    const idx = ARCS.findIndex((a) => a.id === currentArcId);
    selectArc(ARCS[(idx - 1 + ARCS.length) % ARCS.length].id);
  });
  document.getElementById("btnNextArc").addEventListener("click", () => {
    const idx = ARCS.findIndex((a) => a.id === currentArcId);
    selectArc(ARCS[(idx + 1) % ARCS.length].id);
  });
  document.getElementById("btnJumpElbaf").addEventListener("click", () => {
    activeSagaFilter = "all";
    sagaSelect.value = activeSagaFilter;
    selectArc("elbaf");
  });
  document.getElementById("btnJumpPostElbaf")?.addEventListener("click", () => {
    activeSagaFilter = "final_horizon";
    sagaSelect.value = activeSagaFilter;
    selectArc("lodestar");
  });

  const btnAuto = document.getElementById("btnAutoVoyage");
  const autoLbl = document.getElementById("autoVoyageLabel");
  btnAuto.addEventListener("click", () => {
    if (autoVoyageTimer) {
      clearInterval(autoVoyageTimer);
      autoVoyageTimer = null;
      autoLbl.textContent = "▶ Tự chạy";
      btnAuto.classList.remove("is-running");
      return;
    }
    if (currentArcId === ARCS.at(-1).id) selectArc(ARCS[0].id);
    btnAuto.classList.add("is-running");
    autoLbl.textContent = "Ⅱ Tạm dừng";
    autoVoyageTimer = setInterval(() => {
      const idx = ARCS.findIndex((a) => a.id === currentArcId);
      if (idx >= ARCS.length - 1) {
        clearInterval(autoVoyageTimer);
        autoVoyageTimer = null;
        autoLbl.textContent = "▶ Chạy lại";
        btnAuto.classList.remove("is-running");
        return;
      }
      selectArc(ARCS[idx + 1].id);
    }, 2800);
  });

  // =========================================================================
  // 4. VIEW 2: MULTI-STAGE EVOLUTION PNG STUDIO (+ LIVE HEX RADAR + AURA FX)
  // =========================================================================
  function renderEvolutionView() {
    const selBar = document.getElementById("evoSelectorBar");
    selBar.innerHTML = "";
    for (const ch of evoFeaturedChars) {
      const tMeta = TIER_META[ch.rankGroup] || TIER_META.S;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `evo-char-pill ${ch.key === currentSpotlightKey ? "is-active" : ""}`;
      btn.innerHTML = `
        <img src="${ch.portrait || ch.png}?v=10" alt="" width="34" height="38" loading="lazy">
        <span>${ch.name.split("(")[0].trim()}</span>
        <span class="rank-pill rank-${ch.rankGroup}" style="--rc:${tMeta.color}">${ch.rank}</span>
      `;
      btn.addEventListener("click", () => {
        currentSpotlightKey = ch.key;
        currentSpotlightStageIdx = ch.evolutions.length - 1;
        renderEvolutionView();
      });
      selBar.appendChild(btn);
    }

    const ch = charByKey[currentSpotlightKey] || evoFeaturedChars[0];
    if (!ch) return;
    if (currentSpotlightStageIdx >= ch.evolutions.length) currentSpotlightStageIdx = 0;
    const activeStage = ch.evolutions[currentSpotlightStageIdx];
    const stageRank = activeStage.rank || ch.rank;
    const stageGroup = stageRank.replace(/[+-]$/, "");
    const stageStats = activeStage.stats || ch.stats;
    const stageOvr = Math.round(stageStats.reduce((a, b) => a + b, 0) / 6);
    const tMeta = TIER_META[stageGroup] || TIER_META.S;

    const body = document.getElementById("evoStageBody");
    const evoUlt = window.OnePieceSkillVFX ? window.OnePieceSkillVFX.getUltimateSkill(ch, activeStage) : null;
    body.innerHTML = `
      <div class="evo-hero-visual aura-box" id="evoHeroVisual" data-fx="${ch.fx}" data-rank="${stageGroup}" style="--aura:${evoUlt ? evoUlt.palette.primary : tMeta.color}">
        <div class="png-checker" aria-hidden="true"></div>
        <div class="aura-layer aura-ring" aria-hidden="true"></div>
        <div class="aura-layer aura-sparks" aria-hidden="true"></div>
        <canvas id="evoSkillCanvas" class="skill-vfx-canvas" aria-hidden="true"></canvas>
        <img src="${activeStage.png}?v=10" alt="${ch.name} - ${activeStage.stage}" width="360" height="400" class="evo-hero-img">
        <span class="rank-badge-lg rank-${stageGroup}" style="--rc:${tMeta.color}">${stageRank}</span>
        <span class="png-badge">${evoUlt ? evoUlt.palette.label : (FX_LABELS[ch.fx] || "FULL-BODY PNG")}</span>
        ${evoUlt ? `<div class="skill-cutin-banner" id="evoSkillBanner"><span class="skill-cutin-kicker">TUYỆT KỸ</span><strong>${evoUlt.name}</strong></div>` : ""}
      </div>
      <div class="evo-hero-details">
        <div class="evo-top-split">
          <div>
            <span class="modal-faction-pill" style="--fac:${tMeta.color}">${ch.factionVi} · ${rankModText(stageRank)}</span>
            <h3>${ch.name}</h3>
            <p class="evo-stage-title">${activeStage.stage}</p>
            <div class="evo-meta-row">
              <span><strong>🏠 Chỗ ở:</strong> ${ch.homePlace}</span>
              <span><strong>Truy nã:</strong> ${activeStage.bounty}</span>
            </div>
            <p class="evo-power-pill">⚡ ${activeStage.power}</p>
            ${evoUlt ? `<button type="button" class="skill-cast-btn skill-cast-btn--inline" id="btnEvoCastSkill">⚡ Tung Tuyệt Kỹ: ${evoUlt.name}</button>` : ""}
            <p class="evo-stage-desc">${activeStage.desc}</p>
          </div>
          <div class="evo-radar-box">
            <div class="hex-radar-head">
              <h4>Lục Giác Sức Mạnh</h4>
              <span class="hex-ovr-pill" style="--rc:${tMeta.color}">OVR ${stageOvr}</span>
            </div>
            ${buildHexRadarSVG(stageStats, stageGroup, 218)}
          </div>
        </div>

        <div class="evo-timeline-strip" role="group" aria-label="Chọn giai đoạn tiến hóa của ${ch.name}">
          ${ch.evolutions
            .map(
              (st, idx) => {
                const sr = st.rank || ch.rank;
                const sg = sr.replace(/[+-]$/, "");
                const sm = TIER_META[sg] || TIER_META.S;
                return `
            <button type="button" class="evo-step-card ${idx === currentSpotlightStageIdx ? "is-active" : ""}" data-stage-idx="${idx}">
              <div class="evo-step-thumb">
                <img src="${st.png}?v=10" alt="" width="76" height="86" loading="lazy">
              </div>
              <span class="rank-pill rank-${sg}" style="--rc:${sm.color}">${sr}</span>
              <strong>${st.stage.replace(/^Giai đoạn \d+\s*·\s*/, "")}</strong>
            </button>
          `;
              }
            )
            .join("")}
        </div>
      </div>
    `;

    body.querySelectorAll("[data-stage-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        currentSpotlightStageIdx = Number(b.dataset.stageIdx);
        renderEvolutionView();
      });
    });

    if (evoVfxStage) {
      evoVfxStage.stop();
      evoVfxStage = null;
    }
    const evoCanvas = document.getElementById("evoSkillCanvas");
    const evoVisual = document.getElementById("evoHeroVisual");
    if (window.OnePieceSkillVFX && evoCanvas && evoUlt) {
      evoVfxStage = new window.OnePieceSkillVFX.SkillVFXStage(evoCanvas, evoVisual);
      evoVfxStage.setConfig({ style: evoUlt.style, palette: evoUlt.palette, rankGroup: stageGroup });
      requestAnimationFrame(() => {
        evoVfxStage?.start();
        evoVfxStage?.triggerBurst();
      });
      document.getElementById("btnEvoCastSkill")?.addEventListener("click", () => {
        evoVfxStage?.triggerBurst();
        triggerSkillPresentation(document.querySelector("#evoHeroVisual .evo-hero-img"), ch.key);
        const bn = document.getElementById("evoSkillBanner");
        if (bn) {
          bn.classList.remove("is-flash");
          void bn.offsetWidth;
          bn.classList.add("is-flash");
        }
      });
    }

    const grid = document.getElementById("evoCardsGrid");
    grid.innerHTML = "";
    for (const item of evoFeaturedChars) {
      const tm = TIER_META[item.rankGroup] || TIER_META.S;
      const card = document.createElement("article");
      card.className = "evo-overview-card";
      card.style.setProperty("--fac", tm.color);
      card.innerHTML = `
        <div class="evo-card-head">
          <div>
            <h4>${item.name} <span class="rank-pill rank-${item.rankGroup}" style="--rc:${tm.color}">${item.rank}</span></h4>
            <p>🏠 ${item.homePlace}</p>
          </div>
          <span class="bounty-mini">OVR ${item.powerScore}</span>
        </div>
        <div class="evo-thumbs-row">
          ${item.evolutions
            .map(
              (ev, i) => `
            <div class="evo-mini-node">
              <div class="evo-mini-bg aura-box" data-fx="${item.fx}" data-rank="${(ev.rank || item.rank).replace(/[+-]$/, "")}" style="--aura:${tm.color}">
                <img src="${ev.png}?v=10" alt="${item.name} ${ev.stage}" width="110" height="124" loading="lazy">
              </div>
              <span>${ev.rank || item.rank} · Cấp ${i + 1}</span>
            </div>
          `
            )
            .join('<span class="evo-arrow" aria-hidden="true">→</span>')}
        </div>
        <button type="button" class="btn-outline btn-card-full">Xem Biểu Đồ Lục Giác &amp; Tiến Hóa PNG</button>
      `;
      card.querySelector(".btn-card-full").addEventListener("click", () => openCharModal(item));
      grid.appendChild(card);
    }
  }

  // =========================================================================
  // 5. VIEW 3: CHARACTER DIRECTORY
  // =========================================================================
  const searchInput = document.getElementById("charSearchInput");
  const charArc = document.getElementById("charArc");
  for (const saga of SAGAS) {
    const group = document.createElement("optgroup");
    group.label = saga.nameVi;
    group.append(new Option("Tất cả · " + saga.nameVi, saga.id));
    for (const arc of ARCS.filter(a => a.sagaId === saga.id)) {
      group.append(new Option(arc.nameVi, "arc/" + arc.id));
    }
    charArc.append(group);
  }
  charArc.addEventListener("change", () => applyCharFilters(true));
  const factionFilter = document.getElementById("factionFilter");
  const tierFilter = document.getElementById("tierFilter");
  const evoOnlyFilter = document.getElementById("evoOnlyFilter");
  const charGrid = document.getElementById("charGrid");
  const charStatus = document.getElementById("charFilterStatus");
  const loadMoreWrap = document.getElementById("loadMoreWrap");
  const btnLoadMore = document.getElementById("btnLoadMore");
  const btnPowerSurge = document.getElementById("btnPowerSurge");

  btnPowerSurge.addEventListener("click", () => {
    powerSurgeOn = !powerSurgeOn;
    document.body.classList.toggle("power-surge-on", powerSurgeOn);
    btnPowerSurge.setAttribute("aria-pressed", String(powerSurgeOn));
    btnPowerSurge.textContent = powerSurgeOn ? "⚡ Haki bật" : "⚡ Haki tắt";
  });

  function applyCharFilters(resetLimit = true) {
    if (resetLimit) visibleCharLimit = 60;
    const q = searchInput.value.trim().toLowerCase();
    const fac = factionFilter.value;
    const tier = tierFilter.value;
    const mode = evoOnlyFilter.value;

    const arcIds = new Set(ARCS.filter(a => charArc.value === "arc/" + a.id ||
      a.sagaId === charArc.value).map(a => a.id));
    filteredChars = CHARS.filter((c) => {
      if (charArc.value !== "all" && !c.arcs.some(id => arcIds.has(id))) return false;
      if (mode === "portrait" && !c.portrait) return false;
      if (mode === "common" && (c.fullBody || c.portrait)) return false;
      if (fac !== "all" && c.faction !== fac) return false;
      if (tier !== "all" && c.rankGroup !== tier) return false;
      if (mode === "fullbody" && !c.fullBody) return false;
      if (mode === "evo" && !c.hasCustomEvo) return false;
      if (mode === "featured" && c.role === "SUPPORTING") return false;
      if (mode === "elbaf" && c.debutArc !== "elbaf" && !(c.arcs || []).includes("elbaf")) return false;
      if (q) {
        const hay = `${c.name} ${c.originalName} ${c.rank} ${c.epithet} ${c.factionVi} ${c.devilFruit} ${c.debutLabel} ${c.homePlace}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const full = filteredChars.filter(c => c.fullBody).length;
    charStatus.textContent = `${filteredChars.length.toLocaleString("vi-VN")} hồ sơ · ${full} toàn thân`;
    renderCharGrid();
  }

  function renderCharGrid() {
    charGrid.innerHTML = "";
    const slice = filteredChars.slice(0, visibleCharLimit);
    const frag = document.createDocumentFragment();

    for (const c of slice) {
      const tMeta = TIER_META[c.rankGroup] || TIER_META.C;
      const cardUlt = window.OnePieceSkillVFX ? window.OnePieceSkillVFX.getUltimateSkill(c) : null;
      const card = document.createElement("article");
      card.className = `char-card rank-card-${c.rankGroup}`;
      card.style.setProperty("--fac", tMeta.color);
      card.style.setProperty("--aura", cardUlt ? cardUlt.palette.primary : tMeta.color);
      card.innerHTML = `
        <button type="button" class="char-card-btn">
          <div class="char-img-box aura-box" data-fx="${c.fx}" data-rank="${c.rankGroup}">
            <div class="png-checker-sm" aria-hidden="true"></div>
            <div class="aura-layer aura-ring" aria-hidden="true"></div>
            <div class="aura-layer aura-sparks" aria-hidden="true"></div>
            <img src="${c.portrait || c.png}?v=10" alt="${c.name}" width="180" height="210" loading="lazy">
            <span class="rank-badge-card rank-${c.rankGroup}" style="--rc:${tMeta.color}">${c.rank}</span>
            ${c.hasCustomEvo ? `<span class="evo-pill-badge">⚡ ${c.evolutions.length} Cấp</span>` : `<span class="png-pill-sm">OVR ${c.powerScore}</span>`}
          </div>
          <div class="char-card-body">
            <div class="char-body-top">
              <div class="char-body-meta">
                <span class="char-fac-tag">${c.factionVi}</span>
                <h3>${c.name}</h3>
                <p class="char-home-line">🏠 ${c.homePlace || c.debutLabel}</p>
                ${cardUlt ? `<p class="char-skill-pill">⚡ ${cardUlt.name}</p>` : ""}
              </div>
              ${buildMiniHexSVG(c.stats, c.rankGroup)}
            </div>
            <div class="char-foot">
              <span class="char-bounty">${c.bounty}</span>
              <span class="fx-mini-tag">${cardUlt ? cardUlt.palette.label : (FX_LABELS[c.fx] || "⚡").split(" ")[0]}</span>
            </div>
          </div>
        </button>
      `;
      card.querySelector(".char-card-btn").addEventListener("click", () => openCharModal(c));
      frag.appendChild(card);
    }

    charGrid.appendChild(frag);
    const remaining = filteredChars.length - visibleCharLimit;
    loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      btnLoadMore.textContent = `Tải thêm nhân vật PNG (còn ${remaining.toLocaleString("vi-VN")} nhân vật)`;
    }
  }

  searchInput.addEventListener("input", () => applyCharFilters(true));
  factionFilter.addEventListener("change", () => applyCharFilters(true));
  tierFilter.addEventListener("change", () => applyCharFilters(true));
  evoOnlyFilter.addEventListener("change", () => applyCharFilters(true));
  btnLoadMore.addEventListener("click", () => {
    visibleCharLimit += 90;
    renderCharGrid();
  });

  // =========================================================================
  // 6. VIEW 4: COMPLETE EX+ -> F- POWER TIER LIST
  // =========================================================================
  let tierListRendered = false;
  function renderTierList() {
    if (tierListRendered) return;
    tierListRendered = true;

    const jumpBar = document.getElementById("tierJumpBar");
    const container = document.getElementById("tierRowsContainer");
    jumpBar.innerHTML = "";
    container.innerHTML = "";

    for (const tg of TIER_GROUPS) {
      const members = CHARS.filter((c) => c.rankGroup === tg.id).sort((a, b) => a.rankOrder - b.rankOrder || b.powerScore - a.powerScore);

      // Jump pill
      const jBtn = document.createElement("button");
      jBtn.type = "button";
      jBtn.className = `tier-jump-pill rank-${tg.id}`;
      jBtn.style.setProperty("--rc", tg.color);
      jBtn.innerHTML = `<strong>${tg.label}</strong><span>${members.length}</span>`;
      jBtn.addEventListener("click", () => {
        const el = document.getElementById(`tier-row-${tg.id}`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      jumpBar.appendChild(jBtn);

      // Group row with sub-buckets (+ / base / -)
      const row = document.createElement("section");
      row.id = `tier-row-${tg.id}`;
      row.className = `tier-row tier-row-${tg.id}`;
      row.style.setProperty("--rc", tg.color);

      const maxShow = tg.id === "EX" || tg.id === "SSS" || tg.id === "SS" || tg.id === "S" ? 60 : 28;
      const shown = members.slice(0, maxShow);

      row.innerHTML = `
        <div class="tier-row-badge">
          <span class="tier-big-letter">${tg.label}</span>
          <span class="tier-sub-mods">${tg.label}+ · ${tg.label} · ${tg.label}−</span>
          <span class="tier-row-count">${members.length} nhân vật</span>
        </div>
        <div class="tier-row-content">
          <div class="tier-row-head">
            <h3>Bậc ${tg.label} — ${tg.title}</h3>
            ${members.length > maxShow ? `<button type="button" class="btn-mini btn-view-all-tier" data-tier="${tg.id}">Xem đủ ${members.length} nhân vật bậc ${tg.label} →</button>` : ""}
          </div>
          <div class="tier-tiles-grid"></div>
        </div>
      `;

      const tilesGrid = row.querySelector(".tier-tiles-grid");
      for (const ch of shown) {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = `tier-tile aura-box`;
        tile.dataset.fx = ch.fx;
        tile.dataset.rank = ch.rankGroup;
        tile.style.setProperty("--aura", tg.color);
        tile.innerHTML = `
          <span class="tier-tile-mod rank-${ch.rankGroup}" style="--rc:${tg.color}">${ch.rank}</span>
          <img src="${ch.portrait || ch.png}?v=10" alt="${ch.name}" width="78" height="92" loading="lazy">
          <strong>${ch.name.split("(")[0].trim()}</strong>
          <small>OVR ${ch.powerScore}</small>
        `;
        tile.addEventListener("click", () => openCharModal(ch));
        tilesGrid.appendChild(tile);
      }

      const viewAllBtn = row.querySelector(".btn-view-all-tier");
      if (viewAllBtn) {
        viewAllBtn.addEventListener("click", () => {
          tierFilter.value = tg.id;
          applyCharFilters(true);
          switchView("characters");
        });
      }

      container.appendChild(row);
    }
  }

  // =========================================================================
  // 7. NATIVE <DIALOG> CHARACTER INFO, HEXAGONAL RADAR & AURA DOSSIER
  // =========================================================================
  const charModal = document.getElementById("charModal");
  const modalPngFrame = document.getElementById("modalPngFrame");
  const modalRankBadge = document.getElementById("modalRankBadge");
  const modalFxBadge = document.getElementById("modalFxBadge");
  const modalOvrPill = document.getElementById("modalOvrPill");
  const modalHexRadar = document.getElementById("modalHexRadar");
  const modalRankNote = document.getElementById("modalRankNote");
  const modalFactionPill = document.getElementById("modalFactionPill");
  const modalCharName = document.getElementById("modalCharName");
  const modalEpithet = document.getElementById("modalEpithet");
  const modalCharImg = document.getElementById("modalCharImg");
  const modalEvoTabs = document.getElementById("modalEvoTabs");
  const modalBounty = document.getElementById("modalBounty");
  const modalHomePlace = document.getElementById("modalHomePlace");
  const modalDebut = document.getElementById("modalDebut");
  const modalFruit = document.getElementById("modalFruit");
  const modalHaki = document.getElementById("modalHaki");
  const modalStageName = document.getElementById("modalStageName");
  const modalStagePower = document.getElementById("modalStagePower");
  const modalStageDesc = document.getElementById("modalStageDesc");
  const btnJumpCharArc = document.getElementById("btnJumpCharArc");

  const modalSkillCanvas = document.getElementById("modalSkillCanvas");
  const modalSkillBanner = document.getElementById("modalSkillBanner");
  const modalSkillBannerText = document.getElementById("modalSkillBannerText");
  const btnCastUltimate = document.getElementById("btnCastUltimate");
  const btnCastUltimateText = document.getElementById("btnCastUltimateText");
  const modalVfxStage =
    window.OnePieceSkillVFX && modalSkillCanvas
      ? new window.OnePieceSkillVFX.SkillVFXStage(modalSkillCanvas, modalPngFrame)
      : null;
  let evoVfxStage = null;

  function triggerCharacterStrike(img) {
    if (!img) return;
    img.classList.remove("skill-strike");
    void img.offsetWidth;
    img.classList.add("skill-strike");
    window.setTimeout(() => img.classList.remove("skill-strike"), 720);
  }

  function triggerSkillPresentation(img, characterKey) {
    if (!img) return;
    triggerCharacterStrike(img);
    const skillArt = window.CAST_SKILL_ART?.[characterKey];
    if (!skillArt) return;
    if (img._skillArtTimer) window.clearTimeout(img._skillArtTimer);
    if (!img.dataset.baseSkillSrc) img.dataset.baseSkillSrc = img.src;
    img.src = skillArt + "?v=20261225arc2enies29";
    img._skillArtTimer = window.setTimeout(() => {
      img.src = img.dataset.baseSkillSrc || img.src;
      img._skillArtTimer = null;
    }, 1550);
  }

  function fireModalSkillEffect(showSkillArt = false) {
    if (!modalVfxStage) return;
    modalVfxStage.triggerBurst();
    if (showSkillArt) triggerSkillPresentation(modalCharImg, activeModalChar?.key);
    if (modalSkillBanner) {
      modalSkillBanner.hidden = false;
      modalSkillBanner.classList.remove("is-flash");
      void modalSkillBanner.offsetWidth;
      modalSkillBanner.classList.add("is-flash");
    }
  }
  btnCastUltimate?.addEventListener("click", () => fireModalSkillEffect(true));

  function artLabel(ch) {
    if (ch.fullBody) return "Toàn thân";
    if (ch.portrait) return "Chân dung";
    return ch.png.includes("/archetypes/") ? "Hình minh họa chung" : "Mẫu Pacifista Mark III";
  }

  function overallRating(stats) {
    return Math.round(stats.reduce((sum, value) => sum + value, 0) / stats.length);
  }

  function setModalStage(ch, stageIdx, artOverride = null) {
    const look = stageIdx === ch.evolutions.length ? ch.earlyLook : null;
    const st = ch.evolutions[stageIdx] || ch.evolutions[0];
    const stRank = st.rank || ch.rank;
    const stGroup = stRank.replace(/[+-]$/, "");
    const stStats = st.stats || ch.stats;
    const stOvr = overallRating(stStats);
    const tm = TIER_META[stGroup] || TIER_META.S;

    modalPngFrame.dataset.fx = ch.fx;
    modalPngFrame.dataset.rank = stGroup;
    modalPngFrame.style.setProperty("--aura", tm.color);
    charModal.style.setProperty("--fac", tm.color);

    modalFactionPill.textContent = look ? look.home : `${ch.factionVi} · Hạng ${stRank}`;
    modalHomePlace.textContent = look?.home || ch.homePlace || ch.debutLabel;
    modalEpithet.textContent = look?.label || ch.epithet;
    modalFruit.textContent = look ? "—" : ch.devilFruit;
    modalHaki.textContent = look ? "—" : ch.haki;
    modalRankBadge.hidden = modalOvrPill.closest(".hex-radar-card").hidden = !!look;
    modalBounty.closest(".wanted-strip").hidden = modalStagePower.hidden = !!look;
    modalCharImg.src = `${artOverride || look?.png || ch.portrait || st.png}?v=11`;
    modalCharImg.dataset.baseSkillSrc = modalCharImg.src;
    modalCharImg.alt = look?.label || `${ch.name} — ${st.stage}`;
    modalRankBadge.textContent = stRank;
    modalRankBadge.className = `rank-badge-lg rank-${stGroup}`;
    modalRankBadge.style.setProperty("--rc", tm.color);
    modalFxBadge.textContent = look ? "Hồi ức" : ch.fullBody ? FX_LABELS[ch.fx] || "Toàn thân" : artLabel(ch);

    modalOvrPill.textContent = `OVR ${stOvr} · ${stRank}`;
    modalOvrPill.style.setProperty("--rc", tm.color);
    modalHexRadar.innerHTML = buildHexRadarSVG(stStats, stGroup, 240);
    modalRankNote.textContent = rankModText(stRank);

    modalBounty.textContent = st.bounty || ch.bounty;
    modalStageName.textContent = look?.label || (ch.fullBody ? st.stage : artLabel(ch));
    modalStagePower.textContent = `⚡ ${st.power}`;
    modalStageDesc.textContent = look?.desc || st.desc || ch.bio;

    modalEvoTabs.querySelectorAll("button").forEach((b, i) => {
      b.classList.toggle("is-active", i === stageIdx);
      b.setAttribute("aria-pressed", String(i === stageIdx));
    });

    if (window.OnePieceSkillVFX && modalVfxStage) {
      const ult = window.OnePieceSkillVFX.getUltimateSkill(ch, st);
      modalPngFrame.style.setProperty("--aura", ult.palette.primary);
      modalVfxStage.setConfig({ style: ult.style, palette: ult.palette, rankGroup: stGroup });
      if (btnCastUltimateText) btnCastUltimateText.textContent = `Tung Tuyệt Kỹ: ${ult.name}`;
      if (modalSkillBannerText) modalSkillBannerText.textContent = ult.name;
      if (modalSkillBanner) modalSkillBanner.hidden = false;
      if (charModal.open) {
        modalVfxStage.start();
        fireModalSkillEffect();
      }
    }
  }

  function openCharModal(ch, initialStageIdx, costume) {
    activeModalChar = ch;
    const targetStageIdx =
      typeof initialStageIdx === "number" && initialStageIdx >= 0 && initialStageIdx < ch.evolutions.length
        ? initialStageIdx
        : ch.evolutions.length - 1;
    modalCharName.textContent = ch.name;
    modalDebut.textContent = ch.debutLabel;

    modalEvoTabs.innerHTML = "";
    ch.evolutions.forEach((st, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-evo-btn";
      const sr = st.rank || ch.rank;
      btn.textContent = ch.evolutions.length > 1 ? `[${sr}] Cấp ${idx + 1}: ${st.arc.split("→")[0].trim()}` : artLabel(ch);
      btn.addEventListener("click", () => setModalStage(ch, idx));
      modalEvoTabs.appendChild(btn);
    });

    if (ch.earlyLook) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-evo-btn";
      btn.textContent = ch.earlyLook.label;
      btn.addEventListener("click", () => setModalStage(ch, ch.evolutions.length));
      modalEvoTabs.appendChild(btn);
    }
    const artOverride = costume && costume !== ch.earlyLook?.png ? costume : null;
    setModalStage(ch, costume && costume === ch.earlyLook?.png ? ch.evolutions.length : targetStageIdx, artOverride);
    if (!charModal.open) charModal.showModal();
    if (modalVfxStage) {
      requestAnimationFrame(() => {
        modalVfxStage.start();
        fireModalSkillEffect();
      });
    }
  }

  btnJumpCharArc.addEventListener("click", () => {
    if (!activeModalChar) return;
    const targetArc = activeModalChar.debutArc || "romance_dawn";
    const key = activeModalChar.key;
    charModal.close();
    const floorDialog = document.getElementById("floorDialog");
    if (floorDialog.open) floorDialog.close();
    if (landmarkModal && landmarkModal.open) landmarkModal.close();
    switchView("voyage");
    selectArc(targetArc);
    requestAnimationFrame(() => locateResident(key));
  });

  charModal.addEventListener("close", () => {
    charModal.returnValue = "";
    modalVfxStage?.stop();
  });

  // =========================================================================
  // 8. TRUE INTERACTIVE 2.5D/3D INDOOR CUTAWAY SUBMAP (<DIALOG> + <CANVAS>)
  // =========================================================================
  const landmarkModal = document.getElementById("landmarkModal");
  const lmArcBadge = document.getElementById("lmArcBadge");
  const lmVillageBadge = document.getElementById("lmVillageBadge");
  const lmAtmosphere = document.getElementById("lmAtmosphere");
  const lmTitle = document.getElementById("lmTitle");
  const lmIndoorTitle = document.getElementById("lmIndoorTitle");
  const lmSummary = document.getElementById("lmSummary");
  const lmRoomsList = document.getElementById("lmRoomsList");
  const lmArtifactsList = document.getElementById("lmArtifactsList");
  const lmEvents = document.getElementById("lmEvents");
  const lmResidentsGrid = document.getElementById("lmResidentsGrid");
  const submapCallout = document.getElementById("submapCallout");
  const submapCalloutTag = document.getElementById("submapCalloutTag");
  const submapCalloutText = document.getElementById("submapCalloutText");

  let activeSubmapArc = null;
  let activeSubmapBuildingIdx = 0;

  const submapCanvasEl = document.getElementById("submapCanvas");
  const submap25D = submapCanvasEl && IndoorSubmap25D
    ? new IndoorSubmap25D(submapCanvasEl, {
        onHover: (hit) => {
          if (!hit) {
            if (submapCallout) submapCallout.hidden = true;
            return;
          }
          if (!submapCallout) return;
          submapCallout.hidden = false;
          if (hit.kind === "room") {
            const place = activeSubmapArc.locations[activeSubmapBuildingIdx];
            const target = hit.data.destination;
            const floor = floorAt(place, hit.data);
            const action = floor ? (floor.outdoor ? "XEM CHI TIẾT" : "VÀO TRONG") :
              target && target !== place.id ? "MỞ ĐỊA ĐIỂM" : "PHÓNG TO";
            submapCalloutTag.textContent = `📍 KHU ${hit.data.idx + 1} · BẤM ĐỂ ${action}`;
            submapCalloutText.textContent = hit.data.desc;
          } else if (hit.kind === "artifact") {
            submapCalloutTag.textContent = `✨ BẢO VẬT & BÍ MẬT BÊN TRONG`;
            submapCalloutText.textContent = hit.data.desc;
          } else if (hit.kind === "actor") {
            submapCalloutTag.textContent = `🏆 [${hit.data.rank}] ${hit.data.name} · Đang ở: ${hit.data.roomTitle}`;
            submapCalloutText.textContent = hit.data.quote;
          }
        },
        onSelectRoom: (r) => {
          const place = activeSubmapArc.locations[activeSubmapBuildingIdx];
          const floor = floorAt(place, r);
          if (r.destination && r.destination !== place.id) {
            const next = activeSubmapArc.locations.find(b => b.id === r.destination);
            openLandmarkModal(next, activeSubmapArc);
            if (floor) showFloorPlan(floor);
            return;
          }
          if (floor) {
            showFloorPlan(floor);
            return;
          }
          if (submapCallout) {
            submapCallout.hidden = false;
            submapCalloutTag.textContent = `📍 KHU ${r.idx + 1}`;
            submapCalloutText.textContent = r.desc;
          }
          submap25D.focusOnPoint(r.gx, r.gy, 1.85);
        },
        onSelectArtifact: (a) => {
          if (submapCallout) {
            submapCallout.hidden = false;
            submapCalloutTag.textContent = `✨ BẢO VẬT & CHI TIẾT ĐẶC TRƯNG`;
            submapCalloutText.textContent = a.desc;
          }
          submap25D.focusOnPoint(a.gx, a.gy, 2.0);
        },
        onSelectActor: (a) => {
          const ch = charByKey[a.key];
          if (ch) openCharModal(ch, a.stageIdx,
            ["thriller_bark", "romance_dawn"].includes(activeSubmapArc?.id) || window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key] ? a.png : a.costume);
        },
        onZoomChange: (z) => {
          const pct = Math.round(z * 100);
          const sl = document.getElementById("submapZoomSlider");
          const bd = document.getElementById("submapZoomPct");
          if (sl) sl.value = String(pct);
          if (bd) bd.textContent = `${pct}%`;
        },
      })
    : null;

  const castEra = document.getElementById("castEra");
  castEra.addEventListener("change", () => {
    const place = activeSubmapArc.locations[activeSubmapBuildingIdx];
    openLandmarkModal(place, activeSubmapArc, castEra.value);
  });

  function floorAt(place, point) {
    if (point.destination) {
      if (["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc?.id) && point.destination !== place.id) return null;
      return INDOORS.PIN_INTERIORS[point.destination]?.[activeSubmapArc?.id === "thriller_bark" ? point.idx : 0];
    }
    if (place.links) return null;
    const floor = INDOORS.PIN_INTERIORS[place.id]?.[point.idx];
    if (floor) return floor;
    const profile = INDOORS.getIndoorProfile(place, activeSubmapArc);
    if (Number.isInteger(point.idx) && profile.indoorEntrance === point.idx && profile.image && profile.image !== profile.submapImage) {
      return {
        name: profile.indoorTitle || place.name,
        scene: true,
        dense: true,
        image: profile.image,
        rooms: [],
      };
    }
    return null;
  }

  function enterLandmark(place, arc) {
    openLandmarkModal(place, arc);
    const floor = INDOORS.PIN_INTERIORS[place.id]?.[0];
    if (floor?.scene && (place.id === "gan_fall_home" || (!["whole_cake", "fishman_island", "elbaf", "thriller_bark"].includes(arc.id) && !arc.buildings.some(b => b.id === place.id)))) showFloorPlan(floor);
  }

  function renderRegionLinks(info, place) {
    const links = document.getElementById("regionLinks");
    links.replaceChildren();
    links.hidden = !info.region;
    if (!info.region) return;
    for (const [i, label] of info.rooms.entries()) {
      const button = document.createElement("button");
      button.type = "button";
      const id = info.destinations[i];
      if (id === place.id) button.setAttribute("aria-current", "location");
      const indoor = id ? INDOORS.PIN_INTERIORS[id]?.[0] : INDOORS.PIN_INTERIORS[place.id]?.[i];
      button.textContent = (i + 1) + " · " + label + (indoor ? " ↗" : "");
      button.addEventListener("click", () => {
        if (["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc.id)) {
          if (id && id !== place.id) {
            const target = activeSubmapArc.locations.find(location => location.id === id);
            if (target) openLandmarkModal(target, activeSubmapArc);
            return;
          }
          const floor = floorAt(place, { idx: i, destination: id });
          if (floor) {
            showFloorPlan(floor);
            return;
          }
        }
        setSubmapLayer("rooms");
        submap25D.focusOnRoom(i);
        submapCanvasEl.scrollIntoView({ block: "nearest" });
      });
      links.appendChild(button);
    }
    for (const id of place.links || []) {
      if (info.destinations.includes(id)) continue;
      const target = activeSubmapArc.locations.find(b => b.id === id);
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "→ " + target.name;
      button.addEventListener("click", () => enterLandmark(target, activeSubmapArc));
      links.appendChild(button);
    }
  }

  // Preferred locations within the Chateau. The shared layout keeps feet on
  // the floor and separates nearby characters and their labels.
  const CHATEAU_STAND = {
    big_mom: [62, 35], katakuri: [77, 79], pudding: [36, 35],
    sanji: [24, 68], streusen_c858_1418: [10, 68], bege: [83, 81],
    luffy: [57, 85], judge: [87, 81], reiju: [79, 66],
    tamago_c651_1444: [59, 80], gotti_c825_536: [58, 67],
    vito_c812_1556: [27, 90], morgans_c860_984: [29, 34],
    stussy_c860_1421: [25, 88], du_feld: [55, 86],
    ichiji: [86, 79], vinsmoke_niji_c828_1549: [80, 78],
    vinsmoke_yonji_c825_1552: [78, 64], charlotte_chiffon_c825_214: [24, 93],
  };
  const CHATEAU_NAMES = {
    big_mom: "Big Mom", sanji: "Sanji", pudding: "Pudding", bege: "Bege",
    katakuri: "Katakuri", judge: "Judge", reiju: "Reiju", luffy: "Luffy",
    tamago_c651_1444: "Tamago", gotti_c825_536: "Gotti", vito_c812_1556: "Vito",
    streusen_c858_1418: "Streusen", morgans_c860_984: "Morgans",
    stussy_c860_1421: "Stussy", du_feld: "Du Feld", ichiji: "Ichiji",
    vinsmoke_niji_c828_1549: "Niji", vinsmoke_yonji_c825_1552: "Yonji",
    charlotte_chiffon_c825_214: "Chiffon",
  };
  function floorStandingPoints(floor, actors) {
    const layout = window.OnePieceStandingLayout;
    const rooms = floor.rooms || [];
    const hints = rooms.map(([x, y]) => [x, y]);
    const areas = layout.areasFor(floor.image, hints);
    const isChateau = floor.image.includes("bulk_whole_cake_chateau");
    const isThrillerFloor = activeSubmapArc?.id === "thriller_bark" && floor.image.includes("/tb_");
    const sprite = actors.length > 25 ? 4.5 : actors.length > 12 ? 5.2 : actors.length > 6 ? 6.2 : 8;
    const preferred = actors.map((actor, i) => {
      const area = areas[i % areas.length];
      const point = floor.residents?.[actor.key] ||
        (isChateau ? CHATEAU_STAND[actor.key] : null) ||
        (hints.length ? hints[i % hints.length] : [(area[0] + area[2]) / 2, (area[1] + area[3]) / 2]);
      return { point };
    });
    const obstacles = rooms.map(([x, y]) => layout.obstacle(x, y, 3.2, 5.5));
    return {
      points: layout.place(preferred, floor.image, {
        hints,
        obstacles,
        width: isThrillerFloor ? (actors.length > 7 ? 12.8 : actors.length > 4 ? 14.2 : 16) : Math.max(8, sprite * 1.92),
        height: isThrillerFloor ? (actors.length > 7 ? 13 : 14.2) : sprite * 1.78,
        below: isThrillerFloor ? 3.2 : 2.7,
        step: isThrillerFloor ? 1 : 1.25,
      }),
      sprite,
    };
  }

  function showFloorPlan(floor, parent = floor) {
    document.getElementById("floorTitle").textContent = floor.name;
    const image = document.getElementById("floorImage");
    const dialog = document.getElementById("floorDialog");
    dialog.classList.toggle("tower-section", !!floor.section);
    dialog.classList.toggle("interior-scene", !!floor.scene);
    dialog.classList.toggle("dense-interior", !!floor.dense);
    dialog.classList.toggle("scaled-cast", ["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc?.id));
    const floorActors = floor.residents
      ? submap25D.actors.filter(actor => floor.residents[actor.key])
      : submap25D.actors;
    const crowded = floorActors.length >= 7;
    dialog.classList.toggle("crowded-interior", crowded);
    const zoomControls = document.getElementById("floorZoomControls");
    const viewport = document.getElementById("floorViewport");
    const plan = viewport.querySelector(".floor-plan");
    const zoomOut = document.getElementById("floorZoomOut");
    const zoomIn = document.getElementById("floorZoomIn");
    const zoomReset = document.getElementById("floorZoomReset");
    let zoom = 100;
    const setZoom = (next) => {
      const oldWidth = plan.offsetWidth || viewport.clientWidth || 1;
      const oldHeight = plan.offsetHeight || viewport.clientHeight || 1;
      const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) / oldWidth;
      const centerY = (viewport.scrollTop + viewport.clientHeight / 2) / oldHeight;
      zoom = Math.max(100, Math.min(300, next));
      plan.style.width = zoom + "%";
      viewport.classList.toggle("is-zoomed", zoom > 100);
      zoomOut.disabled = zoom === 100;
      zoomIn.disabled = zoom === 300;
      zoomReset.textContent = zoom + "%";
      viewport.scrollLeft = centerX * plan.offsetWidth - viewport.clientWidth / 2;
      viewport.scrollTop = centerY * plan.offsetHeight - viewport.clientHeight / 2;
    };
    zoomControls.hidden = !floor.scene;
    setZoom(100);
    zoomOut.onclick = () => setZoom(zoom - 50);
    zoomIn.onclick = () => setZoom(zoom + 50);
    zoomReset.onclick = () => setZoom(100);
    image.src = floor.image;
    image.alt = (floor.outdoor ? "Bản đồ " : floor.scene ? "Bên trong " : "Mặt bằng ") + floor.name;
    const pins = document.getElementById("floorPins");
    const label = document.getElementById("floorRoom");
    const navigation = document.getElementById("floorLevels");
    navigation.replaceChildren();
    navigation.hidden = !parent.levels?.length;
    for (const level of parent.levels?.length ? [parent, ...parent.levels] : []) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = level.name;
      if (floor === level) button.setAttribute("aria-current", "location");
      button.onclick = () => showFloorPlan(level, parent);
      navigation.appendChild(button);
    }
    pins.replaceChildren();
    label.textContent = floor.note || (floor.scene ? "Chọn nhân vật để xem hồ sơ hoặc chọn số để xem địa điểm." : "Chọn một phòng trên mặt bằng");
    floor.rooms.forEach(([x, y, name], i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = i + 1;
      button.title = name;
      button.setAttribute("aria-label", name);
      button.style.left = x + "%";
      button.style.top = y + "%";
      button.onclick = () => { label.textContent = name; };
      pins.appendChild(button);
    });
    const residents = document.getElementById("floorActors");
    residents.replaceChildren();
    const floorLayout = floorStandingPoints(floor, floorActors);
    residents.style.setProperty("--floor-sprite", floorLayout.sprite + "cqw");
    for (const [i, actor] of floorActors.entries()) {
      const point = floorLayout.points[i];
      const button = document.createElement("button");
      button.type = "button";
      button.style.left = point[0] + "%";
      button.style.top = point[1] + "%";
      const tier = getTierStyle(actor.rankGroup, actor.rank);
      button.dataset.rank = actor.rankGroup;
      button.style.setProperty("--actor-scale", actor.spriteScale || 1);
      button.style.setProperty("--actor-color", tier.color);
      button.style.setProperty("--actor-secondary", tier.sec);
      button.style.setProperty("--actor-halo-opacity", (0.42 + tier.intensity * 0.46).toFixed(2));
      button.style.setProperty("--actor-glow-near", (2 + tier.shadow * 0.35) + "px");
      button.style.setProperty("--actor-glow-far", (5 + tier.shadow * 0.8) + "px");
      button.style.setProperty("--actor-ring-width", (1 + tier.intensity * 1.5) + "px");
      button.style.setProperty("--actor-pulse-delay", (-i * 0.43) + "s");
      const halo = document.createElement("i");
      halo.className = "floor-actor-aura";
      halo.setAttribute("aria-hidden", "true");
      const ring = document.createElement("i");
      ring.className = "floor-actor-ring";
      ring.setAttribute("aria-hidden", "true");
      const sprite = document.createElement(actor.pendingArt ? "i" : "img");
      if (actor.pendingArt) {
        sprite.className = "floor-art-pending";
        sprite.textContent = "?";
        sprite.title = "Chưa có ảnh toàn thân riêng";
        sprite.setAttribute("aria-hidden", "true");
      } else {
        sprite.src = actor.png + "?v=10";
        sprite.alt = "";
        if ((activeSubmapArc?.id === "thriller_bark" && !window.THRILLER_ART?.[actor.key]) ||
            (activeSubmapArc?.id === "romance_dawn" && !window.ROMANCE_DAWN_ART?.[actor.key]) ||
            (activeSubmapArc && activeSubmapArc.order >= 2 && activeSubmapArc.order <= 16 &&
              !window.EARLY_SAGA_ART?.[actor.key] && !window.ROMANCE_DAWN_ART?.[actor.key])) sprite.dataset.tbPolish = "true";
      }
      const name = document.createElement("span");
      name.textContent = floor.image.includes("bulk_whole_cake_chateau") ? CHATEAU_NAMES[actor.key] || actor.shortName : actor.shortName;
      const badge = document.createElement("small");
      badge.className = "floor-rank";
      badge.style.borderColor = actor.color;
      const score = document.createElement("span");
      score.className = "floor-score";
      score.textContent = actor.overall + " · ";
      badge.append(score, document.createTextNode(actor.rank));
      badge.title = "Điểm sức mạnh tổng hợp và hạng ở arc này";
      button.setAttribute("aria-label", actor.shortName + ", OVR " + actor.overall + ", hạng " + actor.rank);
      const actorLabel = document.createElement("span");
      actorLabel.className = "floor-actor-label";
      actorLabel.append(name, badge);
      button.append(halo, ring, sprite, actorLabel);
      button.onclick = () => openCharModal(charByKey[actor.key], actor.stageIdx,
        ["thriller_bark", "romance_dawn"].includes(activeSubmapArc?.id) || window.EARLY_SAGA_ART?.[actor.key] || window.ROMANCE_DAWN_ART?.[actor.key] ? actor.png : actor.costume);
      residents.appendChild(button);
    }
    if (!dialog.open) dialog.showModal();
    if (floor.scene && crowded && window.matchMedia("(max-width: 540px)").matches) {
      setZoom(150);
    }
  }

  function openLandmarkModal(building, arc, eraName) {
    eraName ??= !building.cast?.length && building.laterCast?.length ? "later" : "early";
    if (!landmarkModal || !building || !INDOORS) return;
    const info = INDOORS.getIndoorProfile(building, arc);
    if (!info) return;

    activeSubmapArc = arc || ARCS.find((a) => a.id === currentArcId) || ARCS[0];
    submap25D.arcId = activeSubmapArc?.id;
    submap25D.arcOrder = activeSubmapArc?.order || 1;
    const bListArr = activeSubmapArc?.locations || [];
    const bIdx = bListArr.findIndex((x) => x.id === building.id);
    activeSubmapBuildingIdx = bIdx >= 0 ? bIdx : 0;

    lmArcBadge.textContent = activeSubmapArc
      ? `Địa điểm ${activeSubmapBuildingIdx + 1}/${Math.max(1, bListArr.length)}`
      : "SUBMAP 2.5D";
    lmVillageBadge.textContent = `🏘️ ${building.village || activeSubmapArc?.nameVi || "Grand Line"}`;
    lmAtmosphere.textContent = `🗺️ ${info.atmosphere}`;
    lmTitle.textContent = building.name;
    lmIndoorTitle.textContent = info.indoorTitle;
    const pendingZombies = (building.cast || []).filter(key => charByKey[key]?.zombie && !charByKey[key].fullBody).length;
    lmSummary.textContent = info.summary + (pendingZombies ? ` · ${pendingZombies} zombie đang chờ PNG riêng.` : "");
    renderRegionLinks(info, building);
    lmRoomsList.closest(".lm-box").hidden = !!info.region;
    lmEvents.closest(".lm-box").hidden = !info.events && !!info.region;
    if (submapCallout) submapCallout.hidden = true;

    // Clickable Room List -> clicking any room zooms the 2.5D Submap straight into that room!
    lmRoomsList.innerHTML = "";
    (info.rooms || []).forEach((r, idx) => {
      const li = document.createElement("li");
      li.className = "lm-room-interactive";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lm-room-focus-btn";
      const indoor = ["whole_cake", "wano"].includes(activeSubmapArc.id) ? floorAt(building, { idx }) : null;
      btn.innerHTML = `<span class="lm-room-badge">${idx + 1}</span><span>${r}${indoor ? " ↗" : ""}</span>`;
      btn.addEventListener("click", () => {
        if (indoor) {
          showFloorPlan(indoor);
          return;
        }
        setSubmapMode("submap");
        if (!submap25D.showRooms) btnSubmapHotspots.click();
        submap25D.focusOnRoom(idx);
        submapCanvasEl.scrollIntoView({ block: "nearest" });
      });
      li.appendChild(btn);
      lmRoomsList.appendChild(li);
    });

    lmArtifactsList.closest(".lm-box").hidden = !info.artifacts?.length;
    lmArtifactsList.innerHTML = "";
    for (const a of info.artifacts || []) {
      const li = document.createElement("li");
      li.textContent = a;
      lmArtifactsList.appendChild(li);
    }

    lmEvents.textContent = info.events || building.desc;

    // Gather era-accurate residents located inside this landmark
    lmResidentsGrid.innerHTML = "";
    const quoteByKey = Object.fromEntries(activeSubmapArc.pirates.map(p => [p.key, p.quote]));
    castEra.hidden = !building.laterCast;
    const hasHistoricalCast = ["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc.id);
    castEra.options[0].textContent = hasHistoricalCast ? "Thời điểm arc" : "Luffy lúc nhỏ";
    castEra.options[1].textContent = hasHistoricalCast ? "Hồi tưởng" : "Sau hai năm";
    castEra.setAttribute("aria-label", hasHistoricalCast ? "Thời điểm nhân vật" : "Thời điểm ở quán");
    castEra.value = eraName;
    const later = eraName === "later";
    const topRes = (later ? building.laterCast : building.cast).map(key => charByKey[key]);
    document.getElementById("castCount").textContent = topRes.length;
    const lmArcOrder = activeSubmapArc ? activeSubmapArc.order || 1 : 32;
    const submapActors = [];

    for (const ch of topRes) {
      const era = resolveCharStageForArc ? resolveCharStageForArc(ch, lmArcOrder) : null;
      const eraRank = (era && era.rank) || ch.rank;
      const eraGroup = (era && era.rankGroup) || ch.rankGroup;
      const costume = (later ? info.laterCostumes?.[ch.key] : null) || info.costumes?.[ch.key] || (activeSubmapArc.id === "romance_dawn" && ch.key === "koby"
        ? ch.earlyLook.png : null);
      const eraPng = costume || era?.png || ch.png;
      const eraIdx = era ? era.stageIdx : undefined;
      const tm = TIER_META[eraGroup] || TIER_META.S;

      const positions = later ? info.laterPositions : info.positions;
      const [gx, gy, room] = positions?.[submapActors.length] || [];
      const displayName = costume === "assets/fullbody/elbaf_child_linlin.png" ? "Linlin (5 tuổi)" : ({ chopper: "Chopper", sanji: "Sanji", usopp: "Usopp", zoro: "Zoro" })[ch.key] || (ch.key === "makino_s_child_c614_882" ? "Con Makino"
        : ch.key === "luffy" ? "Luffy" : ch.originalName || ch.name.split("(")[0].trim());
      submapActors.push({
        gx, gy, room, costume,
        shortName: displayName,
        overall: era?.powerScore ?? overallRating(ch.stats),
        key: ch.key,
        name: ch.name,
        png: eraPng,
        pendingArt: ["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc.id) && !ch.fullBody && !costume,
        rank: eraRank,
        rankGroup: eraGroup,
        spriteScale: activeSubmapArc.id === "skypiea" ? SKY_SPRITE_SCALE[ch.key] || 1 :
          activeSubmapArc.id === "fishman_island" ? (later && ch.key === "koala_c622_786" ? 0.65 : FISHMAN_SPRITE_SCALE[ch.key] || 1) :
          activeSubmapArc.id === "elbaf" ? (ch.key === "loki" ? 1.3 : ch.epithet?.startsWith("Học sinh") || ch.key === "colon_c1076_315" ? 0.85 : ch.faction === "giant" ? 1.17 : 0.85) : 1,
        stageIdx: eraIdx,
        color: tm.color,
        quote: quoteByKey[ch.key] || ch.epithet || `Đang ở trong ${building.name}`,
      });

      const wrap = document.createElement("div");
      wrap.className = `lm-res-card tier-${eraGroup}`;
      wrap.style.setProperty("--rc", tm.color);
      wrap.style.setProperty("--resident-glow", (2 + getTierStyle(eraGroup, eraRank).shadow * 0.5) + "px");
      wrap.innerHTML = `
        <button type="button" class="lm-res-btn" data-act="profile">
          <span class="lm-res-rank rank-${eraGroup}" style="--rc:${tm.color}">${eraRank}</span>
          <img src="${ch.portrait || eraPng}?v=10" alt="${ch.name}" width="58" height="68" loading="lazy">
          <strong>${displayName}</strong>
        </button>
        <button type="button" class="lm-res-locate" data-act="focus" title="Phóng bản đồ con tới nhân vật này">⌖ Định vị</button>
      `;
      if (["fishman_island", "elbaf", "thriller_bark"].includes(activeSubmapArc.id) && !ch.fullBody && !costume) {
        const artwork = wrap.querySelector("img");
        artwork.title = "Chưa có PNG riêng";
        if (!ch.portrait) {
          const pending = document.createElement("span");
          pending.className = "lm-art-pending";
          pending.textContent = "?";
          pending.title = "Chưa có PNG riêng";
          artwork.replaceWith(pending);
        }
        wrap.querySelector("strong").title = "Chưa có PNG riêng";
      }
      wrap.querySelector('[data-act="profile"]').addEventListener("click", () => openCharModal(ch, eraIdx,
        ["thriller_bark", "romance_dawn"].includes(activeSubmapArc.id) || window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key] ? eraPng : costume));
      wrap.querySelector('[data-act="focus"]').addEventListener("click", () => {
        setSubmapMode("submap");
        if (!submap25D.showActors) btnSubmapChars.click();
        submap25D.focusOnActor(ch.key);
        submapCanvasEl.scrollIntoView({ block: "nearest" });
      });
      lmResidentsGrid.appendChild(wrap);
    }

    if (autoVoyageTimer) btnAuto.click();
    if (!landmarkModal.open) landmarkModal.showModal();
    landmarkModal.querySelector(".lm-shell").scrollTop = 0;
    landmarkModal.querySelector("details").open = false;
    landmarkModal.querySelector(".lm-body").scrollTop = 0;
    calloutEl.hidden = true;
    if (submap25D) {
      submap25D.setActive(true);
      btnSubmapViewMode.hidden = building.id !== "sunny_coated" && (!info.image || info.image === info.submapImage);
      setSubmapMode("submap");
      setSubmapLayer("rooms");
      submap25D.loadSubmap({
        buildingName: building.name,
        submapImage: info.submapImage,
        sceneImage: info.image === info.submapImage ? null : info.image,
        zones: info.zones,
        destinations: info.destinations,
        focus: info.focus,
        rooms: info.rooms || [],
        artifacts: info.artifacts || [],
        actors: submapActors,
      });
    }
  }

  // Submap 2.5D Canvas Toolbar Controls
  document.getElementById("btnSubmapPrev")?.addEventListener("click", () => {
    const blds = activeSubmapArc?.locations || [];
    if (!blds.length) return;
    openLandmarkModal(blds[(activeSubmapBuildingIdx - 1 + blds.length) % blds.length], activeSubmapArc);
  });
  document.getElementById("btnSubmapNext")?.addEventListener("click", () => {
    const blds = activeSubmapArc?.locations || [];
    if (!blds.length) return;
    openLandmarkModal(blds[(activeSubmapBuildingIdx + 1) % blds.length], activeSubmapArc);
  });
  const btnSubmapViewMode = document.getElementById("btnSubmapViewMode");
  function currentSubmapInterior() {
    const place = activeSubmapArc.locations[activeSubmapBuildingIdx];
    const floor = INDOORS.PIN_INTERIORS[place.id]?.[0];
    const profile = INDOORS.getIndoorProfile(place, activeSubmapArc);
    return floor?.scene && floor.image === profile.image && profile.image !== profile.submapImage ? floor : null;
  }
  btnSubmapViewMode?.addEventListener("click", () => {
    if (!submap25D) return;
    if (activeSubmapArc.locations[activeSubmapBuildingIdx].id === "sunny_coated") {
      landmarkModal.close();
      switchView("sunny");
      return;
    }
    const floor = currentSubmapInterior();
    if (floor) {
      showFloorPlan(floor);
      return;
    }
    setSubmapMode(submap25D.viewMode === "submap" ? "scene" : "submap");
  });
  function setSubmapMode(next) {
    submap25D.setViewMode(next);
    const floor = currentSubmapInterior();
    btnSubmapViewMode.textContent = activeSubmapArc.locations[activeSubmapBuildingIdx].id === "sunny_coated"
      ? "Khám phá tàu Sunny" : floor ? (floor.outdoor ? "Xem chi tiết" : "Vào bên trong") : next === "submap" ? "Xem phối cảnh" : "Về bản đồ";
    btnSubmapViewMode.setAttribute("aria-pressed", String(next === "submap"));
    btnSubmapChars.disabled = btnSubmapHotspots.disabled = next === "scene";
    submapCallout.hidden = true;
  }
  document.getElementById("btnSubmapRot")?.addEventListener("click", () => submap25D?.rotateCamera(1));
  document.getElementById("btnSubmapZoomIn")?.addEventListener("click", () => submap25D?.setZoom(submap25D.targetZoom + 0.35));
  document.getElementById("btnSubmapZoomOut")?.addEventListener("click", () => submap25D?.setZoom(submap25D.targetZoom - 0.35));
  document.getElementById("btnSubmapReset")?.addEventListener("click", () => submap25D?.resetCamera());
  document.getElementById("submapZoomSlider")?.addEventListener("input", (e) => {
    submap25D?.setZoom(Number(e.target.value) / 100);
  });
  const btnSubmapChars = document.getElementById("btnSubmapChars");
  const btnSubmapHotspots = document.getElementById("btnSubmapHotspots");
  function setSubmapLayer(layer) {
    submap25D.showActors = layer === "actors";
    submap25D.showRooms = layer === "rooms";
    for (const [button, on] of [[btnSubmapHotspots, submap25D.showRooms], [btnSubmapChars, submap25D.showActors]]) {
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    }
    submapCallout.hidden = true;
  }
  btnSubmapChars.addEventListener("click", () => setSubmapLayer(submap25D.showActors ? "rooms" : "actors"));
  btnSubmapHotspots.addEventListener("click", () => setSubmapLayer(submap25D.showRooms ? "none" : "rooms"));
  const btnSubmapTorch = document.getElementById("btnSubmapTorch");
  btnSubmapTorch?.addEventListener("click", () => {
    if (!submap25D) return;
    submap25D.torchMode = !submap25D.torchMode;
    btnSubmapTorch.classList.toggle("is-on", submap25D.torchMode);
    btnSubmapTorch.setAttribute("aria-pressed", String(submap25D.torchMode));
  });

  if (landmarkModal) {
    landmarkModal.addEventListener("close", () => {
      // A queued close event can arrive after another pin reopened the dialog.
      if (landmarkModal.open) return;
      landmarkModal.returnValue = "";
      submap25D?.setActive(false);
    });
  }

  // =========================================================================
  // 9. VIEW 5: DEVIL FRUIT SYSTEM ENCYCLOPEDIA (36 UNIQUE NON-REPEATING PNGs)
  // =========================================================================
  let dfRenderedOnce = false;
  let activeDfFilter = "all";
  let activeDfQuery = "";

  const DF_SYSTEM_COLORS = {
    Paramecia: "#f472b6",
    Zoan: "#fbbf24",
    Logia: "#38bdf8",
  };

  const DF_FILTERS = [
    { id: "all", label: `Tất Cả (${DEVIL_FRUITS.length} Trái Canon)` },
    { id: "Paramecia", label: `✨ Paramecia (${DEVIL_FRUITS.filter((f) => f.system === "Paramecia").length})` },
    { id: "Zoan", label: `🐉 Zoan (${DEVIL_FRUITS.filter((f) => f.system === "Zoan").length})` },
    { id: "mythical", label: `👑 Zoan Thần Thoại (${DEVIL_FRUITS.filter((f) => f.subType.includes("Thần Thoại")).length})` },
    { id: "ancient", label: `🦖 Zoan Cổ Đại (${DEVIL_FRUITS.filter((f) => f.subType.includes("Cổ Đại")).length})` },
    { id: "Logia", label: `⚡ Logia (${DEVIL_FRUITS.filter((f) => f.system === "Logia").length})` },
    { id: "awakened", label: `🔥 Đã Thức Tỉnh (${DEVIL_FRUITS.filter((f) => f.awakened).length})` },
  ];

  function renderDevilFruitsGrid() {
    const grid = document.getElementById("dfGrid");
    const statusEl = document.getElementById("dfFilterStatus");
    if (!grid) return;

    const q = activeDfQuery.trim().toLowerCase();
    const list = DEVIL_FRUITS.filter((f) => {
      if (activeDfFilter === "Paramecia" && f.system !== "Paramecia") return false;
      if (activeDfFilter === "Zoan" && f.system !== "Zoan") return false;
      if (activeDfFilter === "Logia" && f.system !== "Logia") return false;
      if (activeDfFilter === "mythical" && !f.subType.includes("Thần Thoại")) return false;
      if (activeDfFilter === "ancient" && !f.subType.includes("Cổ Đại")) return false;
      if (activeDfFilter === "awakened" && !f.awakened) return false;
      if (q) {
        const hay = `${f.name} ${f.alias} ${f.nameVi} ${f.system} ${f.subType} ${f.ownerName} ${f.pastOwner} ${f.shapeDesc} ${f.abilities} ${f.awakening}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (statusEl) {
      statusEl.textContent = `Đang hiển thị ${list.length} / ${DEVIL_FRUITS.length} Trái Ác Quỷ (100% hình dáng PNG riêng biệt không trùng lặp)`;
    }

    grid.innerHTML = "";
    const frag = document.createDocumentFragment();
    list.forEach((f, idx) => {
      const sysCol = DF_SYSTEM_COLORS[f.system] || "#fbbf24";
      const rkBase = (f.rank || "S").replace(/[+-]$/, "");
      const rc = (TIER_META[rkBase] || TIER_META.S).color;
      const ownerObj = charByKey[f.ownerKey];

      const card = document.createElement("article");
      card.className = "df-card";
      card.style.setProperty("--sys-col", sysCol);
      card.style.setProperty("--rc", rc);

      card.innerHTML = `
        <div class="df-stage aura-box" data-fx="${f.fx || "conqueror"}" data-rank="${rkBase}" style="--aura:${sysCol}">
          <div class="aura-layer aura-ring" aria-hidden="true"></div>
          <span class="df-sys-chip">${f.subType}</span>
          <span class="df-rank-chip">${f.rank}</span>
          <span class="df-num-tag">#${String(DEVIL_FRUITS.indexOf(f) + 1).padStart(2, "0")}</span>
          ${f.awakened ? '<span class="df-awake-pill">🔥 THỨC TỈNH</span>' : ""}
          <img src="${f.png}?v=2" alt="${f.name} — ${f.nameVi}" width="174" height="174" loading="lazy">
        </div>
        <div class="df-body">
          <h3>${f.name}</h3>
          <p class="df-vi-name">${f.nameVi}</p>
          <div class="df-shape-box"><strong>🎨 Hình dáng độc bản:</strong> ${f.shapeDesc}</div>
          <p class="df-ability">${f.abilities}</p>
          <p class="df-awake-note">⚡ ${f.awakening}</p>
          <div class="df-footer">
            <div class="df-owner-meta">
              <span>Chủ sở hữu ${f.pastOwner && f.pastOwner !== "—" ? `(Trước: ${f.pastOwner})` : "hiện tại"}</span>
              <strong>${f.ownerName}</strong>
            </div>
            ${ownerObj ? `<button type="button" class="btn-df-owner" data-owner="${f.ownerKey}">👤 Hồ Sơ</button>` : ""}
          </div>
        </div>
      `;

      const ownerBtn = card.querySelector(".btn-df-owner");
      if (ownerBtn && ownerObj) {
        ownerBtn.addEventListener("click", () => openCharModal(ownerObj));
      }
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  function renderDevilFruitsView() {
    if (!dfRenderedOnce) {
      dfRenderedOnce = true;

      const sysWrap = document.getElementById("dfSystemCards");
      if (sysWrap) {
        sysWrap.innerHTML = "";
        for (const s of DF_SYSTEMS) {
          const card = document.createElement("article");
          card.className = "df-sys-card";
          card.style.setProperty("--sc", s.color);
          card.innerHTML = `
            <div class="df-sys-top">
              <h3 class="df-sys-title"><span aria-hidden="true">${s.icon}</span> ${s.name}</h3>
              <span class="df-sys-badge">${s.badge}</span>
            </div>
            <p class="df-sys-desc">${s.desc}</p>
            <p class="df-sys-awake"><strong>⚡ Điểm nổi bật:</strong> ${s.awakening}</p>
          `;
          sysWrap.appendChild(card);
        }
      }

      const pillsWrap = document.getElementById("dfFilterPills");
      if (pillsWrap) {
        pillsWrap.innerHTML = "";
        for (const pf of DF_FILTERS) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `df-pill-btn ${pf.id === activeDfFilter ? "is-active" : ""}`;
          btn.textContent = pf.label;
          btn.addEventListener("click", () => {
            activeDfFilter = pf.id;
            pillsWrap.querySelectorAll(".df-pill-btn").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            renderDevilFruitsGrid();
          });
          pillsWrap.appendChild(btn);
        }
      }

      const dfSearch = document.getElementById("dfSearchInput");
      if (dfSearch) {
        dfSearch.addEventListener("input", () => {
          activeDfQuery = dfSearch.value;
          renderDevilFruitsGrid();
        });
      }
    }
    renderDevilFruitsGrid();
  }

  // =========================================================================
  // 10. VIEW 6: THOUSAND SUNNY INTERACTIVE SHIP INTERIOR & 12 ROOMS EXPLORER
  // =========================================================================
  let sunnyRenderedOnce = false;
  let activeSunnyRoomIdx = 0;

  function selectSunnyRoom(idx) {
    if (!SUNNY_DATA || !SUNNY_DATA.rooms.length) return;
    const rooms = SUNNY_DATA.rooms;
    activeSunnyRoomIdx = ((idx % rooms.length) + rooms.length) % rooms.length;
    const r = rooms[activeSunnyRoomIdx];

    const imgEl = document.getElementById("sunnyRoomImg");
    imgEl.src = `${r.image}?v=2`;
    imgEl.alt = `${r.name} — Nội thất Thousand Sunny`;
    document.getElementById("sunnyRoomNum").textContent = `PHÒNG ${r.num} / ${rooms.length}`;
    document.getElementById("sunnyRoomDeck").textContent = `${r.deck} · ${r.zone}`;
    document.getElementById("sunnyRoomTitle").textContent = r.name;
    document.getElementById("sunnyRoomSub").textContent = r.nameEn;
    document.getElementById("sunnyRoomSummary").textContent = r.summary;
    document.getElementById("sunnyRoomHighlight").textContent = `⭐ Điểm độc đáo: ${r.highlight}`;

    const fnList = document.getElementById("sunnyRoomFuncs");
    fnList.innerHTML = "";
    for (const fn of r.functions || []) {
      const li = document.createElement("li");
      li.textContent = fn;
      fnList.appendChild(li);
    }

    const crewWrap = document.getElementById("sunnyRoomCrew");
    crewWrap.innerHTML = "";
    for (const key of r.owners || []) {
      const ch = charByKey[key];
      if (!ch) continue;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sunny-crew-btn";
      btn.innerHTML = `<img src="${ch.portrait || ch.png}?v=10" alt="${ch.name}" width="32" height="36"><span>${ch.name.split("(")[0].trim()}</span>`;
      btn.addEventListener("click", () => openCharModal(ch));
      crewWrap.appendChild(btn);
    }

    document.querySelectorAll(".sunny-pin").forEach((pin, i) => {
      pin.classList.toggle("is-active", i === activeSunnyRoomIdx);
      pin.setAttribute("aria-pressed", String(i === activeSunnyRoomIdx));
    });
    document.querySelectorAll(".sunny-room-thumb").forEach((card, i) => {
      card.classList.toggle("is-active", i === activeSunnyRoomIdx);
      card.setAttribute("aria-pressed", String(i === activeSunnyRoomIdx));
    });
  }

  function renderSunnyView() {
    if (!SUNNY_DATA) return;
    if (!sunnyRenderedOnce) {
      sunnyRenderedOnce = true;

      // Spec chips
      const specsWrap = document.getElementById("sunnySpecsBar");
      if (specsWrap) {
        const sp = SUNNY_DATA.specs;
        const specEntries = [
          ["🚢 Tên Chiến Hạm", sp.name],
          ["🔧 Thợ Đóng Tàu", sp.shipwright],
          ["🌳 Vật Liệu", sp.material],
          ["📐 Kích Thước", sp.type],
          ["⚡ Động Cơ", sp.propulsion],
          ["💥 Hỏa Lực", sp.armament],
        ];
        specsWrap.innerHTML = specEntries
          .map(([k, v]) => `<div class="sunny-spec-chip"><span>${k}</span><strong>${v}</strong></div>`)
          .join("");
      }

      // Interactive pins on Cutaway Ship Blueprint
      const pinsLayer = document.getElementById("sunnyPinsLayer");
      const gridWrap = document.getElementById("sunnyRoomsGrid");
      if (pinsLayer) pinsLayer.innerHTML = "";
      if (gridWrap) gridWrap.innerHTML = "";

      SUNNY_DATA.rooms.forEach((r, idx) => {
        if (pinsLayer) {
          const pin = document.createElement("button");
          pin.type = "button";
          pin.className = "sunny-pin";
          pin.style.left = `${r.bp.x}%`;
          pin.style.top = `${r.bp.y}%`;
          pin.style.setProperty("--pc", r.color);
          pin.title = `Phòng ${r.num}: ${r.name}`;
          pin.setAttribute("aria-label", `Xem phòng ${r.num}: ${r.name}`);
          pin.textContent = r.num;
          pin.addEventListener("click", () => selectSunnyRoom(idx));
          pinsLayer.appendChild(pin);
        }

        if (gridWrap) {
          const card = document.createElement("button");
          card.type = "button";
          card.className = "sunny-room-thumb";
          card.style.setProperty("--rc", r.color);
          card.innerHTML = `
            <div class="sunny-thumb-img-wrap">
              <img src="${r.image}?v=2" alt="${r.name}" width="320" height="190" loading="lazy">
              <span class="sunny-thumb-num">PHÒNG ${r.num}</span>
            </div>
            <div class="sunny-thumb-info">
              <strong>${r.name}</strong>
              <small>${r.deck} · ${r.zone}</small>
            </div>
          `;
          card.addEventListener("click", () => {
            selectSunnyRoom(idx);
            document.getElementById("sunnySpotlightCard")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });
          gridWrap.appendChild(card);
        }
      });

      document.getElementById("btnSunnyPrev")?.addEventListener("click", () => selectSunnyRoom(activeSunnyRoomIdx - 1));
      document.getElementById("btnSunnyNext")?.addEventListener("click", () => selectSunnyRoom(activeSunnyRoomIdx + 1));
    }

    selectSunnyRoom(activeSunnyRoomIdx);
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dlg of [charModal, landmarkModal]) {
      if (!dlg) continue;
      let pressedOutside = false;
      dlg.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, dlg); });
      dlg.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
    }
  }

  sagaSelect.value = activeSagaFilter;
  selectArc(ARCS[0].id);
  renderEvolutionView();
  applyCharFilters(true);

  const initialView = new URLSearchParams(window.location.search).get("view");
  if (initialView && viewSections[initialView]) {
    switchView(initialView);
  }
})();
