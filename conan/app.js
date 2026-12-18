import { CHARACTERS as BASE_CHARACTERS, FACTIONS, TIER_CONFIG } from "./data/characters.js?v=12";
import { CASES as EXTRA_CASES, CASE_CATEGORIES, ERAS, PREFECTURES, REGIONS } from "./data/japan_cases.js?v=12";
import { VOLUME_CASES } from "./data/manga_volumes.js?v=12";
import { CRIME_SCENES, WEAPONS, getCaseEra, getCaseForensics } from "./data/case_forensics.js?v=12";

// Hợp nhất trọn bộ 108 Tập Manga (Tập 01 -> 108) + toàn bộ 27 Phim Điện Ảnh & Vụ án địa phương (phủ kín 47/47 tỉnh Nhật Bản)
const VOL_PREF_SET = new Set(VOLUME_CASES.map((v) => v.prefectureCode));
const EXTRA_MOVIES_AND_REGIONAL = EXTRA_CASES.filter(
  (c) =>
    c.category === "movie" ||
    (c.episode || "").includes("Movie") ||
    (c.episode || "").includes("Phim Điện Ảnh") ||
    c.category === "regional" ||
    !VOL_PREF_SET.has(c.prefectureCode)
);
const CASES = [...VOLUME_CASES, ...EXTRA_MOVIES_AND_REGIONAL];

const TIER_ORDER = ["S", "A", "B", "C", "D", "E", "F"];
const pngUrl = (path) => `${path}?v=png12`;

const VICTIM_STATUS_UI = {
  deceased: {
    cardBadge: "💀 HỒN ẢNH",
    pngTag: "NẠN NHÂN PNG",
    caseRole: "💀 NẠN NHÂN TỬ VONG · HỒN ẢNH",
    modalPill: "💀 HỒN ẢNH NẠN NHÂN",
    modalBanner: "💀 Hiệu ứng Hồn Ảnh Nạn Nhân · Hào Quang Bi Kịch, Vòng Xoáy Ký Ức & Đốm Lửa Linh Hồn",
    auraColors: ["#38bdf8", "#a855f7", "#f43f5e"],
  },
  kidnapped: {
    cardBadge: "🚨 BỊ BẮT CÓC",
    pngTag: "CON TIN PNG",
    caseRole: "🚨 NẠN NHÂN BỊ BẮT CÓC",
    modalPill: "🚨 NẠN NHÂN BỊ BẮT CÓC",
    modalBanner: "🚨 Hiệu ứng Tín Hiệu Giải Cứu · Sóng Định Vị Khẩn Cấp & Vòng Bảo Vệ Con Tin",
    auraColors: ["#f59e0b", "#a855f7", "#fde047"],
  },
  injured: {
    cardBadge: "🩹 BỊ THƯƠNG",
    pngTag: "BỊ THƯƠNG PNG",
    caseRole: "🩹 NẠN NHÂN BỊ THƯƠNG",
    modalPill: "🩹 NẠN NHÂN BỊ THƯƠNG",
    modalBanner: "🩹 Hiệu ứng Cấp Cứu Khẩn Cấp · Nhịp Tim Sinh Tồn & Lá Chắn Hồi Phục",
    auraColors: ["#fb923c", "#f43f5e", "#34d399"],
  },
  target: {
    cardBadge: "🎯 MỤC TIÊU",
    pngTag: "MỤC TIÊU PNG",
    caseRole: "🎯 MỤC TIÊU VỤ ÁN",
    modalPill: "🎯 MỤC TIÊU VỤ ÁN",
    modalBanner: "🎯 Hiệu ứng Tâm Ngắm Mục Tiêu · Đèn Chiếu Hiện Trường & Vòng Định Vị Tranh Đoạt",
    auraColors: ["#0ea5e9", "#fbbf24", "#38bdf8"],
  },
};

// Tự động Onboarding toàn bộ Nạn Nhân & Hung Thủ Manga đã dựng ảnh Toàn Thân (Full-Body PNG) vào Bách Khoa Nhân Vật!
function buildOnboardedCharacters() {
  const normKey = (s) =>
    (s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/\(.*?\)/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const seenNames = new Set(BASE_CHARACTERS.map((c) => normKey(c.name)));
  const seenPngs = new Set(BASE_CHARACTERS.map((c) => c.png));
  const merged = [...BASE_CHARACTERS];

  for (const cs of VOLUME_CASES) {
    const f = cs.forensic || {};
    const volStr = String(cs.volume || 1).padStart(2, "0");
    const pref = PREFECTURES[cs.prefectureCode];
    const prefName = pref ? pref.name : "Nhật Bản";

    // 1. Onboard Full-Body Victim PNG
    if (f.victimFullBody && f.victimPng && !seenPngs.has(f.victimPng)) {
      const primaryName = (cs.victim || "").split(",")[0].trim();
      const nk = normKey(primaryName);
      if (primaryName && nk && !seenNames.has(nk)) {
        seenNames.add(nk);
        seenPngs.add(f.victimPng);
        const vSt = f.victimStatus || "deceased";
        const vUi = VICTIM_STATUS_UI[vSt] || VICTIM_STATUS_UI.deceased;
        const tier = cs.severity === "S" ? "D" : "E";
        const power = cs.severity === "S" ? 46 + (cs.caseNum % 7) : 32 + (cs.caseNum % 11);
        const labelPrefix =
          vSt === "kidnapped" ? "Bị Bắt Cóc" : vSt === "injured" ? "Bị Thương" : vSt === "target" ? "Mục Tiêu" : "Nạn Nhân";
        merged.push({
          id: `manga_victim_${String(cs.caseNum).padStart(3, "0")}`,
          name: primaryName,
          jpName: cs.jpTitle || `Vụ #${String(cs.caseNum).padStart(3, "0")} · Tập ${volStr}`,
          alias: `${labelPrefix} · ${cs.shortTitle}`,
          tier,
          power,
          faction: "victim",
          victimStatus: vSt,
          factionLabel: `${labelPrefix} · Tập ${volStr}`,
          auraColors: vUi.auraColors,
          png: f.victimPng,
          stats: { iq: 52 + (cs.caseNum % 18), combat: 24 + (cs.caseNum % 20), gadgets: 26 + (cs.caseNum % 18), presence: cs.severity === "S" ? 80 : 66 },
          signature: f.victimCause || cs.shortTitle,
          quote: `Hồ sơ vụ án ${cs.shortTitle} (${cs.episode}) tại ${prefName}.`,
          bio: `${f.victimCause || cs.victim}. Xuất hiện trong ${cs.title} tại ${cs.location}.`,
          firstAppearance: cs.episode,
          prefectureCode: cs.prefectureCode,
          linkedCaseId: cs.id,
        });
      }
    }

    // 2. Onboard Full-Body Culprit PNG
    if (f.culpritFullBody && f.culpritPng && !seenPngs.has(f.culpritPng)) {
      const cName = (cs.culprit?.name || "").trim();
      const nk = normKey(cName);
      if (cName && nk && !seenNames.has(nk)) {
        seenNames.add(nk);
        seenPngs.add(f.culpritPng);
        const tier = cs.severity === "S" ? "B" : cs.severity === "A" ? "C" : "D";
        const power = cs.severity === "S" ? 78 + (cs.caseNum % 6) : cs.severity === "A" ? 66 + (cs.caseNum % 9) : 54 + (cs.caseNum % 10);
        merged.push({
          id: `manga_culprit_${String(cs.caseNum).padStart(3, "0")}`,
          name: cName,
          jpName: cs.jpTitle || `Vụ #${String(cs.caseNum).padStart(3, "0")} · Tập ${volStr}`,
          alias: `Hung thủ · ${cs.shortTitle}`,
          tier,
          power,
          faction: "culprit",
          factionLabel: `Hung Thủ · Tập ${volStr}`,
          auraColors: ["#ff2a55", "#9333ea", "#fbbf24"],
          png: f.culpritPng,
          stats: { iq: 74 + (cs.caseNum % 14), combat: 48 + (cs.caseNum % 26), gadgets: 68 + (cs.caseNum % 18), presence: cs.severity === "S" ? 84 : 72 },
          signature: cs.trick || cs.shortTitle,
          quote: cs.motive || `Động cơ gây án trong ${cs.shortTitle}.`,
          bio: `Hung thủ vụ án ${cs.title} tại ${cs.location}. Trạng thái: ${cs.culprit?.status || "Đã bị Conan phá giải"}.`,
          firstAppearance: cs.episode,
          prefectureCode: cs.prefectureCode,
          linkedCaseId: cs.id,
        });
      }
    }
  }
  return merged;
}

const CHARACTERS = buildOnboardedCharacters();
const CHAR_BY_ID = new Map(CHARACTERS.map((c) => [c.id, c]));
const CASE_BY_ID = new Map(CASES.map((c) => [c.id, c]));

// ============================================================================
// STATE
// ============================================================================
const state = {
  activeView: "characters",
  powerSurge: false,

  // Character filters
  tierFilter: "ALL",
  factionFilter: "all",
  sortBy: "tier",
  charQuery: "",

  // Map state
  eraFilter: "all",
  selectedVolume: null,
  regionFilter: "all",
  categoryFilter: "all",
  caseQuery: "",
  selectedPrefCode: null,
  spoilerMode: false,
  visibleCaseLimit: 24,
  mapLoaded: false,
  zoom: 1,
  panX: 0,
  panY: 0,
};

// ============================================================================
// UTILITIES
// ============================================================================
function normalizeVN(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ============================================================================
// NAVIGATION & POWER SURGE
// ============================================================================
function initNavigation() {
  document.getElementById("navCharCount").textContent = CHARACTERS.length;
  document.getElementById("heroTotalChars").textContent = CHARACTERS.length;
  document.getElementById("navCaseCount").textContent = CASES.length;
  document.getElementById("heroTotalCases").textContent = CASES.length;
  const wCount = Object.keys(WEAPONS).length;
  const navW = document.getElementById("navWeaponCount");
  if (navW) navW.textContent = wCount;
  const heroW = document.getElementById("heroTotalWeapons");
  if (heroW) heroW.textContent = wCount;

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("btnJumpMap").addEventListener("click", () => switchView("map"));

  const toggleSurge = () => {
    state.powerSurge = !state.powerSurge;
    document.body.classList.toggle("power-surge", state.powerSurge);
    const btn1 = document.getElementById("btnPowerSurge");
    const btn2 = document.getElementById("btnTierSurge");
    btn1.classList.toggle("is-surging", state.powerSurge);
    btn1.innerHTML = state.powerSurge
      ? "<span>🔥</span> Đang Bật Toàn Lực (Tắt)"
      : "<span>⚡</span> Kích Hoạt Toàn Lực (Power Surge)";
    btn2.textContent = state.powerSurge ? "🔥 Đang Bật Toàn Lực" : "⚡ Hiệu Ứng Toàn Lực";
  };

  document.getElementById("btnPowerSurge").addEventListener("click", toggleSurge);
  document.getElementById("btnTierSurge").addEventListener("click", toggleSurge);
}

function switchView(viewId) {
  state.activeView = viewId;
  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.view === viewId);
  });
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("is-active", sec.id === `view-${viewId}`);
  });
  if (viewId === "map" && !state.mapLoaded) {
    loadJapanMapSvg();
  }
}

// ============================================================================
// CHARACTER VIEW (S -> F)
// ============================================================================
function initCharacterControls() {
  // Tier strip
  const strip = document.getElementById("tierStrip");
  const counts = Object.fromEntries(TIER_ORDER.map((t) => [t, 0]));
  CHARACTERS.forEach((c) => {
    counts[c.tier] = (counts[c.tier] || 0) + 1;
  });

  const chips = [
    {
      code: "ALL",
      grade: "TẤT CẢ",
      label: "Đủ 7 cấp S → F",
      count: CHARACTERS.length,
      color: "#38bdf8",
    },
    ...TIER_ORDER.map((t) => ({
      code: t,
      grade: `CẤP ${t}`,
      label: TIER_CONFIG[t].name.split("·")[1].trim(),
      count: counts[t],
      color: TIER_CONFIG[t].color,
    })),
  ];

  strip.innerHTML = chips
    .map(
      (ch) => `
      <button type="button" class="tier-chip ${ch.code === "ALL" ? "is-active" : ""}" data-tier="${ch.code}" style="--chip-color:${ch.color}">
        <div class="tier-chip-top">
          <span class="tier-chip-grade">${ch.grade}</span>
          <span class="tier-chip-count">${ch.count}</span>
        </div>
        <span class="tier-chip-label">${escapeHtml(ch.label)}</span>
      </button>
    `
    )
    .join("");

  strip.addEventListener("click", (e) => {
    const btn = e.target.closest(".tier-chip");
    if (!btn) return;
    state.tierFilter = btn.dataset.tier;
    strip.querySelectorAll(".tier-chip").forEach((c) => c.classList.toggle("is-active", c === btn));
    renderCharacters();
  });

  // Faction select
  const factionSelect = document.getElementById("factionSelect");
  factionSelect.innerHTML = FACTIONS.map(
    (f) => `<option value="${f.id}">${escapeHtml(f.label)}</option>`
  ).join("");
  factionSelect.addEventListener("change", (e) => {
    state.factionFilter = e.target.value;
    renderCharacters();
  });

  // Sort select
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCharacters();
  });

  // Search input
  document.getElementById("charSearch").addEventListener("input", (e) => {
    state.charQuery = e.target.value.trim();
    renderCharacters();
  });
}

function getFilteredCharacters() {
  const q = normalizeVN(state.charQuery);
  let list = CHARACTERS.filter((c) => {
    if (state.tierFilter !== "ALL" && c.tier !== state.tierFilter) return false;
    if (state.factionFilter !== "all" && c.faction !== state.factionFilter) return false;
    if (q) {
      const hay = normalizeVN(`${c.name} ${c.jpName} ${c.alias} ${c.factionLabel} ${c.signature} ${c.tier}`);
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (state.sortBy === "tier") {
      const td = TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
      return td !== 0 ? td : b.power - a.power;
    }
    if (state.sortBy === "power") return b.power - a.power;
    return (b.stats[state.sortBy] || 0) - (a.stats[state.sortBy] || 0);
  });
  return list;
}

function renderCharacters() {
  const grid = document.getElementById("charactersGrid");
  const counter = document.getElementById("charResultCounter");
  const list = getFilteredCharacters();

  counter.textContent = `Hiển thị ${list.length} / ${CHARACTERS.length} nhân vật`;

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-secondary);">Không tìm thấy nhân vật phù hợp với bộ lọc hiện tại.</div>`;
    return;
  }

  grid.innerHTML = list
    .map((c) => {
      const tc = TIER_CONFIG[c.tier];
      const [c1, c2, c3] = c.auraColors;
      const isVictim = c.faction === "victim";
      const isCulprit = c.faction === "culprit";
      const vStatus = isVictim ? (c.victimStatus || "deceased") : null;
      const vUi = vStatus ? (VICTIM_STATUS_UI[vStatus] || VICTIM_STATUS_UI.deceased) : null;
      const roleClass = isVictim ? `is-victim-card victim-status-${vStatus}` : isCulprit ? "is-culprit-card" : "";
      const specialTag = isVictim
        ? `<span class="victim-fx-tag status-${vStatus}">${vUi.cardBadge}</span>`
        : isCulprit
        ? `<span class="culprit-fx-tag">🩸 HUNG THỦ</span>`
        : c.tier === "F"
        ? `<span class="comic-tag">💧 ?!?</span>`
        : "";
      const ring2 = c.tier === "S" || isVictim || isCulprit ? `<div class="aura-ring-2"></div>` : "";
      const embers = isVictim || isCulprit ? `<div class="${isCulprit ? "culprit-embers" : "victim-embers"}" aria-hidden="true"><i></i><i></i><i></i><i></i></div>` : "";
      return `
        <button type="button" class="char-card tier-${c.tier} ${roleClass}" data-char-id="${c.id}" style="--c1:${c1};--c2:${c2};--c3:${c3};">
          <div class="card-stage">
            <div class="aura-layer">
              <div class="aura-beams"></div>
              <div class="aura-ring"></div>
              ${ring2}
              ${embers}
            </div>
            <span class="card-tier-badge" style="background:${tc.badgeBg}">${c.tier}</span>
            <span class="card-power-score">⚡ ${c.power}</span>
            ${specialTag}
            <img src="${pngUrl(c.png)}" alt="${escapeHtml(c.name)} PNG" class="card-png" loading="lazy" decoding="async">
            <span class="card-png-tag">${isVictim ? vUi.pngTag : `ẢNH PNG · ${c.tier}`}</span>
          </div>
          <div class="card-body">
            <div class="card-meta-row">
              <span class="card-faction">${escapeHtml(c.factionLabel)}</span>
              <span class="card-jp">${escapeHtml(c.jpName)}</span>
            </div>
            <h3 class="card-name">${escapeHtml(c.name)}</h3>
            <p class="card-alias">${escapeHtml(c.alias)}</p>
            <div class="card-mini-stats">
              ${miniStat("IQ", c.stats.iq)}
              ${miniStat("VÕ", c.stats.combat)}
              ${miniStat("KỸ", c.stats.gadgets)}
              ${miniStat("UY", c.stats.presence)}
            </div>
          </div>
        </button>
      `;
    })
    .join("");
}

function miniStat(label, val) {
  return `
    <div class="mini-stat">
      <div class="mini-stat-top"><span>${label}</span><strong>${val}</strong></div>
      <div class="mini-bar"><i style="width:${val}%"></i></div>
    </div>
  `;
}

// ============================================================================
// TIER LIST BOARD VIEW (S -> F)
// ============================================================================
function renderTierListBoard() {
  const board = document.getElementById("tierlistBoard");
  board.innerHTML = TIER_ORDER.map((tier) => {
    const tc = TIER_CONFIG[tier];
    const members = CHARACTERS.filter((c) => c.tier === tier).sort((a, b) => b.power - a.power);
    return `
      <div class="tier-row">
        <div class="tier-row-label" style="background:${tc.badgeBg}">
          <span class="tier-row-grade">${tier}</span>
          <span class="tier-row-sub">${escapeHtml(tc.name.split("·")[1].trim())}</span>
          <span class="tier-row-sub">${members.length} nhân vật</span>
        </div>
        <div class="tier-row-items">
          ${members
            .map(
              (m) => `
              <button type="button" class="tier-avatar-btn" data-char-id="${m.id}" style="--c1:${m.auraColors[0]}" title="${escapeHtml(m.name)} (Power ${m.power})">
                <span class="tier-avatar-pwr">${m.power}</span>
                <img src="${pngUrl(m.png)}" alt="${escapeHtml(m.name)}" loading="lazy">
                <span class="tier-avatar-name">${escapeHtml(m.name)}</span>
              </button>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }).join("");
}

// ============================================================================
// CHARACTER DETAIL MODAL + LIVE CANVAS POWER AURA ENGINE
// ============================================================================
let auraAnimFrame = null;

function stopAuraCanvas() {
  if (auraAnimFrame) {
    cancelAnimationFrame(auraAnimFrame);
    auraAnimFrame = null;
  }
}

function startAuraCanvas(char) {
  stopAuraCanvas();
  const canvas = document.getElementById("auraCanvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const [c1, c2, c3] = char.auraColors;
  const isVictim = char.faction === "victim";
  const isCulprit = char.faction === "culprit";
  const isHighTier = char.tier === "S" || char.tier === "A" || isVictim || isCulprit;
  const isFunny = char.tier === "F" && !isVictim && !isCulprit;

  const count = char.tier === "S" ? 68 : isVictim ? 56 : isCulprit ? 52 : char.tier === "A" ? 50 : char.tier === "F" ? 26 : 34;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * (isHighTier ? 3.6 : 2.6) + 1.2,
    vy: -(Math.random() * (isVictim ? 1.8 : isHighTier ? 2.4 : 1.3) + 0.55),
    vx: (Math.random() - 0.5) * 0.95,
    alpha: Math.random() * 0.82 + 0.18,
    color: [c1, c2, c3][Math.floor(Math.random() * 3)],
  }));

  const shockwaves = [];
  let tick = 0;

  function drawLightning(overrideColor) {
    ctx.save();
    ctx.strokeStyle = overrideColor || c3;
    ctx.shadowColor = c1;
    ctx.shadowBlur = 16;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    let lx = w * 0.5 + (Math.random() - 0.5) * 140;
    let ly = h * 0.86;
    ctx.moveTo(lx, ly);
    for (let i = 0; i < 6; i++) {
      lx += (Math.random() - 0.5) * 44;
      ly -= 48 + Math.random() * 20;
      ctx.lineTo(lx, ly);
    }
    ctx.stroke();
    ctx.restore();
  }

  function frame() {
    tick++;
    ctx.clearRect(0, 0, w, h);

    // Soft pulsing core energy aura
    const pulse = 1 + Math.sin(tick * 0.06) * 0.09;
    const grad = ctx.createRadialGradient(w / 2, h * 0.56, 18, w / 2, h * 0.56, 182 * pulse);
    grad.addColorStop(0, `${c1}52`);
    grad.addColorStop(0.55, `${c2}28`);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Spectral expanding shockwave rings for Victims & Culprits
    if ((isVictim || isCulprit) && tick % 44 === 0) {
      shockwaves.push({ r: 34, alpha: 0.72, color: isVictim ? c1 : "#ff2a55" });
    }
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += 2.1;
      sw.alpha -= 0.012;
      if (sw.alpha <= 0) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = sw.alpha;
      ctx.lineWidth = 2;
      ctx.shadowColor = sw.color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.52, sw.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const p of particles) {
      p.x += p.vx + Math.sin(tick * 0.045 + p.y * 0.022) * (isVictim ? 0.7 : 0.45);
      p.y += p.vy;
      if (p.y < -12) {
        p.y = h + 12;
        p.x = w * 0.14 + Math.random() * w * 0.72;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = isHighTier ? 14 : 6;
      ctx.beginPath();
      if (isFunny) {
        ctx.arc(p.x, p.y, p.r * 1.4, 0, Math.PI * 2);
      } else {
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
    }

    if (char.tier === "S" && tick % 18 === 0) {
      drawLightning();
    } else if (isVictim && tick % 28 === 0) {
      drawLightning("#38bdf8");
    } else if (isCulprit && tick % 26 === 0) {
      drawLightning("#ff2a55");
    } else if (char.tier === "A" && tick % 34 === 0) {
      drawLightning();
    }

    auraAnimFrame = requestAnimationFrame(frame);
  }

  frame();
}

function renderRadarChart(stats, color1, color2) {
  const svg = document.getElementById("radarSvg");
  const cx = 110;
  const cy = 110;
  const R = 74;
  const axes = [
    { key: "iq", label: "Trí tuệ", angle: -Math.PI / 2 },
    { key: "combat", label: "Võ thuật", angle: 0 },
    { key: "gadgets", label: "Trang bị", angle: Math.PI / 2 },
    { key: "presence", label: "Khí chất", angle: Math.PI },
  ];

  const rings = [0.25, 0.5, 0.75, 1]
    .map((scale) => {
      const pts = axes
        .map((a) => `${(cx + Math.cos(a.angle) * R * scale).toFixed(1)},${(cy + Math.sin(a.angle) * R * scale).toFixed(1)}`)
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    })
    .join("");

  const spokes = axes
    .map((a) => {
      const x2 = cx + Math.cos(a.angle) * R;
      const y2 = cy + Math.sin(a.angle) * R;
      return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>`;
    })
    .join("");

  const polyPts = axes
    .map((a) => {
      const v = (stats[a.key] || 0) / 100;
      return `${(cx + Math.cos(a.angle) * R * v).toFixed(1)},${(cy + Math.sin(a.angle) * R * v).toFixed(1)}`;
    })
    .join(" ");

  const labels = axes
    .map((a) => {
      const lx = cx + Math.cos(a.angle) * (R + 20);
      const ly = cy + Math.sin(a.angle) * (R + 18);
      return `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="central">${a.label}</text>`;
    })
    .join("");

  svg.innerHTML = `
    <defs>
      <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color1}" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="${color2}" stop-opacity="0.45"/>
      </linearGradient>
    </defs>
    ${rings}
    ${spokes}
    <polygon points="${polyPts}" fill="url(#radarGrad)" stroke="${color1}" stroke-width="2.2"/>
    ${labels}
  `;
}

function openCharacterDialog(charId) {
  const char = CHAR_BY_ID.get(charId);
  if (!char) return;
  openCharacterDialogObject(char);
}

function openCaseActorDialog(caseId, role) {
  const cs = CASE_BY_ID.get(caseId);
  if (!cs) return;
  const f = getCaseForensics(cs);
  const pref = PREFECTURES[cs.prefectureCode];
  const isVictim = role === "victim";
  const baseChar = CHAR_BY_ID.get(isVictim ? f.victimCharId : f.culpritCharId);

  // If this is a known named character (not generic placeholder), open their profile with case PNG & status override if present
  if (baseChar && baseChar.id !== "victim_mystery_silhouette" && baseChar.id !== "hanzawa") {
    const overridePng = isVictim ? f.victimPng : f.culpritPng;
    const overrides = {};
    if (overridePng) overrides.png = overridePng;
    if (isVictim) {
      const vSt = f.victimStatus || baseChar.victimStatus || "deceased";
      overrides.victimStatus = vSt;
      overrides.auraColors = (VICTIM_STATUS_UI[vSt] || VICTIM_STATUS_UI.deceased).auraColors;
    }
    openCharacterDialogObject({ ...baseChar, ...overrides }, [cs]);
    return;
  }

  const vSt = f.victimStatus || "deceased";
  const vUi = VICTIM_STATUS_UI[vSt] || VICTIM_STATUS_UI.deceased;
  const sevTier = cs.severity === "S" ? (isVictim ? "D" : "A") : cs.severity === "A" ? (isVictim ? "E" : "B") : (isVictim ? "E" : "C");
  const synthetic = isVictim
    ? {
        id: `case_victim_${cs.id}`,
        name: cs.victim,
        jpName: cs.jpTitle || `Vụ #${String(cs.caseNum || "").padStart(3, "0")}`,
        alias: `${vUi.caseRole} · ${cs.title}`,
        tier: sevTier,
        power: cs.severity === "S" ? 48 : 36,
        faction: "victim",
        victimStatus: vSt,
        factionLabel: `${vUi.cardBadge} · ${pref ? pref.name : "Nhật Bản"}`,
        auraColors: vUi.auraColors,
        png: f.victimPng || "assets/characters/victim_mystery_silhouette.png",
        stats: { iq: 56, combat: 32, gadgets: 34, presence: cs.severity === "S" ? 84 : 72 },
        signature: `Tình trạng: ${f.victimCause} · Hung khí liên quan: ${f.weapon.name}`,
        quote: `Hồ sơ vụ án ${cs.episode} — Sự thật luôn chỉ có một!`,
        bio: `${cs.summary} Địa điểm: ${cs.location}.`,
        firstAppearance: cs.episode,
        prefectureCode: cs.prefectureCode,
      }
    : {
        id: `case_culprit_${cs.id}`,
        name: cs.culprit.name,
        jpName: cs.jpTitle || `Vụ #${String(cs.caseNum || "").padStart(3, "0")}`,
        alias: `${cs.culprit.alias} · ${cs.culprit.occupation}`,
        tier: sevTier,
        power: cs.severity === "S" ? 86 : cs.severity === "A" ? 78 : 70,
        faction: "culprit",
        factionLabel: `Hung Thủ · ${pref ? pref.name : "Nhật Bản"}`,
        auraColors: ["#ff2a55", "#9333ea", "#fbbf24"],
        png: f.culpritPng || "assets/characters/hanzawa.png",
        stats: { iq: 82, combat: 64, gadgets: 78, presence: 84 },
        signature: `Hung khí: ${f.weapon.name} · Thủ pháp: ${cs.trick}`,
        quote: `Động cơ gây án: ${cs.motive}`,
        bio: `Hung thủ vụ án ${cs.title} (${cs.episode}) tại ${cs.location}. Trạng thái: ${cs.culprit.status}.`,
        firstAppearance: cs.episode,
        prefectureCode: cs.prefectureCode,
      };
  openCharacterDialogObject(synthetic, [cs]);
}

function openCharacterDialogObject(char, extraLinkedCases = []) {
  const tc = TIER_CONFIG[char.tier] || TIER_CONFIG.E;
  const dialog = document.getElementById("charDialog");
  const shell = document.getElementById("dialogShell");

  shell.style.setProperty("--c1", char.auraColors[0]);
  shell.style.setProperty("--c2", char.auraColors[1]);
  shell.style.setProperty("--c3", char.auraColors[2]);

  const img = document.getElementById("dialogCharImg");
  img.src = pngUrl(char.png);
  img.alt = `${char.name} PNG`;

  const stamp = document.getElementById("dialogTierStamp");
  stamp.textContent = char.tier;
  stamp.style.background = tc.badgeBg;

  const vUi = char.faction === "victim" ? (VICTIM_STATUS_UI[char.victimStatus || "deceased"] || VICTIM_STATUS_UI.deceased) : null;
  document.getElementById("dialogPowerPill").textContent =
    vUi
      ? `${vUi.modalPill} · CẤP ${char.tier} (${char.power}/100)`
      : `CẤP ${char.tier} · SỨC MẠNH ${char.power}/100`;
  document.getElementById("dialogFaction").textContent = char.factionLabel;
  document.getElementById("dialogFirstApp").textContent = `Xuất hiện: ${char.firstAppearance}`;
  document.getElementById("dialogCharName").textContent = char.name;
  document.getElementById("dialogJpName").textContent = char.jpName;
  document.getElementById("dialogAlias").textContent = char.alias;
  document.getElementById("dialogQuote").textContent = `“${char.quote}”`;
  document.getElementById("dialogEffectBanner").textContent =
    vUi
      ? vUi.modalBanner
      : char.faction === "culprit"
      ? `🩸 Hiệu ứng Ám Khí Hung Thủ · Hắc Viêm Đỏ Thẫm & Sóng Xung Kích Nguy Hiểm`
      : `✨ Hiệu ứng ${tc.name}: ${tc.effectLabel}`;
  document.getElementById("dialogSignature").textContent = char.signature;
  document.getElementById("dialogBio").textContent = char.bio;

  renderRadarChart(char.stats, char.auraColors[0], char.auraColors[1]);

  const statDefs = [
    ["Trí tuệ & Suy luận", char.stats.iq],
    ["Võ thuật & Thể lực", char.stats.combat],
    ["Trang bị & Kỹ năng đặc biệt", char.stats.gadgets],
    ["Khí chất & Độ ảnh hưởng", char.stats.presence],
  ];
  document.getElementById("dialogBars").innerHTML = statDefs
    .map(
      ([lbl, v]) => `
      <div class="dbar-item">
        <div class="dbar-label"><span>${lbl}</span><strong>${v}/100</strong></div>
        <div class="dbar-track"><div class="dbar-fill" style="width:${v}%"></div></div>
      </div>
    `
    )
    .join("");

  // Linked cases on Japan map (as investigator, culprit, victim, onboarded case, or related character)
  const linkedCases = extraLinkedCases.length
    ? extraLinkedCases
    : char.linkedCaseId && CASE_BY_ID.has(char.linkedCaseId)
    ? [CASE_BY_ID.get(char.linkedCaseId)]
    : CASES.filter((cs) => {
        const f = getCaseForensics(cs);
        return (
          cs.investigators.includes(char.id) ||
          f.culpritCharId === char.id ||
          f.victimCharId === char.id ||
          f.extraRelated.includes(char.id)
        );
      });
  const casesBlock = document.getElementById("dialogCasesBlock");
  const linksEl = document.getElementById("dialogCaseLinks");
  if (linkedCases.length) {
    casesBlock.hidden = false;
    linksEl.innerHTML = linkedCases
      .slice(0, 6)
      .map((cs) => {
        const pref = PREFECTURES[cs.prefectureCode];
        return `<button type="button" class="case-jump-btn" data-pref-code="${cs.prefectureCode}">📍 ${escapeHtml(pref.name)}: ${escapeHtml(cs.title)}</button>`;
      })
      .join("");
  } else {
    casesBlock.hidden = true;
  }

  dialog.showModal();
  startAuraCanvas(char);
}

function initDialogHandlers() {
  const dialog = document.getElementById("charDialog");
  document.getElementById("dialogCloseBtn").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    stopAuraCanvas();
    dialog.returnValue = "";
  });

  // Modern Web Guidance light-dismiss fallback for browsers without native closedBy (e.g. Safari)
  const attachLightDismissFallback = (dlg) => {
    if (!dlg || "closedBy" in HTMLDialogElement.prototype) return;
    const outside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dlg.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e);
    });
    dlg.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) dlg.close();
    });
  };
  attachLightDismissFallback(dialog);

  const sceneDialog = document.getElementById("sceneDialog");
  document.getElementById("sceneCloseBtn")?.addEventListener("click", () => sceneDialog.close());
  attachLightDismissFallback(sceneDialog);

  // Click delegation for opening character modal, case actor modal (with live Canvas aura!), scene lightbox, or jumping to map prefecture
  document.addEventListener("click", (e) => {
    const caseActorBtn = e.target.closest("[data-case-actor]");
    if (caseActorBtn) {
      if (caseActorBtn.classList.contains("is-blurred")) return;
      const [cid, role] = caseActorBtn.dataset.caseActor.split("|");
      openCaseActorDialog(cid, role);
      return;
    }
    const sceneBtn = e.target.closest("[data-scene-img]");
    if (sceneBtn && sceneDialog) {
      if (sceneBtn.classList.contains("is-blurred")) return;
      document.getElementById("sceneDialogImg").src = sceneBtn.dataset.sceneImg;
      document.getElementById("sceneDialogImg").alt = sceneBtn.dataset.sceneTitle || "Ảnh hiện trường";
      document.getElementById("sceneDialogTitle").textContent = sceneBtn.dataset.sceneTitle || "Ảnh Hiện Trường Vụ Án";
      document.getElementById("sceneDialogCaption").textContent = sceneBtn.dataset.sceneCaption || "";
      sceneDialog.showModal();
      return;
    }
    const trigger = e.target.closest("[data-char-id]");
    if (trigger) {
      if (trigger.classList.contains("is-blurred")) return;
      openCharacterDialog(trigger.dataset.charId);
      return;
    }
    const jump = e.target.closest(".case-jump-btn");
    if (jump) {
      const code = Number(jump.dataset.prefCode);
      if (dialog.open) dialog.close();
      switchView("map");
      selectPrefecture(code);
    }
  });
}

// ============================================================================
// JAPAN 47-PREFECTURE INTERACTIVE CRIME MAP
// ============================================================================
function initMapControls() {
  // Timeline Era / Volume Range pills (Vol. 01 -> 108 + 27 Movies)
  const eWrap = document.getElementById("eraPills");
  if (eWrap) {
    eWrap.innerHTML = ERAS.map(
      (er) =>
        `<button type="button" class="filter-pill cat-pill ${er.id === "all" ? "is-active" : ""}" data-era="${er.id}" style="--pill-color:#ffd166">📚 ${escapeHtml(er.label)}</button>`
    ).join("");
    eWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-era]");
      if (!btn) return;
      state.eraFilter = btn.dataset.era;
      state.selectedVolume = null;
      eWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateVolumeGridActive();
      updateMapVisuals();
      renderDossierPanel();
    });
  }

  // Volume 01 -> 108 Quick Grid (grouped 1 button per Volume showing exact case count!)
  const vGrid = document.getElementById("volumeGrid");
  if (vGrid) {
    const volButtons = [];
    for (let v = 1; v <= 108; v++) {
      const vCases = VOLUME_CASES.filter((vc) => (vc.volumes ? vc.volumes.includes(v) : vc.volume === v));
      const num = String(v).padStart(2, "0");
      const primaryCat = vCases.some((x) => x.category === "bo")
        ? "bo"
        : vCases.some((x) => x.category === "kid")
        ? "kid"
        : vCases.some((x) => x.category === "regional")
        ? "regional"
        : "classic";
      const titlesPreview = vCases.map((x) => `• ${x.shortTitle}`).join("\n");
      volButtons.push(
        `<button type="button" class="vol-btn cat-${primaryCat}" data-vol="${v}" title="Tập ${num} (${vCases.length} vụ án):\n${escapeHtml(titlesPreview)}"><span>T.${num}</span><small>${vCases.length}</small></button>`
      );
    }
    vGrid.innerHTML = volButtons.join("");
    vGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vol]");
      if (!btn) return;
      const vol = Number(btn.dataset.vol);
      state.visibleCaseLimit = 24;
      if (state.selectedVolume === vol) {
        state.selectedVolume = null;
        state.selectedPrefCode = null;
      } else {
        state.selectedVolume = vol;
        state.selectedPrefCode = null;
        state.eraFilter = "all";
        state.regionFilter = "all";
        state.categoryFilter = "all";
        document.querySelectorAll("#eraPills .filter-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.era === "all"));
        document.querySelectorAll("#regionPills .filter-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.region === "all"));
        document.querySelectorAll("#categoryPills .filter-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === "all"));
      }
      updateVolumeGridActive();
      updateMapVisuals();
      renderDossierPanel();
      document.getElementById("dossierPanel")?.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Region pills
  const rWrap = document.getElementById("regionPills");
  rWrap.innerHTML = REGIONS.map(
    (r) => `<button type="button" class="filter-pill ${r.id === "all" ? "is-active" : ""}" data-region="${r.id}">${escapeHtml(r.label)}</button>`
  ).join("");
  rWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-region]");
    if (!btn) return;
    state.regionFilter = btn.dataset.region;
    state.selectedPrefCode = null;
    rWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
    updateMapVisuals();
    renderDossierPanel();
  });

  // Category pills
  const cWrap = document.getElementById("categoryPills");
  cWrap.innerHTML =
    `<button type="button" class="filter-pill cat-pill is-active" data-cat="all" style="--pill-color:#38bdf8">Tất cả loại án</button>` +
    Object.entries(CASE_CATEGORIES)
      .map(
        ([id, cfg]) =>
          `<button type="button" class="filter-pill cat-pill" data-cat="${id}" style="--pill-color:${cfg.color}">${escapeHtml(cfg.label)}</button>`
      )
      .join("");
  cWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.categoryFilter = btn.dataset.cat;
    cWrap.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
    updateMapVisuals();
    renderDossierPanel();
  });

  // Search box
  document.getElementById("caseSearch").addEventListener("input", (e) => {
    state.caseQuery = e.target.value.trim();
    updateMapVisuals();
    renderDossierPanel();
  });

  // Spoiler toggle
  document.getElementById("spoilerToggle").addEventListener("change", (e) => {
    state.spoilerMode = e.target.checked;
    renderDossierPanel();
  });

  // Quick Hotspots bar
  const hotspots = [13, 20, 27, 26, 10, 1, 14, 31, 47];
  const hsWrap = document.getElementById("mapQuickHotspots");
  hsWrap.innerHTML =
    `<span class="hotspot-label">🔥 Điểm nóng án mạng:</span>` +
    hotspots
      .map((code) => {
        const p = PREFECTURES[code];
        const cnt = CASES.filter((c) => c.prefectureCode === code).length;
        return `<button type="button" class="hotspot-btn" data-hotspot="${code}">${escapeHtml(p.name)} (${cnt})</button>`;
      })
      .join("");

  hsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-hotspot]");
    if (!btn) return;
    selectPrefecture(Number(btn.dataset.hotspot));
  });

  // Zoom & Pan controls
  const applyTransform = () => {
    const wrap = document.getElementById("mapCanvasWrap");
    wrap.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
  };

  document.getElementById("zoomInBtn").addEventListener("click", () => {
    state.zoom = Math.min(2.6, +(state.zoom + 0.3).toFixed(2));
    applyTransform();
  });
  document.getElementById("zoomOutBtn").addEventListener("click", () => {
    state.zoom = Math.max(0.85, +(state.zoom - 0.3).toFixed(2));
    if (state.zoom <= 1) {
      state.panX = 0;
      state.panY = 0;
    }
    applyTransform();
  });
  document.getElementById("zoomResetBtn").addEventListener("click", () => {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyTransform();
  });

  // Drag to pan when zoomed
  const viewport = document.getElementById("mapViewport");
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  viewport.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".prefecture") || e.target.closest(".crime-pin-group")) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = state.panX;
    origY = state.panY;
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    state.panX = origX + (e.clientX - startX);
    state.panY = origY + (e.clientY - startY);
    applyTransform();
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });
}

function updateVolumeGridActive() {
  document.querySelectorAll("#volumeGrid .vol-btn").forEach((b) => {
    b.classList.toggle("is-active", Number(b.dataset.vol) === state.selectedVolume);
  });
}

function getFilteredCases() {
  const q = normalizeVN(state.caseQuery);
  return CASES.filter((cs) => {
    const pref = PREFECTURES[cs.prefectureCode];
    if (state.selectedVolume) {
      const inVol = cs.volumes ? cs.volumes.includes(state.selectedVolume) : cs.volume === state.selectedVolume;
      if (!inVol) return false;
    }
    if (state.eraFilter !== "all" && getCaseEra(cs) !== state.eraFilter) return false;
    if (state.regionFilter !== "all" && pref.region !== state.regionFilter) return false;
    if (state.categoryFilter !== "all" && cs.category !== state.categoryFilter) return false;
    if (q) {
      const hay = normalizeVN(
        `${cs.title} ${cs.enTitle || ""} ${cs.episode} ${cs.jpTitle} ${cs.location} ${pref.name} ${pref.jp} ${cs.culprit.name} ${cs.culprit.alias} ${cs.trick} ${cs.motive} ${cs.victim} ${(cs.chapters || []).join(" ")}`
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

async function loadJapanMapSvg() {
  const wrap = document.getElementById("mapCanvasWrap");
  try {
    const resp = await fetch("assets/japan-map.svg");
    const svgText = await resp.text();
    wrap.innerHTML = svgText;
    const svg = wrap.querySelector("svg");
    svg.setAttribute("aria-label", "Bản đồ 47 tỉnh thành Nhật Bản");

    // Strip inline fill/stroke attributes so CSS rules control theming cleanly
    svg.querySelectorAll(".prefecture").forEach((g) => {
      g.removeAttribute("fill");
      g.removeAttribute("stroke");
      g.removeAttribute("stroke-width");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      const code = Number(g.dataset.code);
      const pref = PREFECTURES[code];
      if (pref) {
        g.setAttribute("aria-label", `Tỉnh ${pref.name} (${pref.jp})`);
      }

      g.addEventListener("click", () => selectPrefecture(code));
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectPrefecture(code);
        }
      });
      g.addEventListener("pointerenter", (ev) => showMapTooltip(code, ev));
      g.addEventListener("pointermove", (ev) => positionMapTooltip(ev));
      g.addEventListener("pointerleave", hideMapTooltip);
    });

    // Add dedicated pin layer inside the .prefectures <g> so coordinates match!
    const prefContainer = svg.querySelector(".prefectures");
    const pinLayer = document.createElementNS("http://www.w3.org/2000/svg", "g");
    pinLayer.setAttribute("class", "crime-pins-layer");
    prefContainer.appendChild(pinLayer);

    state.mapLoaded = true;
    updateMapVisuals();
    renderDossierPanel();
  } catch (err) {
    wrap.innerHTML = `<div class="map-loading">Không thể tải bản đồ SVG (${escapeHtml(err.message)}).</div>`;
  }
}

function getPrefectureCenter(prefGroup) {
  const bbox = prefGroup.getBBox();
  // Extract translate(tx, ty) from transform attribute
  const tf = prefGroup.getAttribute("transform") || "";
  const m = tf.match(/translate\(\s*([-\d.]+)[,\s]+([-\d.]+)\s*\)/);
  const tx = m ? parseFloat(m[1]) : 0;
  const ty = m ? parseFloat(m[2]) : 0;

  // Fine-tune multi-island prefectures (Tokyo has Ogasawara islands far south; Okinawa / Kagoshima / Nagasaki have tiny islands)
  const code = Number(prefGroup.dataset.code);
  const manualOffsets = {
    13: { x: tx + 42, y: ty + 16 }, // Mainland Tokyo
    47: { x: tx + 286, y: ty + 24 }, // Okinawa main island
    46: { x: tx + 45, y: ty + 882 }, // Kagoshima mainland
    1: { x: tx + bbox.x + bbox.width * 0.44, y: ty + bbox.y + bbox.height * 0.56 }, // Hokkaido center
  };
  if (manualOffsets[code]) return manualOffsets[code];

  return {
    x: tx + bbox.x + bbox.width / 2,
    y: ty + bbox.y + bbox.height / 2,
  };
}

function updateMapVisuals() {
  if (!state.mapLoaded) return;
  const svg = document.querySelector("#mapCanvasWrap svg");
  if (!svg) return;

  const filtered = getFilteredCases();
  const countByPref = new Map();
  filtered.forEach((c) => {
    countByPref.set(c.prefectureCode, (countByPref.get(c.prefectureCode) || 0) + 1);
  });

  const pinLayer = svg.querySelector(".crime-pins-layer");
  pinLayer.innerHTML = "";

  svg.querySelectorAll(".prefecture").forEach((g) => {
    const code = Number(g.dataset.code);
    const pref = PREFECTURES[code];
    const cnt = countByPref.get(code) || 0;

    let heat = "0";
    if (cnt >= 5) heat = "5";
    else if (cnt >= 3) heat = "3";
    else if (cnt === 2) heat = "2";
    else if (cnt === 1) heat = "1";
    g.dataset.heat = heat;

    const inRegion = state.regionFilter === "all" || (pref && pref.region === state.regionFilter);
    g.classList.toggle("is-dimmed", !inRegion);
    g.classList.toggle("is-selected", state.selectedPrefCode === code);

    if (cnt > 0 && inRegion) {
      const pt = getPrefectureCenter(g);
      const pinG = document.createElementNS("http://www.w3.org/2000/svg", "g");
      pinG.setAttribute("class", `crime-pin-group ${state.selectedPrefCode === code ? "is-selected" : ""}`);
      pinG.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

      const r = cnt >= 5 ? 11.5 : cnt >= 3 ? 10 : 8.5;
      pinG.innerHTML = `
        <circle class="crime-pin-pulse" r="${r + 2}" />
        <circle class="crime-pin-core" r="${r}" />
        <text class="crime-pin-count">${cnt}</text>
      `;
      pinG.addEventListener("click", (ev) => {
        ev.stopPropagation();
        selectPrefecture(code);
      });
      pinG.addEventListener("pointerenter", (ev) => showMapTooltip(code, ev));
      pinG.addEventListener("pointermove", (ev) => positionMapTooltip(ev));
      pinG.addEventListener("pointerleave", hideMapTooltip);
      pinLayer.appendChild(pinG);
    }
  });

  // Update hotspot pills active state
  document.querySelectorAll(".hotspot-btn").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.hotspot) === state.selectedPrefCode);
  });
}

function showMapTooltip(code, ev) {
  const pref = PREFECTURES[code];
  if (!pref) return;
  const filtered = getFilteredCases().filter((c) => c.prefectureCode === code);
  const tt = document.getElementById("mapTooltip");
  tt.innerHTML = `
    <strong>${escapeHtml(pref.name)} (${escapeHtml(pref.jp)})</strong>
    <span class="tt-sub">${filtered.length ? `🚨 ${filtered.length} vụ án được ghi nhận` : "Chưa có vụ án trong bộ lọc"}</span>
    <div class="tt-police">👮 ${escapeHtml(pref.police)}</div>
  `;
  tt.hidden = false;
  positionMapTooltip(ev);
}

function positionMapTooltip(ev) {
  const tt = document.getElementById("mapTooltip");
  const vp = document.getElementById("mapViewport").getBoundingClientRect();
  const x = Math.min(vp.width - 265, Math.max(10, ev.clientX - vp.left + 16));
  const y = Math.min(vp.height - 95, Math.max(10, ev.clientY - vp.top - 12));
  tt.style.left = `${x}px`;
  tt.style.top = `${y}px`;
}

function hideMapTooltip() {
  document.getElementById("mapTooltip").hidden = true;
}

function selectPrefecture(code) {
  state.selectedVolume = null;
  state.selectedPrefCode = code;
  state.visibleCaseLimit = 24;
  updateVolumeGridActive();
  updateMapVisuals();
  renderDossierPanel();
}

function renderDossierPanel() {
  const panel = document.getElementById("dossierPanel");
  const filtered = getFilteredCases();

  let headerHtml = "";
  let casesToShow = filtered;

  if (state.selectedVolume) {
    const volStr = String(state.selectedVolume).padStart(2, "0");
    const prefsInVol = [...new Set(casesToShow.map((c) => PREFECTURES[c.prefectureCode]?.name).filter(Boolean))];
    headerHtml = `
      <div class="dossier-head">
        <div>
          <span class="dossier-pref-jp">TRUYỆN TRANH THÁM TỬ LỪNG DANH CONAN · TẬP ${volStr}</span>
          <h3 class="dossier-pref-name">Tập ${volStr} · ${casesToShow.length} Vụ Án Chính Truyện</h3>
          <p class="dossier-police">📍 Các tỉnh xuất hiện trong Tập ${volStr}: ${escapeHtml(prefsInVol.join(", ") || "Tokyo")}</p>
        </div>
        <button type="button" class="btn-reset-pref" id="btnShowAllCases">← Xem tất cả (${CASES.length})</button>
      </div>
    `;
  } else if (state.selectedPrefCode && PREFECTURES[state.selectedPrefCode]) {
    const pref = PREFECTURES[state.selectedPrefCode];
    casesToShow = filtered.filter((c) => c.prefectureCode === state.selectedPrefCode);
    headerHtml = `
      <div class="dossier-head">
        <div>
          <span class="dossier-pref-jp">MÃ TỈNH #${String(pref.code).padStart(2, "0")} · ${escapeHtml(pref.jp)}</span>
          <h3 class="dossier-pref-name">Tỉnh ${escapeHtml(pref.name)} (${casesToShow.length} vụ án)</h3>
          <p class="dossier-police">👮 ${escapeHtml(pref.police)}</p>
        </div>
        <button type="button" class="btn-reset-pref" id="btnShowAllCases">← Xem tất cả (${filtered.length})</button>
      </div>
    `;
  } else {
    const coveredPrefs = new Set(filtered.map((c) => c.prefectureCode)).size;
    headerHtml = `
      <div class="dossier-head">
        <div>
          <span class="dossier-pref-jp">HỒ SƠ VỤ ÁN TOÀN QUỐC · TẬP 01 → TẬP 108 + 27 PHIM ĐIỆN ẢNH</span>
          <h3 class="dossier-pref-name">${filtered.length} Vụ Án · ${coveredPrefs} Tỉnh Thành</h3>
          <p class="dossier-police">Chọn số Tập (T.01 → T.108) ở lưới trên để xem trọn bộ 3–5 vụ án của từng tập Manga, hoặc nhấn vào từng tỉnh trên bản đồ.</p>
        </div>
      </div>
    `;
  }

  if (!casesToShow.length) {
    panel.innerHTML =
      headerHtml +
      `<div style="padding:2rem 1rem;text-align:center;color:var(--text-secondary);">
        <p style="font-size:1.5rem;margin:0 0 0.5rem;">🕊️</p>
        <p style="margin:0;">Chưa có vụ án lớn nào trong bộ lọc hiện tại tại khu vực này — thật hiếm hoi khi Conan chưa ghé qua đây!</p>
      </div>`;
  } else {
    const visibleSlice = casesToShow.slice(0, state.visibleCaseLimit);
    const remaining = casesToShow.length - visibleSlice.length;
    const cardsHtml = visibleSlice
      .map((cs) => {
        const pref = PREFECTURES[cs.prefectureCode];
        const cat = CASE_CATEGORIES[cs.category];
        const f = getCaseForensics(cs);
        const culpritChar = CHAR_BY_ID.get(f.culpritCharId) || CHAR_BY_ID.get("hanzawa");
        const victimChar = CHAR_BY_ID.get(f.victimCharId) || CHAR_BY_ID.get("victim_mystery_silhouette");

        const hasMangaScene = Boolean(f.scenePng);
        const isColorAnimeScene = Boolean(f.sceneColorAnime);
        const sceneImgSrc = hasMangaScene ? pngUrl(f.scenePng) : pngUrl(f.scene.png);
        const sceneStampText = isColorAnimeScene
          ? `🎬 HIỆN TRƯỜNG · VỤ #${String(cs.caseNum || "").padStart(3, "0")}`
          : hasMangaScene
          ? `📖 HIỆN TRƯỜNG TRUYỆN · VỤ #${String(cs.caseNum || "").padStart(3, "0")}`
          : (f.scene.status || "📸 ẢNH NẠN NHÂN & HIỆN TRƯỜNG");
        const sceneCaptionText = hasMangaScene
          ? `${cs.shortTitle || cs.title} · Nạn nhân: ${cs.victim}`
          : f.scene.caption;

        const vStatus = f.victimStatus || "deceased";
        const vUi = VICTIM_STATUS_UI[vStatus] || VICTIM_STATUS_UI.deceased;
        const hasMangaVictim = Boolean(f.victimPng);
        const isVictimCutout = Boolean(f.victimCutout);
        const victimImgSrc = hasMangaVictim ? pngUrl(f.victimPng) : pngUrl(victimChar.png);

        const hasMangaCulprit = Boolean(f.culpritPng);
        const isCulpritCutout = Boolean(f.culpritCutout);
        const culpritImgSrc = hasMangaCulprit ? pngUrl(f.culpritPng) : pngUrl(culpritChar.png);

        // Deduplicate all related characters (investigators + extra witnesses/BO/allies)
        const relatedIds = [...new Set([...cs.investigators, ...f.extraRelated])];
        const invHtml = relatedIds
          .map((cid) => {
            const ch = CHAR_BY_ID.get(cid);
            if (!ch) return "";
            return `
              <button type="button" class="inv-chip" data-char-id="${ch.id}" title="Xem hồ sơ ${escapeHtml(ch.name)}">
                <img src="${pngUrl(ch.png)}" alt="${escapeHtml(ch.name)}" loading="lazy">
                <span>${escapeHtml(ch.name)}</span>
              </button>
            `;
          })
          .join("");

        return `
          <article class="case-card">
            <div class="case-card-top">
              <span class="case-badge sev-${cs.severity}">ĐỘ KHÓ ${cs.severity}</span>
              <span class="case-badge" style="background:${cat.color}22;color:${cat.color};border:1px solid ${cat.color}66">${escapeHtml(cat.label)}</span>
              <button type="button" class="case-pref-pill" data-select-pref="${pref.code}">📍 ${escapeHtml(pref.name)}</button>
              <span class="case-ep">${escapeHtml(cs.episode)}</span>
            </div>
            <h4 class="case-title">${escapeHtml(cs.title)}</h4>
            <div class="case-loc">🗺️ ${escapeHtml(cs.location)}${cs.jpTitle ? ` · <span style="color:var(--text-muted)">${escapeHtml(cs.jpTitle)}</span>` : ""}</div>
            <p class="case-summary">${escapeHtml(cs.summary)}</p>

            <!-- Ảnh Hiện Trường Nguyên Tác Truyện / Nạn Nhân + Vũ Khí PNG -->
            <div class="case-evidence-strip">
              <button type="button" class="scene-preview-btn ${hasMangaScene && !isColorAnimeScene ? "is-manga-scene" : ""}"
                data-scene-img="${sceneImgSrc}"
                data-scene-title="Nguyên tác hiện trường: ${escapeHtml(cs.title)}"
                data-scene-caption="${escapeHtml(sceneCaptionText)} · Chi tiết: ${escapeHtml(f.victimCause)}">
                <span class="scene-stamp status-${isColorAnimeScene ? "deceased" : hasMangaScene ? "manga" : (f.scene.statusType || "deceased")}">${escapeHtml(sceneStampText)}</span>
                <span class="scene-zoom-hint">🔍 Phóng to</span>
                <img src="${sceneImgSrc}" alt="${escapeHtml(sceneCaptionText)}" loading="lazy">
                <div class="scene-caption-bar">${escapeHtml(sceneCaptionText)}</div>
              </button>

              <div class="weapon-evidence-box">
                <span class="weapon-box-tag">🗡️ VŨ KHÍ / HUNG KHÍ (PNG)</span>
                <img src="${pngUrl(f.weapon.png)}" alt="${escapeHtml(f.weapon.name)}" class="weapon-png-img" loading="lazy">
                <div class="weapon-box-name">${escapeHtml(f.weapon.name)}</div>
              </div>
            </div>

            <!-- Hung Thủ PNG & Nạn Nhân PNG Nguyên Tác + Hiệu Ứng Hào Quang Sống Động -->
            <div class="case-actors-grid">
              <div class="actor-card is-culprit culprit-box">
                <button type="button" class="actor-png-btn ${hasMangaCulprit && !isCulpritCutout ? "is-manga-portrait" : ""} ${state.spoilerMode ? "is-blurred" : ""}" data-case-actor="${escapeHtml(cs.id)}|culprit" ${state.spoilerMode ? "data-spoiler-reveal" : ""} title="Xem hồ sơ & hiệu ứng Hung thủ: ${escapeHtml(cs.culprit.name)}">
                  <span class="actor-aura-glow" aria-hidden="true"></span>
                  <span class="actor-aura-ring" aria-hidden="true"></span>
                  <img src="${culpritImgSrc}" alt="${escapeHtml(cs.culprit.name)}" loading="lazy">
                  <span class="actor-aura-sparks" aria-hidden="true"><i></i><i></i><i></i></span>
                </button>
                <div class="actor-info">
                  <span class="actor-role-tag">${isCulpritCutout ? "🩸 HUNG THỦ PNG" : "👤 HUNG THỦ"} (${escapeHtml(cs.culprit.status)})</span>
                  <div class="culprit-content ${state.spoilerMode ? "is-blurred" : ""}" data-spoiler-reveal>
                    <div class="actor-name">${escapeHtml(cs.culprit.name)}</div>
                    <div class="actor-sub">${escapeHtml(cs.culprit.alias)} · ${escapeHtml(cs.culprit.occupation)}</div>
                  </div>
                  ${state.spoilerMode ? `<div class="culprit-spoiler-hint" data-spoiler-reveal>👁️ Nhấn để lộ hung thủ</div>` : ""}
                </div>
              </div>

              <div class="actor-card is-victim victim-status-${vStatus}">
                <button type="button" class="actor-png-btn ${hasMangaVictim && !isVictimCutout ? "is-manga-portrait" : ""}" data-case-actor="${escapeHtml(cs.id)}|victim" title="Xem hồ sơ & hiệu ứng: ${escapeHtml(cs.victim)}">
                  <span class="actor-aura-glow" aria-hidden="true"></span>
                  <span class="actor-aura-ring" aria-hidden="true"></span>
                  <img src="${victimImgSrc}" alt="${escapeHtml(cs.victim)}" loading="lazy">
                  <span class="actor-aura-sparks" aria-hidden="true"><i></i><i></i><i></i></span>
                </button>
                <div class="actor-info">
                  <span class="actor-role-tag">${vUi.caseRole}</span>
                  <div class="actor-name">${escapeHtml(cs.victim)}</div>
                  <div class="actor-sub">${escapeHtml(f.victimCause)}</div>
                </div>
              </div>
            </div>

            <div class="case-detail-grid">
              <div class="case-detail-row"><strong>🗡️ Chi tiết hung khí:</strong> ${escapeHtml(f.weaponDetail)}</div>
              <div class="case-detail-row"><strong>🧩 Thủ pháp gây án:</strong> ${escapeHtml(cs.trick)}</div>
              <div class="case-detail-row"><strong>🔥 Động cơ:</strong> ${escapeHtml(cs.motive)}</div>
            </div>

            <div class="case-investigators">
              <span style="font-size:0.72rem;color:var(--text-muted);font-weight:700;">🕵️ Nhân vật liên quan (${relatedIds.length}):</span>
              ${invHtml}
            </div>
          </article>
        `;
      })
      .join("");

    const loadMoreHtml = remaining > 0
      ? `<button type="button" class="btn-load-more-cases" id="btnLoadMoreCases">📂 Xem thêm +24 vụ án (còn ${remaining} vụ nữa)</button>`
      : "";
    panel.innerHTML = headerHtml + `<div class="case-list">${cardsHtml}</div>` + loadMoreHtml;
  }

  const loadMoreBtn = document.getElementById("btnLoadMoreCases");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      state.visibleCaseLimit += 24;
      renderDossierPanel();
    });
  }

  // Bind reset button, prefecture pills, and spoiler click-to-reveal
  const resetBtn = document.getElementById("btnShowAllCases");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.selectedPrefCode = null;
      state.selectedVolume = null;
      state.visibleCaseLimit = 24;
      updateVolumeGridActive();
      updateMapVisuals();
      renderDossierPanel();
    });
  }

  panel.querySelectorAll("[data-select-pref]").forEach((btn) => {
    btn.addEventListener("click", () => selectPrefecture(Number(btn.dataset.selectPref)));
  });

  panel.querySelectorAll("[data-spoiler-reveal]").forEach((el) => {
    el.addEventListener("click", () => {
      const box = el.closest(".culprit-box");
      box.querySelector(".culprit-content")?.classList.remove("is-blurred");
      box.querySelector(".actor-png-btn")?.classList.remove("is-blurred");
      box.querySelector(".culprit-spoiler-hint")?.remove();
    });
  });
}

// ============================================================================
// VIEW 4: WEAPONS ARSENAL (16 PNG) & CRIME SCENES GALLERY (12 PNG)
// ============================================================================
function renderWeaponsAndScenesView() {
  const wGrid = document.getElementById("weaponsGrid");
  const sGallery = document.getElementById("scenesGallery");
  if (!wGrid || !sGallery) return;

  wGrid.innerHTML = Object.values(WEAPONS)
    .map((wp) => {
      const usedCases = CASES.filter((cs) => getCaseForensics(cs).weapon.id === wp.id);
      const links = usedCases
        .slice(0, 4)
        .map((cs) => {
          const pref = PREFECTURES[cs.prefectureCode];
          return `<button type="button" class="case-jump-btn" data-pref-code="${cs.prefectureCode}">📍 ${escapeHtml(pref.name)}: ${escapeHtml(cs.title)}</button>`;
        })
        .join("");

      return `
        <article class="weapon-card">
          <div class="weapon-card-stage">
            <span class="card-tier-badge" style="background:${TIER_CONFIG[wp.danger].badgeBg}">${wp.danger}</span>
            <span class="card-power-score">${escapeHtml(wp.category)}</span>
            <img src="${pngUrl(wp.png)}" alt="${escapeHtml(wp.name)}" loading="lazy">
            <span class="card-png-tag">VŨ KHÍ PNG</span>
          </div>
          <div class="weapon-card-body">
            <h4>${escapeHtml(wp.name)}</h4>
            <p>${escapeHtml(wp.description)}</p>
            <div class="weapon-cases-links">
              ${links || `<span style="font-size:0.74rem;color:var(--text-muted)">Xuất hiện trong hồ sơ mật</span>`}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  sGallery.innerHTML = Object.values(CRIME_SCENES)
    .map((sc) => {
      const usedCases = CASES.filter((cs) => {
        const f = getCaseForensics(cs);
        return f.scene.id === sc.id || (f.locationScene && f.locationScene.id === sc.id);
      });
      const links = usedCases
        .slice(0, 3)
        .map((cs) => {
          const pref = PREFECTURES[cs.prefectureCode];
          return `<button type="button" class="case-jump-btn" data-pref-code="${cs.prefectureCode}">📍 ${escapeHtml(pref.name)}: ${escapeHtml(cs.title)}</button>`;
        })
        .join("");

      return `
        <article class="scene-gallery-card">
          <button type="button" class="scene-gallery-img-btn"
            data-scene-img="${pngUrl(sc.png)}"
            data-scene-title="${escapeHtml(sc.status || "Hồ Sơ Ảnh Hiện Trường")}"
            data-scene-caption="${escapeHtml(sc.caption)}">
            <span class="scene-stamp status-${sc.statusType || "scene"}">${escapeHtml(sc.status || "📸 HIỆN TRƯỜNG")} · ${usedCases.length} vụ</span>
            <span class="scene-zoom-hint">🔍 Phóng to</span>
            <img src="${pngUrl(sc.png)}" alt="${escapeHtml(sc.caption)}" loading="lazy">
          </button>
          <div class="scene-gallery-body">
            <p>${escapeHtml(sc.caption)}</p>
            <div class="weapon-cases-links">${links}</div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ============================================================================
// BOOTSTRAP
// ============================================================================
function init() {
  initNavigation();
  initCharacterControls();
  renderCharacters();
  renderTierListBoard();
  initDialogHandlers();
  initMapControls();
  renderDossierPanel();
  renderWeaponsAndScenesView();

  const initialView = new URLSearchParams(window.location.search).get("view");
  if (initialView && ["characters", "tierlist", "map", "weapons"].includes(initialView)) {
    switchView(initialView);
  }
}

init();
