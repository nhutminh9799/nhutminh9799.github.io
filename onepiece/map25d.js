/* ============================================================================
   ONE PIECE GRAND ATLAS — SPACIOUS 3D RPG ISLAND, RESIDENCE & 1,610+ CAST ENGINE
   Features:
   1. WorldVoyage25D: 2.5D Ocean World Map with miniature 3D island previews,
      resident count badges, Red Line walls & animated Thousand Sunny.
   2. Island25D: Spacious zoomable (up to 3.2x) hand-painted 3D RPG Island Map:
      - Renders 14 to 24+ full-body transparent PNG residents spread spaciously
        around their actual villages & homes on each island
      - Glowing golden dashed Residence Links ("🏠 Chỗ sinh sống") connecting
        each character to their exact home landmark/village on hover or toggle
      - Smooth camera pan/zoom focusTo(gx, gy) when clicking "Chỉ đường tới nhà"
      - Corner Minimap Radar when zoomed in + Biome weather + Day/Night lighting
   ============================================================================ */

(function () {
  "use strict";

  const FACTION_COLORS = {
    strawhat: "#fbbf24",
    yonko: "#ef4444",
    warlord: "#a855f7",
    marine: "#38bdf8",
    villain: "#fb7185",
    ally: "#34d399",
    giant: "#f59e0b",
    holyknight: "#f43f5e",
    supernova: "#22d3ee",
  };

  // Power Tier Aura & Badge Styles (EX -> F)
  const TIER_AURA_STYLE = {
    EX:  { color: "#fde047", sec: "#ef4444", intensity: 1.0,  sparks: 7, ring: true,  shadow: 18 },
    SSS: { color: "#f43f5e", sec: "#fb7185", intensity: 0.9,  sparks: 6, ring: true,  shadow: 15 },
    SS:  { color: "#c084fc", sec: "#e879f9", intensity: 0.8,  sparks: 5, ring: true,  shadow: 13 },
    S:   { color: "#38bdf8", sec: "#7dd3fc", intensity: 0.72, sparks: 4, ring: true,  shadow: 11 },
    A:   { color: "#34d399", sec: "#6ee7b7", intensity: 0.62, sparks: 3, ring: true,  shadow: 9  },
    B:   { color: "#fb923c", sec: "#fed7aa", intensity: 0.52, sparks: 2, ring: false, shadow: 8  },
    C:   { color: "#a3e635", sec: "#d9f99d", intensity: 0.42, sparks: 1, ring: false, shadow: 6  },
    D:   { color: "#94a3b8", sec: "#cbd5e1", intensity: 0.34, sparks: 0, ring: false, shadow: 5  },
    E:   { color: "#cbd5e1", sec: "#f1f5f9", intensity: 0.25, sparks: 0, ring: false, shadow: 4  },
    F:   { color: "#64748b", sec: "#94a3b8", intensity: 0.2,  sparks: 0, ring: false, shadow: 3  },
  };

  function getTierStyle(rankGrp, rank = "") {
    const style = TIER_AURA_STYLE[rankGrp] || TIER_AURA_STYLE.C;
    const adjustment = rank.endsWith("+") ? 1 : rank.endsWith("-") ? -1 : 0;
    if (!adjustment) return style;
    return {
      ...style,
      intensity: Math.min(1, style.intensity + adjustment * 0.035),
      shadow: Math.max(2, style.shadow + adjustment),
    };
  }

  // Draws tiered glowing ground pedestal, radial energy aura, rotating Haki ring & rising sparks!
  function drawTierAura(ctx, x, y, spriteSize, rankGrp, time, scale, seed, isActive, rank = "", vivid = false) {
    const ts = getTierStyle(rankGrp, rank);
    const pulse = 1 + Math.sin(time * 4.2 + seed) * (0.08 + ts.intensity * 0.08);
    const boost = isActive ? 1.25 : 1.0;

    // 1. Pedestal RPG Ring colored strictly by Power Tier
    const rx = (18 + ts.intensity * 8) * scale * boost;
    const ry = (7 + ts.intensity * 3) * scale * boost;
    ctx.beginPath();
    ctx.ellipse(x, y + 3, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(2, 6, 23, 0.62)";
    ctx.fill();
    ctx.save();
    ctx.strokeStyle = isActive ? "#ffffff" : ts.color;
    ctx.lineWidth = (1.5 + ts.intensity * 1.4) * (isActive ? 1.35 : 1);
    if (vivid) {
      ctx.shadowColor = ts.color;
      ctx.shadowBlur = (5 + ts.shadow) * ctx.getTransform().a;
    }
    ctx.stroke();
    ctx.restore();

    // 2. Outer rotating Haki / Tier Halo Ring (for A -> EX!)
    if (ts.ring || isActive) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(x, y + 3, rx * 1.34 * pulse, ry * 1.38 * pulse, 0, 0, Math.PI * 2);
      ctx.strokeStyle = ts.sec + (ts.intensity >= 0.8 ? "cc" : "88");
      ctx.lineWidth = 1.4 + ts.intensity * 1.1;
      ctx.setLineDash(rankGrp === "EX" ? [7, 4] : [4, 4]);
      ctx.lineDashOffset = -time * (rankGrp === "EX" ? 26 : 16);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 3. Vertical Glowing Body Aura behind Full-Body PNG (scales cleanly from F -> EX!)
    const auraR = spriteSize * ((vivid ? 0.55 : 0.42) + ts.intensity * 0.34) * pulse * boost;
    const ay = y - spriteSize * 0.48;
    const alphaHex = Math.round(Math.min(0.84, (vivid ? 0.28 : 0.16) + ts.intensity * 0.5) * 255).toString(16).padStart(2, "0");
    const midHex = Math.round(Math.min(0.53, (vivid ? 0.15 : 0.08) + ts.intensity * 0.29) * 255).toString(16).padStart(2, "0");
    const ag = ctx.createRadialGradient(x, ay, 2, x, ay, auraR);
    ag.addColorStop(0, ts.sec + alphaHex);
    ag.addColorStop(0.5, ts.color + midHex);
    ag.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(x, ay, auraR, 0, Math.PI * 2);
    ctx.fill();

    // 4. Rising Energy Sparks / Conqueror Lightning Motes for C -> EX!
    if (ts.sparks > 0) {
      ctx.save();
      for (let i = 0; i < ts.sparks; i++) {
        const prog = ((time * (0.55 + ts.intensity * 0.4) + i / ts.sparks + seed * 0.13) % 1);
        const sx = x + Math.sin(time * 3 + i * 2.1 + seed) * (spriteSize * 0.36);
        const sy = y - prog * spriteSize * 1.15;
        const sr = (1.5 + ts.intensity * 2.0) * (1 - prog * 0.65);
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.92;
        ctx.fillStyle = i % 2 === 0 ? ts.sec : ts.color;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      // Extra Conqueror lightning crackling arcs for EX / SSS!
      if (rankGrp === "EX" || rankGrp === "SSS") {
        ctx.globalAlpha = 0.72;
        ctx.strokeStyle = rankGrp === "EX" ? "#ef4444" : "#f43f5e";
        ctx.lineWidth = 1.6;
        for (let b = 0; b < 2; b++) {
          const side = b === 0 ? -1 : 1;
          const bx0 = x + side * spriteSize * 0.24;
          const by0 = y - spriteSize * (0.25 + ((time * 1.2 + b * 0.5) % 0.55));
          ctx.beginPath();
          ctx.moveTo(bx0, by0);
          ctx.lineTo(bx0 + side * 8, by0 - 9 + Math.sin(time * 18 + b) * 4);
          ctx.lineTo(bx0 + side * 4, by0 - 19);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
    return ts;
  }

  // Draws crisp two-tone [RANK] + Name pill badge below character boots!
  function drawRankNameplate(ctx, x, y, rank, rankGrp, shortName, isActive) {
    const ts = getTierStyle(rankGrp);
    const rkTxt = rank || rankGrp || "C";
    ctx.font = "900 8.5px 'Chakra Petch', sans-serif";
    const rkW = Math.max(22, ctx.measureText(rkTxt).width + 8);
    ctx.font = isActive ? "800 9.8px 'Be Vietnam Pro', sans-serif" : "700 9px 'Be Vietnam Pro', sans-serif";
    const nmW = ctx.measureText(shortName).width + 10;
    const totalW = rkW + nmW + 2;
    const bh = 18;
    const bx = x - totalW / 2;
    const by = y + 6;

    // Outer pill background
    ctx.fillStyle = isActive ? "rgba(15, 23, 42, 0.98)" : "rgba(6, 14, 31, 0.93)";
    roundedRectPath(ctx, bx, by, totalW, bh, 9);
    ctx.fill();
    ctx.strokeStyle = isActive ? "#ffffff" : ts.color;
    ctx.lineWidth = isActive ? 1.8 : 1.3;
    ctx.stroke();

    // Left solid tier-colored rank chip
    ctx.fillStyle = ts.color;
    roundedRectPath(ctx, bx + 1.5, by + 1.5, rkW - 1, bh - 3, 7.5);
    ctx.fill();
    ctx.fillStyle = "#090d16";
    ctx.font = "900 8.5px 'Chakra Petch', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(rkTxt, bx + 1 + rkW / 2, by + bh / 2 + 0.5);

    // Right character name
    ctx.fillStyle = isActive ? "#fde047" : "#f8fafc";
    ctx.font = isActive ? "800 9.6px 'Be Vietnam Pro', sans-serif" : "700 8.8px 'Be Vietnam Pro', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(shortName, bx + rkW + nmW / 2, by + bh / 2 + 0.5);
    ctx.textBaseline = "alphabetic";
  }

  function actorLabelLayout(entries) {
    const sprites = entries.map(({ key, x, y, size }) => ({
      key, rect: [x - size * 0.4, y - size * 1.2, x + size * 0.4, y + 4],
    }));
    const labels = [];
    const intersects = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
    return (key, x, y, name, rank, active) => {
      const width = Math.max(22, String(rank || "C").length * 5 + 8) + name.length * 5.2 + 12;
      const rect = [x - width / 2, y + 6, x + width / 2, y + 24];
      if (!active && (sprites.some(s => s.key !== key && intersects(rect, s.rect)) ||
        labels.some(r => intersects(rect, r)))) return false;
      labels.push(rect);
      return true;
    };
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Keep drawing and hit testing in CSS pixels. Use the actual backing-store
  // ratios after rounding, including fractional desktop zoom and 3x phones.
  function fitCanvas(view) {
    if (!view.resizeObserver && window.ResizeObserver) {
      view.resizeObserver = new ResizeObserver(() => view.resize());
      view.resizeObserver.observe(view.canvas);
    }
    const { width, height } = view.canvas.getBoundingClientRect();
    view.w = width;
    view.h = height;
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio || 1, 3, Math.sqrt(9000000 / (width * height)));
    const w = Math.round(width * scale), h = Math.round(height * scale);
    if (view.canvas.width !== w) view.canvas.width = w;
    if (view.canvas.height !== h) view.canvas.height = h;
    view.ctx.setTransform(view.canvas.width / width, 0, 0, view.canvas.height / height, 0, 0);
    view.ctx.imageSmoothingQuality = "high";
  }

  // All island and indoor maps are pre-upscaled with Real-ESRGAN anime neural SR
  // (2560x1440 QHD islands, 2048px 2K interiors), so render the crisp native art directly.
  function detailedMap(view, img) {
    return img;
  }

  // Apply the same transform as the illustration, including its aspect ratio.
  function projectOnMap(rect, x, y, rotation) {
    const dx = (x - 0.5) * rect.w;
    const dy = (y - 0.5) * rect.h;
    const angle = rotation === 2 ? 0.05 : rotation === 3 ? -0.05 : 0;
    return {
      x: rect.x + rect.w / 2 + (rotation === 1 ? -dx : dx * Math.cos(angle) - dy * Math.sin(angle)),
      y: rect.y + rect.h / 2 + dy * Math.cos(angle) + dx * Math.sin(angle),
    };
  }

  function placeGridResidents(actors, path, grid, projection, landmarks, options = {}) {
    const layout = window.OnePieceStandingLayout;
    const [left, top, spanX, spanY] = projection;
    const toImage = (gx, gy) => layout.gridToImage(gx, gy, grid, left, top, spanX, spanY);
    const obstacles = (landmarks || []).map(b => {
      const [x, y] = toImage(b.gx, b.gy);
      return layout.obstacle(x, y, 4.2, 6);
    });
    // Sea creatures accompanying Noah or Neptune occupy the surrounding water.
    const aquaticKeys = new Set(["hoe_c611_614", "ankoro_c606_35", "underbite_c625_1516", "scales_c647_1323"]);
    const waterByMap = {
      "assets/islands/fishman_island.webp": [[74,19,93,35],[88,48,94,70]],
      "assets/submaps/submap_noah_ark_atlas.webp": [[10,25,31,48],[68,63,87,80]],
      "assets/submaps/submap_ryugu_palace_atlas.webp": [[65,18,87,33],[6,35,17,55]],
    };
    const water = waterByMap[(path || "").split("?")[0]];
    const preferred = actors.map(a => ({
      point: toImage(a.gx, a.gy),
      areas: aquaticKeys.has(a.key) ? water : undefined,
    }));
    const count = actors.length;
    const cleanMapPath = (path || "").split(/[?#]/)[0];
    const isThrillerMap = cleanMapPath === "assets/islands/thriller_bark.webp" ||
      /assets\/(?:submaps|indoors)\/(?:submap_.*_tb|tb_).*\.webp$/.test(cleanMapPath);
    const thrillerSpacing = count > 65
      ? { width: 4.8, height: 9.2, below: 2.8, step: 1.35 }
      : count > 25
        ? { width: 6.0, height: 10.8, below: 3, step: 1.45 }
        : { width: 7.4, height: 12.2, below: 3.2, step: 1.45 };
    const points = layout.place(preferred, path, {
      obstacles,
      width: isThrillerMap ? thrillerSpacing.width : count > 65 ? 2.8 : count > 25 ? 4.2 : 5.2,
      height: isThrillerMap ? thrillerSpacing.height : count > 65 ? 5.5 : count > 25 ? 8 : 9.5,
      below: isThrillerMap ? thrillerSpacing.below : count > 65 ? 1 : 2,
      step: isThrillerMap ? thrillerSpacing.step : undefined,
      ...options,
    });
    return actors.map((a, i) => {
      const [gx, gy] = layout.imageToGrid(points[i][0], points[i][1], grid, left, top, spanX, spanY);
      return { ...a, gx, gy };
    });
  }

  function drawPendingCharacter(ctx, x, y, size, color) {
    ctx.save();
    const radius = Math.max(8, Math.min(15, size * 0.23));
    ctx.beginPath();
    ctx.arc(x, y - radius, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#0b172bea";
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = `bold ${Math.round(radius * 1.25)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", x, y - radius);
    ctx.restore();
  }

  function centerCamera(view, gx, gy, zoom) {
    const point = view.projectPoint(gx, gy);
    const ratio = zoom / view.zoom;
    const pan = view._clampPan((view.w / 2 + view.panX - point.x) * ratio,
      (view.h / 2 + view.panY - point.y) * ratio, zoom);
    view.targetZoom = zoom;
    view.targetPanX = pan.x;
    view.targetPanY = pan.y;
    view.cb.onZoomChange?.(zoom);
  }

  const imgCache = new Map();
  function getImg(src) {
    if (!src) return null;
    if (imgCache.has(src)) return imgCache.get(src);
    const img = new Image();
    img.decoding = "async";
    img._retries = 0;
    img.onerror = () => {
      if (img._retries < 2) {
        img._retries++;
        const sep = src.includes("?") ? "&" : "?";
        setTimeout(() => { img.src = `${src}${sep}retry=${img._retries}`; }, 350 * img._retries);
      } else {
        imgCache.delete(src);
      }
    };
    img.src = src;
    imgCache.set(src, img);
    return img;
  }

  // =========================================================================
  // 1. GRAND VOYAGE 2.5D WORLD MAP
  // =========================================================================
  class WorldVoyage25D {
    constructor(canvas, arcs, sagas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.arcs = arcs;
      this.sagas = sagas;
      this.cb = callbacks || {};
      this.selectedArcId = arcs[0].id;
      this.hoveredArc = null;
      this.time = 0;
      this.shipPos = { x: arcs[0].worldPos.x, y: arcs[0].worldPos.y };
      this.targetShipPos = { ...this.shipPos };
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.hitNodes = [];


      canvas.addEventListener("pointerleave", () => {
        this.hoveredItem = null;
        this.cb.onHover?.(null);
      });
      this._bindEvents();
      this.resize();
      this._loop();
    }

    resize() {
      fitCanvas(this);
    }

    setSelectedArc(arcId) {
      this.selectedArcId = arcId;
      const found = this.arcs.find((a) => a.id === arcId);
      if (found) {
        this.targetShipPos = { x: found.worldPos.x, y: found.worldPos.y };
      }
    }

    _toScreen(wx, wy) {
      const padX = 32;
      const padY = 28;
      const nx = wx / 1000;
      const ny = wy / 560;
      const perspScale = 0.89 + ny * 0.13;
      const cx = this.w / 2;
      const sx = cx + (nx - 0.5) * (this.w - padX * 2) * perspScale;
      const sy = padY + ny * (this.h - padY * 2);
      return { x: sx, y: sy, s: perspScale };
    }

    _bindEvents() {
      this.canvas.addEventListener("pointermove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        let hit = null;
        for (const n of this.hitNodes) {
          if (Math.hypot(mx - n.x, my - n.y) <= n.r + 7) {
            hit = n.arc;
            break;
          }
        }
        this.hoveredArc = hit;
        this.canvas.style.cursor = hit ? "pointer" : "default";
      });

      this.canvas.addEventListener("click", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        let hit = this.hoveredArc;
        for (const n of this.hitNodes) {
          if (Math.hypot(mx - n.x, my - n.y) <= n.r + 12) {
            hit = n.arc;
            break;
          }
        }
        if (hit && this.cb.onSelectArc) {
          this.cb.onSelectArc(hit.id);
        }
      });

      window.addEventListener("resize", () => this.resize());
    }

    _loop() {
      if (!this.reducedMotion) this.time += 0.025;
      this.shipPos.x += (this.targetShipPos.x - this.shipPos.x) * 0.08;
      this.shipPos.y += (this.targetShipPos.y - this.shipPos.y) * 0.08;
      if (this.w && this.h && this.canvas.offsetWidth) this.render();
      requestAnimationFrame(() => this._loop());
    }

    render() {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);

      const oceanGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.72);
      oceanGrad.addColorStop(0, "#1d5fa8");
      oceanGrad.addColorStop(0.55, "#11437f");
      oceanGrad.addColorStop(1, "#0a274d");
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(186, 230, 253, 0.1)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= 1000; gx += 100) {
        const p1 = this._toScreen(gx, 0);
        const p2 = this._toScreen(gx, 560);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      for (let gy = 0; gy <= 560; gy += 70) {
        const p1 = this._toScreen(0, gy);
        const p2 = this._toScreen(1000, gy);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      const drawRedLine = (x1, y1, x2, y2, label) => {
        const a = this._toScreen(x1, y1);
        const b = this._toScreen(x2, y2);
        ctx.save();
        ctx.strokeStyle = "#7f1d1d";
        ctx.lineWidth = 20;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y + 6);
        ctx.lineTo(b.x, b.y + 6);
        ctx.stroke();
        ctx.strokeStyle = "#c2410c";
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.strokeStyle = "#fdba74";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y - 2);
        ctx.lineTo(b.x, b.y - 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(254, 243, 199, 0.92)";
        ctx.font = "800 9.5px 'Chakra Petch', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(label, (a.x + b.x) / 2, (a.y + b.y) / 2 - 12);
        ctx.restore();
      };

      drawRedLine(308, 45, 326, 515, "RED LINE · REVERSE MT.");
      drawRedLine(768, 45, 796, 515, "RED LINE · MARY GEOISE");

      const zones = [
        { x: 150, y: 40, label: "EAST BLUE · TẬP 1" },
        { x: 540, y: 40, label: "GRAND LINE · PARADISE" },
        { x: 895, y: 40, label: "NEW WORLD → ELBAF" },
      ];
      for (const z of zones) {
        const p = this._toScreen(z.x, z.y);
        ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
        ctx.font = "800 10.5px 'Chakra Petch', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(z.label, p.x, p.y);
      }

      ctx.save();
      ctx.beginPath();
      this.arcs.forEach((arc, idx) => {
        const p = this._toScreen(arc.worldPos.x, arc.worldPos.y);
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "rgba(253, 224, 71, 0.32)";
      ctx.lineWidth = 4.5;
      ctx.stroke();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 5]);
      ctx.lineDashOffset = -this.time * 18;
      ctx.stroke();
      ctx.restore();

      const sagaMap = Object.fromEntries(this.sagas.map((s) => [s.id, s]));
      this.hitNodes = [];

      for (const arc of this.arcs) {
        const p = this._toScreen(arc.worldPos.x, arc.worldPos.y);
        const isSelected = arc.id === this.selectedArcId;
        const isHovered = this.hoveredArc && this.hoveredArc.id === arc.id;
        const saga = sagaMap[arc.sagaId];
        const col = saga ? saga.color : "#fbbf24";
        const r = isSelected ? 16 : isHovered ? 13 : 9.5;
        this.hitNodes.push({ arc, x: p.x, y: p.y, r });

        if (isSelected || isHovered) {
          const pulse = 1 + Math.sin(this.time * 3.5) * 0.16;
          ctx.save();
          ctx.shadowColor = "#fde047";
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(p.x, p.y, (r + 5) * pulse, 0, Math.PI * 2);
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }

        const thumb = getImg(`assets/previews/${arc.id}.webp${arc.mapVersion ? "?v=" + arc.mapVersion : ""}`);
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.clip();
        if (thumb && thumb.complete && thumb.naturalWidth > 0) {
          ctx.drawImage(thumb, p.x - r * 1.25, p.y - r * 1.25, r * 2.5, r * 2.5);
        } else {
          ctx.fillStyle = col;
          ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2);
        }
        ctx.restore();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? "#fde047" : isHovered ? "#ffffff" : col;
        ctx.lineWidth = isSelected ? 2.5 : 1.5;
        ctx.stroke();

        if (isSelected || isHovered || arc.id === "romance_dawn" || arc.id === "wano" || arc.id === "elbaf" || arc.id === "lodestar" || arc.id === "laugh_tale") {
          const label = `${arc.order}. ${arc.name.split("(")[0].trim()}`;
          ctx.font = isSelected ? "800 10.5px 'Be Vietnam Pro', sans-serif" : "700 9.5px 'Be Vietnam Pro', sans-serif";
          const tw = ctx.measureText(label).width;
          const bx = Math.max(8, Math.min(w - tw - 16, p.x - tw / 2 - 6));
          const by = p.y - r - 22;
          ctx.fillStyle = isSelected ? "rgba(180, 83, 9, 0.95)" : "rgba(10, 20, 42, 0.9)";
          roundedRectPath(ctx, bx, by, tw + 12, 17, 6);
          ctx.fill();
          ctx.strokeStyle = isSelected ? "#fde047" : col;
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = "#fef9c3";
          ctx.textAlign = "left";
          ctx.fillText(label, bx + 6, by + 12);
        }
      }

      const sp = this._toScreen(this.shipPos.x, this.shipPos.y);
      const bob = Math.sin(this.time * 4) * 2.5;
      ctx.save();
      ctx.translate(sp.x, sp.y - 20 + bob);
      ctx.fillStyle = "#dc2626";
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(12, 0);
      ctx.lineTo(8, 7);
      ctx.lineTo(-8, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fef9c3";
      ctx.beginPath();
      ctx.moveTo(-1, 0);
      ctx.lineTo(-1, -15);
      ctx.lineTo(11, -5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(11, 1, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const CHAR_ERA_CUTOFFS = {
    // Arc orders: 1=Foosha..15=Water7, 16=EniesLobby..21=Marineford, 22=ReturnSabaody..28=Levely, 29=Wano, 30=Egghead, 31=Hachinosu, 32=Elbaf
    luffy:      [1, 16, 22, 29, 32, 34], // [0] East Blue (1-15), [1] Gear 2/3 (16-21), [2] Gear 4 (22-28), [3] Gear 5 (29-31), [4] Elbaf Viking (32-33), [5] Pirate King Dawn Laugh Tale (34)
    zoro:       [1, 22, 29],         // [0] East Blue/Pre-TS (1-21), [1] Post-TS (22-28), [2] Wano/Elbaf (29-32)
    sanji:      [1, 22],             // [0] Baratie/Pre-TS (1-21), [1] Post-TS/WCI/Wano/Elbaf (22-32)
    nami:       [1, 22],             // [0] East Blue/Pre-TS (1-21), [1] Post-TS/Zeus/Elbaf (22-32)
    usopp:      [1, 22],             // [0] Pre-TS/Sogeking (1-21), [1] Post-TS/God Usopp/Elbaf (22-32)
    chopper:    [1, 22],             // [0] Drum/Pre-TS (1-21), [1] Post-TS/Elbaf (22-32)
    robin:      [1, 22],             // [0] Alabasta/Enies Lobby (1-21), [1] Post-TS/Wano/Elbaf (22-32)
    franky:     [1, 22],             // [0] Water 7/Pre-TS (1-21), [1] BF-37 Post-TS/Elbaf (22-32)
    brook:      [1, 22],             // [0] Thriller Bark/Sabaody (1-21), [1] Soul King Post-TS/Elbaf (22-32)
    jinbe:      [1, 27],             // [0] Warlord/Impel/Marineford/Fishman (1-26), [1] Straw Hat Helmsman (27-32)
    shanks:     [1, 15],             // [0] Foosha Village 12yrs ago (1-14), [1] Yonko Red Hair (15-32)
    blackbeard: [1, 21, 33],         // [0] Pre-Yonko Jaya/Impel Down (1-20), [1] Dual-Fruit Yonko (21-32), [2] Final Abyssal Emperor Lodestar/Laugh Tale (33-34)
    imu:        [1, 34],             // [0] Silhouette Empty Throne (1-33), [1] True Abyssal Sovereign Laugh Tale (34)
    law:        [1, 29],             // [0] Supernova/Warlord Sabaody-Dressrosa (1-28), [1] Awakened Wano/Winner (29-32)
    kid:        [1, 29],             // [0] Supernova Sabaody-New World (1-28), [1] Awakened Damned Punk (29-32)
    koby:       [1, 20],             // [0] Shells Town Apprentice (1-19), [1] SWORD Hero Honesty Impact (20-32)
    kaido:      [1, 29],             // [0] Base Yonko (1-28), [1] Hybrid/Onigashima Peak (29-32)
    nekomamushi:[1, 29],             // [0] Normal Cat Viper on Zou (1-28), [1] Sulong Full Moon on Onigashima (29-32)
    inuarashi:  [1, 29],             // [0] Normal Duke Dogstorm on Zou (1-28), [1] Sulong Full Moon on Onigashima (29-32)
  };

  function resolveCharStageForArc(ch, arcOrder) {
    if (!ch) return null;
    const order = Number(arcOrder);
    const arcArt = order === 17 ? window.THRILLER_ART?.[ch.key]
      : order === 1 ? window.ROMANCE_DAWN_ART?.[ch.key]
      : order >= 2 && order <= 16 ? (window.EARLY_SAGA_ART?.[ch.key] || window.ROMANCE_DAWN_ART?.[ch.key]) : null;
    const evos = Array.isArray(ch.evolutions) && ch.evolutions.length ? ch.evolutions : null;
    if (!evos || evos.length === 1) {
      const st = evos ? evos[0] : null;
      const rk = (st && st.rank) || ch.rank || "C";
      const stats = (st && st.stats) || ch.stats || [50, 50, 50, 50, 50, 50];
      return {
        stageIdx: 0,
        stage: st,
        png: arcArt || (st && st.png) || ch.png,
        rank: rk,
        rankGroup: rk.replace(/[+-]$/, ""),
        bounty: (st && st.bounty) || ch.bounty,
        stageLabel: (st && st.stage) || ch.epithet,
        stats,
        powerScore: Math.round(stats.reduce((a, b) => a + b, 0) / 6),
      };
    }

    const stageOrder = Number(arcOrder) || 1;
    const cutoffs = CHAR_ERA_CUTOFFS[ch.key];
    let stageIdx = 0;
    if (cutoffs) {
      for (let i = 0; i < cutoffs.length && i < evos.length; i++) {
        if (stageOrder >= cutoffs[i]) stageIdx = i;
      }
    } else {
      stageIdx = Math.min(evos.length - 1, Math.floor(((stageOrder - 1) / 32) * evos.length));
    }

    const st = evos[stageIdx] || evos[0];
    const rk = st.rank || ch.rank || "S";
    const stats = st.stats || ch.stats || [60, 60, 60, 60, 60, 60];
    return {
      stageIdx,
      stage: st,
      png: arcArt || st.png || ch.png,
      rank: rk,
      rankGroup: rk.replace(/[+-]$/, ""),
      bounty: st.bounty || ch.bounty,
      stageLabel: st.stage || ch.epithet,
      stats,
      powerScore: Math.round(stats.reduce((a, b) => a + b, 0) / 6),
    };
  }

  // =========================================================================
  // 2. SPACIOUS 3D RPG ISLAND + RESIDENCE LINKS + FULL-BODY PNG RESIDENTS
  // =========================================================================
  class Island25D {
    constructor(canvas, charLookup, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.charLookup = charLookup;
      this.cb = callbacks || {};
      this.arc = null;
      this.placedResidents = [];

      this.gridSize = 11;
      this.zoom = 1.0; // Native 1:1 ultra-crisp full-width 16:9 panoramic resolution!
      this.targetZoom = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.rotation = 0;
      this.nightMode = false;
      this.showPirates = true;
      this.showPins = true;
      this.showVillages = false;
      this.showHomes = false;
      this.showWeather = true;
      this.crowdMode = "normal";

      this.time = 0;
      this.hoveredItem = null;
      this.selectedItem = null;
      this.highlightedCharKey = null;
      this.hitRegions = [];
      this.placedLabels = [];
      this.particles = [];
      this.isDragging = false;
      this.dragStart = { x: 0, y: 0 };
      this.panStart = { x: 0, y: 0 };
      this.movedDuringDrag = false;
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this._initParticles();
      canvas.addEventListener("pointerleave", () => {
        this.hoveredItem = null;
        this.cb.onHover?.(null);
      });
      this._bindEvents();
      this.resize();
      this._loop();
    }

    _initParticles() {
      this.particles = Array.from({ length: 42 }, () => ({
        x: Math.random(),
        y: Math.random(),
        s: 0.6 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.001,
        vy: 0.001 + Math.random() * 0.0022,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    resize() {
      fitCanvas(this);
    }

    loadArc(arc, islandResidents) {
      this.arc = arc;
      this.previewId = null;
      this.cb.onZoomChange?.(1);
      this.allIslandResidents = islandResidents || [];
      this.selectedItem = null;
      this.hoveredItem = null;
      this.highlightedCharKey = null;
      this.panX = 0;
      this.panY = 0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.zoom = 1.0;
      this.targetZoom = 1.0;
      this.rotation = 0;
      getImg(`assets/islands/${arc.id}.webp?v=${arc.mapVersion || 9}`);
      this._buildSpaciousResidents();
    }

    setCrowdMode(mode) {
      this.crowdMode = mode;
      if (this.arc) this._buildSpaciousResidents();
    }

    _placeFor(key) {
      if (key === "makino_c1_881" && this.arc.id === "romance_dawn") {
        return this.arc.buildings.find(b => b.id === "partys_bar");
      }
      if (this.arc.id === "fishman_island") {
        const home = this.charLookup[key]?.homePlace || "";
        const preferred = [
          ["Vịnh Nhân Ngư", "coral_village"], ["Đồi San Hô", "coral_village"],
          ["Rừng Biển", "sea_forest"], ["Long Cung Ryugu", "ryugu_palace"],
          ["Khu Phố Người Cá", "fishman_district"], ["Tàu Noah", "noah_ark"],
        ].find(([name]) => home.startsWith(name));
        return this.arc.buildings.find(b => b.id === preferred?.[1]) ||
          this.arc.buildings.find(b => b.cast.includes(key)) ||
          (this.arc.subLocations?.some(b => b.cast.includes(key))
            ? this.arc.buildings.find(b => b.id === "coral_village") : null);
      }
      if (this.arc.id === "elbaf") return this.arc.buildings.find(b => b.cast.includes(key));
      return this.arc.buildings.find(b => b.cast.includes(key) || b.laterCast?.includes(key));
    }

    _buildSpaciousResidents() {
      const arc = this.arc;
      const buildings = arc.buildings || [];
      const villages = arc.villages || [];
      const result = [];
      const usedKeys = new Set();

      const nearestBuilding = (gx, gy) => {
        if (!buildings.length) return null;
        let best = buildings[0];
        let bestD = Infinity;
        for (const b of buildings) {
          const d = Math.hypot(b.gx - gx, b.gy - gy);
          if (d < bestD) { bestD = d; best = b; }
        }
        return best;
      };

      // 1. All story-key heroes, commanders & villains defined on this arc (ERA-ACCURATE stage for this arc!)
      const arcOrder = arc.order || 1;
      for (const p of arc.pirates || []) {
        const ch = this.charLookup[p.key];
        const era = resolveCharStageForArc(ch, arcOrder);
        usedKeys.add(p.key);
        const homeB = nearestBuilding(p.gx, p.gy);
        const eraPng = (era && era.png) || (ch ? ch.png : "");
        if (this.showPirates && eraPng) getImg(`${eraPng}?v=5`);
        result.push({
          key: p.key,
          name: p.name,
          faction: p.faction,
          role: p.role,
          bounty: p.bounty || (era ? era.bounty : ""),
          quote: p.quote,
          gx: p.gx,
          gy: p.gy,
          homePlace: (ch && ch.homePlace) || (homeB ? `${homeB.name} (${homeB.village})` : arc.nameVi),
          homeGx: homeB ? homeB.gx : p.gx,
          homeGy: homeB ? homeB.gy : p.gy,
          png: eraPng,
          rank: era ? era.rank : (ch ? ch.rank : ""),
          rankGroup: era ? era.rankGroup : (ch ? ch.rankGroup : ""),
          stageIdx: era ? era.stageIdx : 0,
          stageLabel: era ? era.stageLabel : "",
          isStoryLead: true,
        });
      }

      // 2. Populate Canon Residents across ALL villages & districts!
      const localCast = ["fishman_island", "elbaf"].includes(arc.id)
        ? new Set(arc.locations.flatMap(place => place.cast)) : null;
      const extraCandidates = this.allIslandResidents.filter(c => !usedKeys.has(c.key) &&
        (!localCast || localCast.has(c.key)) &&
        (arc.id !== "elbaf" || !c.homePlace?.startsWith("Land of Gods")) &&
        (this.crowdMode === "all" || c.fullBody));
      extraCandidates.sort((a, b) => Number(b.fullBody) - Number(a.fullBody) || a.rankOrder - b.rankOrder);

      const targetTotal =
        this.crowdMode === "all"
          ? result.length + extraCandidates.length
          : this.crowdMode === "medium"
          ? Math.max(result.length + 18, 42)
          : arc.id === "fishman_island" ? Math.max(result.length, 26)
          : Math.min(Math.max(result.length, 22), result.length + 12);

      const anchors = [
        ...buildings,
        ...villages.map((v) => ({ gx: v.gx, gy: v.gy, name: v.name, village: v.name })),
      ];
      if (!anchors.length) anchors.push({ gx: 5.5, gy: 5.5, name: arc.nameVi, village: arc.nameVi });
      let idx = 0;
      for (const ch of extraCandidates) {
        if (result.length >= targetTotal) break;
        const anchor = this._placeFor(ch.key) || anchors[idx % anchors.length];
        const ring = Math.floor(idx / anchors.length);
        const angle = idx * 2.39996 + 0.55;
        const radius = 1.05 + (ring % 5) * 0.62 + ((idx % 3) * 0.28);
        let gx = Math.max(0.65, Math.min(10.35, anchor.gx + Math.cos(angle) * radius));
        let gy = Math.max(0.75, Math.min(10.15, anchor.gy + Math.sin(angle) * radius));

        usedKeys.add(ch.key);
        const era = resolveCharStageForArc(ch, arcOrder);
        const eraPng = (era && era.png) || ch.png;
        if (this.showPirates && eraPng) getImg(`${eraPng}?v=5`);
        result.push({
          key: ch.key,
          name: ch.name,
          faction: ch.faction,
          role: ch.epithet || ch.factionVi,
          bounty: (era && era.bounty) || ch.bounty,
          quote: ch.bio ? ch.bio.slice(0, 95) : `Cư dân tại ${anchor.name}`,
          gx,
          gy,
          homePlace: ch.homePlace || `${anchor.name} (${anchor.village || arc.nameVi})`,
          homeGx: anchor.gx,
          homeGy: anchor.gy,
          png: eraPng,
          pendingArt: ["fishman_island", "elbaf"].includes(arc.id) && !ch.fullBody,
          rank: era ? era.rank : ch.rank,
          rankGroup: era ? era.rankGroup : ch.rankGroup,
          stageIdx: era ? era.stageIdx : 0,
          stageLabel: era ? era.stageLabel : "",
          isStoryLead: false,
        });
        idx++;
      }

      // Place feet on the illustrated ground, keeping landmark pins clear.
      this.placedResidents = placeGridResidents(result, `assets/islands/${arc.id}.webp`,
        this.gridSize, [0.1, 0.12, 0.8, 0.76], buildings);

    }

    // Smoothly pan & zoom directly to a character's house/location on the 3D island!
    focusOnResident(charKey) {
      let target = this.placedResidents.find((r) => r.key === charKey);
      if (!target) {
        // Dynamically pin this resident from the 1,610+ DB onto their home landmark right now!
        const ch = this.charLookup[charKey];
        if (!ch || !this.arc) return;
        const era = resolveCharStageForArc(ch, this.arc.order || 1);
        const b = this._placeFor(ch.key) || this.arc.buildings[0] || { gx: 5.5, gy: 5.5, name: this.arc.nameVi };
        const eraPng = (era && era.png) || ch.png;
        target = {
          key: ch.key,
          name: ch.name,
          faction: ch.faction,
          role: ch.epithet,
          bounty: (era && era.bounty) || ch.bounty,
          quote: ch.bio || ch.homePlace,
          gx: Math.min(9.5, b.gx + 1.0),
          gy: Math.min(9.5, b.gy + 0.8),
          homePlace: ch.homePlace,
          homeGx: b.gx,
          homeGy: b.gy,
          png: eraPng,
          pendingArt: ["fishman_island", "elbaf"].includes(this.arc.id) && !ch.fullBody,
          rank: era ? era.rank : ch.rank,
          rankGroup: era ? era.rankGroup : ch.rankGroup,
          stageIdx: era ? era.stageIdx : 0,
          stageLabel: era ? era.stageLabel : "",
          isStoryLead: true,
        };
        this.placedResidents.push(target);
        this.placedResidents = placeGridResidents(this.placedResidents, `assets/islands/${this.arc.id}.webp`,
          this.gridSize, [0.1, 0.12, 0.8, 0.76], this.arc.buildings);
        target = this.placedResidents[this.placedResidents.length - 1];
        if (this.showPirates && eraPng) getImg(`${eraPng}?v=5`);
      }

      this.highlightedCharKey = charKey;
      centerCamera(this, target.gx, target.gy, 2.05);
    }

    rotateCamera(delta = 1) {
      this.rotation = (this.rotation + delta + 4) % 4;
    }

    setZoom(z, pivotX = null, pivotY = null) {
      const clamped = Math.max(0.85, Math.min(3.8, z));
      const oldZ = this.targetZoom || 1.0;
      if (pivotX !== null && pivotY !== null && Math.abs(clamped - oldZ) > 0.0001) {
        const cx = this.w * 0.5;
        const cy = this.h * 0.5;
        const ratio = clamped / oldZ;
        const nextPx = (pivotX - cx) - ((pivotX - cx) - this.targetPanX) * ratio;
        const nextPy = (pivotY - cy) - ((pivotY - cy) - this.targetPanY) * ratio;
        const clampedPan = this._clampPan(nextPx, nextPy, clamped);
        this.targetPanX = clampedPan.x;
        this.targetPanY = clampedPan.y;
      } else {
        const clampedPan = this._clampPan(this.targetPanX, this.targetPanY, clamped);
        this.targetPanX = clampedPan.x;
        this.targetPanY = clampedPan.y;
      }
      this.targetZoom = clamped;
      if (this.cb.onZoomChange) this.cb.onZoomChange(this.targetZoom);
    }

    _clampPan(px, py, z = this.targetZoom) {
      const rw = this.w * z;
      const rh = rw / 1.777;
      const maxX = Math.max(60, (rw - (this.w || 900)) * 0.5 + (this.w || 900) * 0.24);
      const maxY = Math.max(60, (rh - (this.h || 560)) * 0.5 + (this.h || 560) * 0.24);
      return {
        x: Math.max(-maxX, Math.min(maxX, px)),
        y: Math.max(-maxY, Math.min(maxY, py)),
      };
    }

    resetCamera() {
      this.targetZoom = 1.0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.rotation = 0;
      this.highlightedCharKey = null;
      if (this.cb.onZoomChange) this.cb.onZoomChange(1.0);
    }

    _getIslandRect() {
      const img = this.arc ? getImg(`assets/islands/${this.arc.id}.webp?v=${this.arc.mapVersion || 9}`) : null;
      const aspect = img && img.complete && img.naturalWidth > 0 ? img.naturalWidth / img.naturalHeight : 1.777;
      // Full-bleed crisp widescreen fit (fills entire wide panoramic viewport cleanly at 1.0x!)
      let rw = this.w * this.zoom;
      let rh = rw / aspect;
      if (rh > this.h * 0.96 * this.zoom && aspect < 1.3) {
        rh = this.h * 0.96 * this.zoom;
        rw = rh * aspect;
      }
      const rx = (this.w - rw) * 0.5 + this.panX;
      const ry = (this.h - rh) * 0.5 + this.panY;
      return { x: rx, y: ry, w: rw, h: rh, img };
    }

    projectPoint(gx, gy) {
      const nx = (gx - 0.5) / this.gridSize;
      const ny = (gy - 0.5) / this.gridSize;
      return projectOnMap(this._getIslandRect(), 0.1 + nx * 0.8, 0.12 + ny * 0.76, this.rotation);
    }

    _hitTest(mx, my, allowProximityFallback = false) {
      // 1. Prioritize direct clicks on glowing Submap Landmark Portal Badges (so nearby characters never steal landmark clicks!)
      for (let i = this.hitRegions.length - 1; i >= 0; i--) {
        const reg = this.hitRegions[i];
        if (reg.kind === "building" && mx >= reg.x && mx <= reg.x + reg.w && my >= reg.y && my <= reg.y + reg.h) {
          return reg;
        }
      }
      // 1b. Also prioritize direct proximity to a landmark crystal/beacon center (36px) before residents
      if (allowProximityFallback && this.showPins && this.arc && (this.arc.buildings || []).length) {
        let nearB = null;
        let nearD = 21 * Math.min(1.5, Math.max(0.85, this.zoom));
        for (const b of this.arc.buildings) {
          const pt = this.projectPoint(b.gx, b.gy);
          const d = Math.hypot(mx - pt.x, my - pt.y);
          if (d < nearD) {
            nearD = d;
            nearB = b;
          }
        }
        if (nearB) return { kind: "building", data: nearB };
      }
      // 2. Check characters & remaining clickable regions front-to-back
      for (let i = this.hitRegions.length - 1; i >= 0; i--) {
        const reg = this.hitRegions[i];
        if (mx >= reg.x && mx <= reg.x + reg.w && my >= reg.y && my <= reg.y + reg.h) {
          return reg;
        }
      }
      // 3. On click: if user clicked directly on a painted building/house near a landmark beacon (within 110px), enter that landmark's Submap!
      if (allowProximityFallback && this.showPins && this.arc && (this.arc.buildings || []).length) {
        let bestB = null;
        let bestD = 32 * Math.min(1.5, Math.max(0.85, this.zoom));
        for (const b of this.arc.buildings) {
          const pt = this.projectPoint(b.gx, b.gy);
          const d = Math.hypot(mx - pt.x, my - pt.y);
          if (d < bestD) {
            bestD = d;
            bestB = b;
          }
        }
        if (bestB) return { kind: "building", data: bestB };
      }
      return null;
    }

    _bindEvents() {
      this._suppressNextClick = false;
      this.wheelZoomEnabled = false;
      this._activePointers = new Map();
      this._pinchStartDist = 0;
      this._pinchStartZoom = 1;

      const handleMinimapJump = (mx, my) => {
        const mw = 112, mh = 112;
        const mmX = this.w - mw - 14;
        const mmY = this.h - mh - 46;
        if (this.zoom > 1.2 && this.w > 540 && mx >= mmX && mx <= mmX + mw && my >= mmY && my <= mmY + mh) {
          const nx = Math.max(0, Math.min(1, (mx - mmX) / mw));
          const ny = Math.max(0, Math.min(1, (my - mmY) / mh));
          const z = Math.max(1.45, this.targetZoom);
          const rw = this.w * z;
          const rh = rw / 1.777;
          const p = this._clampPan(-(nx - 0.5) * rw, -(ny - 0.5) * rh, z);
          this.targetZoom = z;
          this.targetPanX = p.x;
          this.targetPanY = p.y;
          if (this.cb.onZoomChange) this.cb.onZoomChange(this.targetZoom);
          return true;
        }
        return false;
      };

      this.canvas.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this._activePointers.size === 2) {
          const pts = Array.from(this._activePointers.values());
          this._pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          this._pinchStartZoom = this.targetZoom;
          this.isDragging = false;
          this.movedDuringDrag = true;
          return;
        }
        const rect = this.canvas.getBoundingClientRect();
        if (handleMinimapJump(e.clientX - rect.left, e.clientY - rect.top)) {
          this._suppressNextClick = true;
          this.isDragging = false;
          return;
        }
        this.isDragging = true;
        this.movedDuringDrag = false;
        this._suppressNextClick = false;
        this.dragStart = { x: e.clientX, y: e.clientY };
        this.panStart = { x: this.targetPanX, y: this.targetPanY };
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      });

      this.canvas.addEventListener("pointermove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        if (this._activePointers.has(e.pointerId)) {
          this._activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
          if (this._activePointers.size === 2) {
            const pts = Array.from(this._activePointers.values());
            const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
            const midX = (pts[0].x + pts[1].x) * 0.5 - rect.left;
            const midY = (pts[0].y + pts[1].y) * 0.5 - rect.top;
            this.setZoom(this._pinchStartZoom * (dist / this._pinchStartDist), midX, midY);
            return;
          }
        }

        if (this.isDragging) {
          const dx = e.clientX - this.dragStart.x;
          const dy = e.clientY - this.dragStart.y;
          if (!this.movedDuringDrag && Math.hypot(dx, dy) > 10) {
            this.movedDuringDrag = true;
          }
          if (this.movedDuringDrag) {
            const clamped = this._clampPan(this.panStart.x + dx, this.panStart.y + dy, this.targetZoom);
            this.targetPanX = clamped.x;
            this.targetPanY = clamped.y;
            this.panX = clamped.x;
            this.panY = clamped.y;
          }
          return;
        }

        const hit = this._hitTest(mx, my, false);
        this.hoveredItem = hit;
        this.canvas.style.cursor = hit ? "pointer" : "grab";
        if (this.cb.onHover) this.cb.onHover(hit);
      });

      this.canvas.addEventListener("pointerup", (e) => {
        this._activePointers.delete(e.pointerId);
        this._suppressNextClick = this.movedDuringDrag;
        this.isDragging = false;
        try {
          if (this.canvas.hasPointerCapture(e.pointerId)) {
            this.canvas.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
      });

      this.canvas.addEventListener("click", (e) => {
        if (this._suppressNextClick) {
          this._suppressNextClick = false;
          return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const hit = this._hitTest(mx, my, true);
        if (hit) {
          this.selectedItem = hit;
          if (hit.kind === "pirate" && this.cb.onSelectPirate) {
            this.highlightedCharKey = hit.data.key;
            this.cb.onSelectPirate(hit.data);
          } else if (hit.kind === "building" && this.cb.onSelectBuilding) {
            this.cb.onSelectBuilding(hit.data);
          }
        }
      });

      // Double-click empty terrain to smoothly zoom in right at cursor (or reset if already max!)
      this.canvas.addEventListener("dblclick", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const hit = this._hitTest(mx, my, false);
        if (hit) return;
        if (this.targetZoom >= 2.8) this.resetCamera();
        else this.setZoom(this.targetZoom + 0.7, mx, my);
      });

      this.canvas.addEventListener("pointercancel", (e) => {
        this._activePointers.delete(e.pointerId);
        this.isDragging = false;
        this.movedDuringDrag = false;
      });

      // Proportional, cursor-anchored zoom!
      // - Mac trackpad pinch (ctrlKey) & Ctrl+Wheel ALWAYS zoom smoothly without hijacking normal page scroll.
      // - Plain wheel zooms smoothly when user toggles "🖱️ Cuộn Zoom" ON (so scrolling down the page is never blocked!).
      this.canvas.addEventListener(
        "wheel",
        (e) => {
          const isPinchOrMod = e.ctrlKey || e.metaKey;
          if (!isPinchOrMod && !this.wheelZoomEnabled) {
            return; // Let page scroll naturally!
          }
          e.preventDefault();
          const rect = this.canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          const dy = Math.max(-90, Math.min(90, e.deltaY));
          const sensitivity = isPinchOrMod ? 0.009 : 0.0024;
          const factor = Math.exp(-dy * sensitivity);
          this.setZoom(this.targetZoom * factor, mx, my);
        },
        { passive: false }
      );

      window.addEventListener("resize", () => this.resize());
    }

    _loop() {
      if (!this.reducedMotion) this.time += 0.025;
      // Smooth spring camera interpolation
      this.zoom += (this.targetZoom - this.zoom) * 0.14;
      this.panX += (this.targetPanX - this.panX) * 0.14;
      this.panY += (this.targetPanY - this.panY) * 0.14;
      if (this.arc && this.w && this.h && this.canvas.offsetWidth) this.render();
      requestAnimationFrame(() => this._loop());
    }

    drawLandmarkBeacon(b, index) {
      const { x, y } = this.projectPoint(b.gx, b.gy);
      const active = this.previewId === b.id || this.hoveredItem?.data.id === b.id ||
        this.selectedItem?.data.id === b.id;
      const r = (this.w < 540 ? 11 : 15) + (active ? 3 : 0);
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = "#06101f";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 3;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(-r * 0.79, -r * 0.89);
      ctx.arc(0, -r * 1.5, r, 2.48, Math.PI * 2 + 0.66);
      ctx.closePath();
      ctx.fillStyle = active ? "#fff6cf" : "#ffce56";
      ctx.fill();
      ctx.shadowBlur = ctx.shadowOffsetY = 0;
      ctx.strokeStyle = "#311d0a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#14213a";
      ctx.font = `900 ${r}px system-ui`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(index, 0, -r * 1.5);
      ctx.restore();
      const hit = Math.max(15, r + 4);
      this.hitRegions.push({ kind: "building", data: b, x: x-hit, y: y-2*r-10, w: 2*hit, h: 2*r+17 });
    }

    residentSize(p) {
      const ultra = this.placedResidents.length > 65;
      const scale = Math.min(1.6, Math.max(0.72, this.zoom * (ultra ? 0.62 : 0.80)));
      const active = this.highlightedCharKey === p.key ||
        (this.hoveredItem?.kind === "pirate" && this.hoveredItem.data.key === p.key);
      return (active ? 92 : p.isStoryLead ? 64 : ultra ? 44 : 52) * scale;
    }

    drawResidentToken(p) {
      const ctx = this.ctx;
      const base = this.projectPoint(p.gx, p.gy);
      const col = FACTION_COLORS[p.faction] || "#fbbf24";
      const isHovered = this.hoveredItem && this.hoveredItem.kind === "pirate" && this.hoveredItem.data.key === p.key;
      const isHighlighted = this.highlightedCharKey === p.key;

      // Draw Residence Link ("🏠 Chỗ sinh sống") from character to their exact house/village!
      if (this.showHomes && (isHovered || isHighlighted || p.isStoryLead)) {
        const homePt = this.projectPoint(p.homeGx, p.homeGy);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        const midX = (base.x + homePt.x) / 2;
        const midY = Math.min(base.y, homePt.y) - 18;
        ctx.quadraticCurveTo(midX, midY, homePt.x, homePt.y);
        ctx.strokeStyle = isHovered || isHighlighted ? "#fde047" : col + "77";
        ctx.lineWidth = isHovered || isHighlighted ? 2.6 : 1.3;
        ctx.setLineDash([5, 4]);
        ctx.lineDashOffset = -this.time * 16;
        ctx.stroke();
        ctx.restore();
      }

      // Smart responsive sprite sizing (auto-adjusts neatly when 100–280+ residents are on screen!)
      const isUltraCrowd = this.placedResidents.length > 65;
      const scaleFactor = Math.min(1.6, Math.max(0.72, this.zoom * (isUltraCrowd ? 0.62 : 0.80)));
      const size = this.residentSize(p);

      ctx.save();
      // Full-body transparent PNG sprite with ERA-ACCURATE Tier-Scaled Aura (EX -> F)!
      const chData = this.charLookup[p.key];
      const rank = p.rank || (chData ? chData.rank : "C");
      const rankGrp = p.rankGroup || (chData ? chData.rankGroup : rank.replace(/[+-]$/, ""));
      const ts = drawTierAura(ctx, base.x, base.y, size, rankGrp, this.time, scaleFactor, p.gx * 1.7 + p.gy, isHovered || isHighlighted);

      // Highlight spotlight ring when focused via "Chỉ đường tới nhà"
      if (isHighlighted) {
        const pulse = 1 + Math.sin(this.time * 4) * 0.2;
        ctx.beginPath();
        ctx.ellipse(base.x, base.y + 2, 34 * scaleFactor * pulse, 15 * scaleFactor * pulse, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }

      const img = p.png && !p.pendingArt ? getImg(`${p.png}?v=5`) : null;
      if (p.pendingArt) drawPendingCharacter(ctx, base.x, base.y, size, ts.color);
      if (img && img.complete && img.naturalWidth > 0) {
        const ratio = Math.min(size / img.naturalWidth, (size * 1.25) / img.naturalHeight);
        const rw = img.naturalWidth * ratio;
        const rh = img.naturalHeight * ratio;
        ctx.shadowColor = isHighlighted ? "#fde047" : ts.color;
        ctx.shadowBlur = isHovered || isHighlighted ? 18 : ts.shadow;
        const artRequired = ["thriller_bark", "romance_dawn"].includes(this.arc.id) || (this.arc.order >= 2 && this.arc.order <= 16);
        const hasArcArt = this.arc.id === "thriller_bark" ? !!window.THRILLER_ART?.[p.key]
          : this.arc.id === "romance_dawn" ? !!window.ROMANCE_DAWN_ART?.[p.key]
          : !!(window.EARLY_SAGA_ART?.[p.key] || window.ROMANCE_DAWN_ART?.[p.key]);
        if (artRequired && !hasArcArt) ctx.filter = "contrast(1.1) saturate(1.14)";
        ctx.drawImage(img, base.x - rw / 2, base.y - rh + 4, rw, rh);
        ctx.filter = "none";
        ctx.shadowBlur = 0;
      }

      // Crisp Tier Rank + Name pill badge below boots (visible across scattered island residents!)
      const showLabel = isHovered || isHighlighted || !isUltraCrowd || p.isStoryLead || this.zoom >= 1.35;
      if (showLabel) {
        const rawShort = p.name.split("(")[0].replace(/^(Hoàng Tử|Thánh|Đô Đốc|Phó Đô Đốc|Đại Tá|Thuyền Trưởng|Tứ Hoàng|Thị Trưởng|Tiểu Thư|Công Chúa|Bác Sĩ|Lão Trưởng|Chị|Ông Lão|Bà Trùm Sơn Tặc|Trưởng Làng|Sơn Tặc|Cô Bé)\s+/i, "").trim();
        const shortName = rawShort.length > 12 ? rawShort.slice(0, 10) + "…" : rawShort;
        if (this.actorLabels(p.key, base.x, base.y, shortName, rank, isHovered || isHighlighted))
          drawRankNameplate(ctx, base.x, base.y, rank, rankGrp, shortName, isHovered || isHighlighted);
      }
      ctx.restore();

      this.hitRegions.push({
        kind: "pirate",
        data: p,
        x: base.x - size * 0.45,
        y: base.y - size * 1.05,
        w: size * 0.9,
        h: size * 1.15 + 18,
      });
    }

    drawMinimap(rect) {
      const ctx = this.ctx;
      const mw = 112;
      const mh = 112;
      const mx = this.w - mw - 14;
      const my = this.h - mh - 46;

      ctx.save();
      roundedRectPath(ctx, mx, my, mw, mh, 12);
      ctx.fillStyle = "rgba(6, 14, 31, 0.86)";
      ctx.fill();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.clip();

      if (rect.img && rect.img.complete && rect.img.naturalWidth > 0) {
        ctx.globalAlpha = 0.72;
        ctx.drawImage(rect.img, mx + 4, my + 4, mw - 8, mh - 8);
        ctx.globalAlpha = 1;
      }

      // Draw tiny dots for every resident on minimap
      for (const p of this.placedResidents) {
        const px = mx + 6 + ((p.gx / this.gridSize) * (mw - 12));
        const py = my + 6 + ((p.gy / this.gridSize) * (mh - 12));
        ctx.fillStyle = p.key === this.highlightedCharKey ? "#fde047" : FACTION_COLORS[p.faction] || "#fff";
        ctx.beginPath();
        ctx.arc(px, py, p.key === this.highlightedCharKey ? 3.5 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Current viewport rectangle on minimap
      const vx = mx + ((-rect.x) / rect.w) * mw;
      const vy = my + ((-rect.y) / rect.h) * mh;
      const vw = (this.w / rect.w) * mw;
      const vh = (this.h / rect.h) * mh;
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(vx, vy, vw, vh);
      ctx.restore();
    }

    drawWeather() {
      if (!this.showWeather || !this.arc) return;
      const weather = this.arc.theme.weather;
      const ctx = this.ctx;
      for (const pt of this.particles) {
        if (!this.reducedMotion) {
          pt.x = (pt.x + pt.vx + 1) % 1;
          pt.y = (pt.y + pt.vy) % 1;
        }
        const sx = pt.x * this.w;
        const sy = pt.y * this.h;
        if (weather === "sakura") {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(this.time + pt.phase);
          ctx.fillStyle = "rgba(251, 182, 206, 0.88)";
          ctx.beginPath();
          ctx.ellipse(0, 0, 5 * pt.s, 2.5 * pt.s, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (weather === "snow" || weather === "norse") {
          ctx.fillStyle = weather === "norse" && pt.phase > 4.2 ? "rgba(253, 224, 71, 0.78)" : "rgba(248, 250, 252, 0.78)";
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2 * pt.s, 0, Math.PI * 2);
          ctx.fill();
        } else if (weather === "storm") {
          ctx.strokeStyle = "rgba(186, 230, 253, 0.35)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - 5, sy + 14);
          ctx.stroke();
        } else if (weather === "cyber") {
          ctx.fillStyle = pt.phase > 3 ? "rgba(34, 211, 238, 0.65)" : "rgba(232, 121, 249, 0.65)";
          ctx.fillRect(sx, sy, 3 * pt.s, 3 * pt.s);
        }
      }
    }

    render() {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      this.hitRegions = [];
      this.placedLabels = [];

      const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.78);
      if (this.nightMode) {
        bg.addColorStop(0, "#0b1e3d");
        bg.addColorStop(1, "#040b18");
      } else {
        bg.addColorStop(0, "#1c62ad");
        bg.addColorStop(0.65, "#11437d");
        bg.addColorStop(1, "#09254a");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const rect = this._getIslandRect();
      const readyImg =
        rect.img && rect.img.complete && rect.img.naturalWidth > 0
          ? rect.img
          : this.arc
          ? getImg(`assets/previews/${this.arc.id}.webp${this.arc.mapVersion ? "?v=" + this.arc.mapVersion : ""}`)
          : null;
      if (readyImg && readyImg.complete && readyImg.naturalWidth > 0) {
        ctx.save();
        roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 24);
        ctx.shadowColor = "rgba(2, 6, 23, 0.65)";
        ctx.shadowBlur = 28;
        ctx.fillStyle = "#11437d";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.clip();

        ctx.translate(rect.x + rect.w / 2, rect.y + rect.h / 2);
        if (this.rotation === 1) ctx.scale(-1, 1);
        else if (this.rotation === 2) ctx.rotate(0.05);
        else if (this.rotation === 3) ctx.rotate(-0.05);

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(detailedMap(this, readyImg), -rect.w / 2, -rect.h / 2, rect.w, rect.h);
        if (this.nightMode) {
          ctx.fillStyle = "rgba(7, 16, 40, 0.45)";
          ctx.fillRect(-rect.w / 2, -rect.h / 2, rect.w, rect.h);
        }
        ctx.restore();

        ctx.save();
        roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 24);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.55)";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      // Village banners
      if (this.showVillages) {
        for (const v of this.arc.villages || []) {
          const vp = this.projectPoint(v.gx, v.gy);
          ctx.save();
          ctx.font = "800 9.5px 'Chakra Petch', sans-serif";
          const cleanV = v.name.split("(")[0].replace(/^Tầng \d:\s*/i, "").trim();
          const shortV = cleanV.length > 22 ? cleanV.slice(0, 20) + "…" : cleanV;
          const txt = `🏘️ ${shortV}`;
          const tw = ctx.measureText(txt).width;
          const bw = tw + 14;
          const bh = 18;
          const bx = Math.max(8, Math.min(w - bw - 8, vp.x - bw / 2));
          let by = vp.y + 18;
          for (let tries = 0; tries < 5; tries++) {
            const hit = this.placedLabels.some((r) => bx < r.x + r.w + 4 && bx + bw + 4 > r.x && by < r.y + r.h + 3 && by + bh + 3 > r.y);
            if (!hit) break;
            by += 21;
          }
          this.placedLabels.push({ x: bx, y: by, w: bw, h: bh });
          ctx.fillStyle = "rgba(254, 243, 199, 0.94)";
          roundedRectPath(ctx, bx, by, bw, bh, 9);
          ctx.fill();
          ctx.strokeStyle = "#b45309";
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = "#451a03";
          ctx.textAlign = "center";
          ctx.fillText(txt, bx + bw / 2, by + 12.5);
          ctx.restore();

          // Make Village Banners clickable too -> opens the nearest landmark submap inside this village!
          const blds = this.arc.buildings || [];
          if (blds.length) {
            let bestB = blds[0], bestD = Infinity;
            for (const bb of blds) {
              const d = Math.hypot(bb.gx - v.gx, bb.gy - v.gy);
              if (d < bestD) { bestD = d; bestB = bb; }
            }
            this.hitRegions.push({ kind: "building", data: bestB, x: bx, y: by, w: bw, h: bh });
          }
        }
      }

      // Depth-sorted Spacious Full-Body PNG Residents
      if (this.showPirates) {
        const sorted = this.placedResidents.slice().sort((a, b) => this.projectPoint(a.gx, a.gy).y - this.projectPoint(b.gx, b.gy).y);
        this.actorLabels = actorLabelLayout(sorted.map(p => {
          const pt = this.projectPoint(p.gx, p.gy);
          return { key: p.key, ...pt, size: this.residentSize(p) };
        }));
        for (const p of sorted) this.drawResidentToken(p);
      }

      // Draw Landmark Submap Portal Pins ON TOP so every landmark is 100% visible & clickable!
      if (this.showPins) this.arc.buildings.forEach((b, i) => this.drawLandmarkBeacon(b, i + 1));

      this.drawWeather();
      if (this.zoom > 1.2 && w > 540) this.drawMinimap(rect);
      if (w > 540) this._drawCompass(w - 38, 38);
    }

    _drawCompass(cx, cy) {
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(9, 17, 34, 0.8)";
      ctx.fill();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.8)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.rotate((-this.rotation * Math.PI) / 2);
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.moveTo(0, -13);
      ctx.lineTo(4, 0);
      ctx.lineTo(-4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#cbd5e1";
      ctx.beginPath();
      ctx.moveTo(0, 13);
      ctx.lineTo(4, 0);
      ctx.lineTo(-4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fef08a";
      ctx.font = "800 8.5px 'Chakra Petch', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("N", 0, -15);
      ctx.restore();
    }
  }

  // =========================================================================
  // 3. INTERACTIVE 2.5D/3D INDOOR SUBMAP ENGINE (CUTAWAY RPG FLOORPLAN MAP)
  //    Full Pan, Zoom (3.8x), Rotate, Torchlight, Minimap Radar,
  //    Multi-Room Zones, Treasure/Poneglyph Pins & Full-Body PNG Characters!
  // =========================================================================
  class IndoorSubmap25D {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.cb = callbacks || {};

      this.submapImageUrl = "";
      this.sceneImageUrl = "";
      this.viewMode = "submap"; // "submap" (Isometric 2.5D Cutaway Floorplan) | "scene" (Anime Perspective)
      this.rooms = [];
      this.artifacts = [];
      this.actors = [];
      this.buildingName = "";

      this.gridSize = 10;
      this.zoom = 1.0;
      this.targetZoom = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.rotation = 0;
      this.torchMode = false;
      this.showActors = false;
      this.showRooms = true;

      this.time = 0;
      this.active = false;
      this.hoveredItem = null;
      this.selectedItem = null;
      this.highlightedKey = null;
      this.hitRegions = [];
      this.isDragging = false;
      this.movedDuringDrag = false;
      this.dragStart = { x: 0, y: 0 };
      this.panStart = { x: 0, y: 0 };
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      canvas.addEventListener("pointerleave", () => {
        this.hoveredItem = null;
        this.cb.onHover?.(null);
      });
      this._bindEvents();
      this._loop();
    }

    setActive(flag) {
      this.active = !!flag;
      if (this.active) {
        requestAnimationFrame(() => this.resize());
      }
    }

    resize() {
      fitCanvas(this);
    }

    loadSubmap({ buildingName, submapImage, sceneImage, zones, rooms, artifacts, actors, destinations, focus }) {
      this.viewMode = "submap";
      this.buildingName = buildingName || "";
      this.submapImageUrl = submapImage ? `${submapImage}?v=12` : "";
      this.sceneImageUrl = sceneImage ? `${sceneImage}?v=9` : "";
      if (this.submapImageUrl) getImg(this.submapImageUrl);
      if (this.sceneImageUrl) getImg(this.sceneImageUrl);

      this.zoom = 1.0;
      this.targetZoom = 1.0;
      this.panX = 0;
      this.panY = 0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.rotation = 0;
      this.selectedItem = null;
      this.hoveredItem = null;
      this.highlightedKey = null;
      if (this.cb.onZoomChange) this.cb.onZoomChange(1.0);

      // Distribute rooms naturally across the 4 cutaway floorplan quadrants
      const ROOM_SLOTS = [
        { gx: 2.7, gy: 3.0, rw: 3.4, rh: 2.9, col: "#38bdf8" },
        { gx: 7.4, gy: 3.0, rw: 3.4, rh: 2.9, col: "#fbbf24" },
        { gx: 2.8, gy: 7.3, rw: 3.4, rh: 2.9, col: "#34d399" },
        { gx: 7.4, gy: 7.3, rw: 3.4, rh: 2.9, col: "#f472b6" },
      ];
      this.rooms = (rooms || []).map((raw, i) => {
        const s = ROOM_SLOTS[i % ROOM_SLOTS.length];
        const parts = raw.split(":");
        const title = parts[0].trim();
        return {
          idx: i,
          destination: destinations?.[i],
          current: i === focus,
          regional: !!destinations,
          title,
          desc: raw,
          gx: zones?.[i]?.[0] ?? s.gx,
          gy: zones?.[i]?.[1] ?? s.gy,
          rw: s.rw,
          rh: s.rh,
          color: s.col,
        };
      });

      const ART_SLOTS = [
        { gx: 5.0, gy: 4.8 },
        { gx: 5.0, gy: 7.8 },
        { gx: 8.6, gy: 5.2 },
      ];
      this.artifacts = (artifacts || []).slice(0, 3).map((txt, i) => {
        const s = ART_SLOTS[i % ART_SLOTS.length];
        return { idx: i, title: `✨ Bảo Vật #${i + 1}`, desc: txt, gx: s.gx, gy: s.gy };
      });

      // Keep hand-authored placements and spread additional actors around each landmark.
      const anchors = this.rooms.length ? this.rooms : [{ gx: 5.0, gy: 5.2, title: buildingName }];
      const occupied = (actors || []).filter(a => a.gx != null && a.gy != null).map(a => [a.gx, a.gy]);
      const spacing = actors.length > 18 ? 1.05 : actors.length > 10 ? 1.3 : 1.6;
      const distance = (x, y, otherX, otherY) => Math.hypot(x - otherX, (y - otherY) * 0.7);
      this.actors = (actors || []).map((a, i) => {
        const roomIdx = Number.isInteger(a.room) && anchors[a.room] ? a.room : i % anchors.length;
        const room = anchors[roomIdx];
        let gx = a.gx;
        let gy = a.gy;
        if (gx == null || gy == null) {
          let bestScore = -Infinity;
          // Try staggered rows near this room, allowing the crowded maps to
          // spread out while avoiding hand-placed sprites and their nameplates.
          for (const dy of [0.6, 2.25, -1.05, 3.9, -2.7]) {
            for (const dx of [0, -1.35, 1.35, -2.7, 2.7, -4.05, 4.05]) {
              const x = Math.max(0.8, Math.min(9.6, room.gx + dx));
              const y = Math.max(1.4, Math.min(9.4, room.gy + dy));
              const clearance = Math.min(spacing, ...occupied.map(([ox, oy]) => distance(x, y, ox, oy)));
              const score = clearance * 4 - distance(x, y, room.gx, room.gy + 0.6) * 0.35;
              if (score <= bestScore) continue;
              bestScore = score;
              gx = x;
              gy = y;
            }
          }
          occupied.push([gx, gy]);
        }
        if (a.png) getImg(`${a.png}?v=10`);
        return {
          ...a,
          roomIdx,
          roomTitle: room.title,
          homeGx: room.gx,
          homeGy: room.gy,
          gx, gy,
        };
      });

      this.actorAnchors = this.actors;
      this.positionActors();
      this.resize();
    }

    positionActors() {
      if (!this.actorAnchors) return;
      const scene = this.viewMode === "scene" && this.sceneImageUrl;
      this.actors = placeGridResidents(this.actorAnchors,
        scene || this.submapImageUrl, this.gridSize, [0.08, 0.12, 0.84, 0.78],
        scene ? [] : this.rooms);
    }

    setViewMode(mode) {
      this.resetCamera();
      this.viewMode = mode === "scene" ? "scene" : "submap";
      this.positionActors();
    }

    rotateCamera(delta = 1) {
      this.rotation = (this.rotation + delta + 4) % 4;
    }

    _clampPan(px, py, z = this.targetZoom) {
      const rw = (this.w || 900) * 0.96 * z;
      const rh = rw / 1.777;
      const maxX = Math.max(55, (rw - (this.w || 900)) * 0.5 + (this.w || 900) * 0.24);
      const maxY = Math.max(55, (rh - (this.h || 520)) * 0.5 + (this.h || 520) * 0.24);
      return {
        x: Math.max(-maxX, Math.min(maxX, px)),
        y: Math.max(-maxY, Math.min(maxY, py)),
      };
    }

    setZoom(z, pivotX = null, pivotY = null) {
      const clamped = Math.max(0.9, Math.min(3.8, z));
      const oldZ = this.targetZoom || 1.0;
      if (pivotX !== null && pivotY !== null && Math.abs(clamped - oldZ) > 0.0001) {
        const cx = this.w * 0.5;
        const cy = this.h * 0.5;
        const ratio = clamped / oldZ;
        const nextPx = (pivotX - cx) - ((pivotX - cx) - this.targetPanX) * ratio;
        const nextPy = (pivotY - cy) - ((pivotY - cy) - this.targetPanY) * ratio;
        const cp = this._clampPan(nextPx, nextPy, clamped);
        this.targetPanX = cp.x;
        this.targetPanY = cp.y;
      } else {
        const cp = this._clampPan(this.targetPanX, this.targetPanY, clamped);
        this.targetPanX = cp.x;
        this.targetPanY = cp.y;
      }
      this.targetZoom = clamped;
      if (this.cb.onZoomChange) this.cb.onZoomChange(this.targetZoom);
    }

    resetCamera() {
      this.targetZoom = 1.0;
      this.targetPanX = 0;
      this.targetPanY = 0;
      this.rotation = 0;
      this.highlightedKey = null;
      if (this.cb.onZoomChange) this.cb.onZoomChange(1.0);
    }

    focusOnPoint(gx, gy, zoomLevel = 2.05) {
      centerCamera(this, gx, gy, zoomLevel);
    }

    focusOnRoom(idx) {
      const r = this.rooms[idx];
      if (!r) return;
      this.selectedItem = { kind: "room", data: r };
      this.focusOnPoint(r.gx, r.gy, 1.85);
      if (this.cb.onSelectRoom) this.cb.onSelectRoom(r);
    }

    focusOnActor(charKey) {
      const a = this.actors.find((x) => x.key === charKey);
      if (!a) return;
      this.highlightedKey = charKey;
      this.selectedItem = { kind: "actor", data: a };
      this.focusOnPoint(a.gx, a.gy, 2.15);
    }

    _getMapRect() {
      const url = this.viewMode === "scene" && this.sceneImageUrl ? this.sceneImageUrl : this.submapImageUrl;
      const img = url ? getImg(url) : null;
      const aspect = img && img.complete && img.naturalWidth > 0 ? img.naturalWidth / img.naturalHeight : 1.714;
      let rw = (this.w || 900) * 0.97 * this.zoom;
      let rh = rw / aspect;
      if (rh > (this.h || 480) * 0.96 * this.zoom) {
        rh = (this.h || 480) * 0.96 * this.zoom;
        rw = rh * aspect;
      }
      const rx = ((this.w || 900) - rw) * 0.5 + this.panX;
      const ry = ((this.h || 480) - rh) * 0.5 + this.panY;
      return { x: rx, y: ry, w: rw, h: rh, img };
    }

    projectPoint(gx, gy) {
      const nx = (gx - 0.5) / this.gridSize;
      const ny = (gy - 0.5) / this.gridSize;
      return projectOnMap(this._getMapRect(), 0.08 + nx * 0.84, 0.12 + ny * 0.78, this.rotation);
    }

    _hitTest(mx, my) {
      // Actors first when clicked directly on their full-body PNG, then artifacts/rooms
      for (let i = this.hitRegions.length - 1; i >= 0; i--) {
        const reg = this.hitRegions[i];
        if (mx >= reg.x && mx <= reg.x + reg.w && my >= reg.y && my <= reg.y + reg.h) {
          return reg;
        }
      }
      return null;
    }

    _bindEvents() {
      this._suppressNextClick = false;
      this.canvas.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        this.isDragging = true;
        this.movedDuringDrag = false;
        this._suppressNextClick = false;
        this.dragStart = { x: e.clientX, y: e.clientY };
        this.panStart = { x: this.targetPanX, y: this.targetPanY };
        try { this.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      });

      this.canvas.addEventListener("pointermove", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;

        if (this.isDragging) {
          const dx = e.clientX - this.dragStart.x;
          const dy = e.clientY - this.dragStart.y;
          if (!this.movedDuringDrag && Math.hypot(dx, dy) > 10) this.movedDuringDrag = true;
          if (this.movedDuringDrag) {
            const cp = this._clampPan(this.panStart.x + dx, this.panStart.y + dy, this.targetZoom);
            this.targetPanX = cp.x;
            this.targetPanY = cp.y;
            this.panX = cp.x;
            this.panY = cp.y;
          }
          return;
        }

        const hit = this._hitTest(mx, my);
        this.hoveredItem = hit;
        this.canvas.style.cursor = hit ? "pointer" : "grab";
        if (this.cb.onHover) this.cb.onHover(hit);
      });

      this.canvas.addEventListener("pointerup", (e) => {
        this._suppressNextClick = this.movedDuringDrag;
        this.isDragging = false;
        try {
          if (this.canvas.hasPointerCapture(e.pointerId)) {
            this.canvas.releasePointerCapture(e.pointerId);
          }
        } catch (_) {}
      });

      // Handle submap room/artifact/actor clicks on native `click` so nested
      // <dialog closedby="any"> modals (charModal) are NEVER auto-dismissed!
      this.canvas.addEventListener("click", (e) => {
        if (this._suppressNextClick) {
          this._suppressNextClick = false;
          return;
        }
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        // Click minimap to teleport camera inside submap
        const mw = 104, mh = 68;
        const mmX = this.w - mw - 12, mmY = this.h - mh - 36;
        if (this.zoom > 1.2 && this.w > 540 && mx >= mmX && mx <= mmX + mw && my >= mmY && my <= mmY + mh) {
          const nx = Math.max(0, Math.min(1, (mx - mmX) / mw));
          const ny = Math.max(0, Math.min(1, (my - mmY) / mh));
          const z = Math.max(1.5, this.targetZoom);
          const rw = this.w * 0.96 * z;
          const rh = rw / 1.777;
          const cp = this._clampPan(-(nx - 0.5) * rw, -(ny - 0.5) * rh, z);
          this.targetZoom = z;
          this.targetPanX = cp.x;
          this.targetPanY = cp.y;
          if (this.cb.onZoomChange) this.cb.onZoomChange(this.targetZoom);
          return;
        }
        const hit = this._hitTest(mx, my);
        if (hit) {
          this.selectedItem = hit;
          if (hit.kind === "actor" && this.cb.onSelectActor) {
            this.highlightedKey = hit.data.key;
            this.cb.onSelectActor(hit.data);
          } else if (hit.kind === "room" && this.cb.onSelectRoom) {
            this.cb.onSelectRoom(hit.data);
          } else if (hit.kind === "artifact" && this.cb.onSelectArtifact) {
            this.cb.onSelectArtifact(hit.data);
          }
        }
      });

      this.canvas.addEventListener("dblclick", (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        if (this._hitTest(mx, my)) return;
        if (this.targetZoom >= 2.8) this.resetCamera();
        else this.setZoom(this.targetZoom + 0.7, mx, my);
      });

      this.canvas.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          const rect = this.canvas.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          const dy = Math.max(-90, Math.min(90, e.deltaY));
          const sensitivity = e.ctrlKey || e.metaKey ? 0.009 : 0.0026;
          const factor = Math.exp(-dy * sensitivity);
          this.setZoom(this.targetZoom * factor, mx, my);
        },
        { passive: false }
      );

      window.addEventListener("resize", () => {
        if (this.active) this.resize();
      });
    }

    _loop() {
      if (this.active && this.w > 0 && this.h > 0) {
        if (!this.reducedMotion) this.time += 0.025;
        this.zoom += (this.targetZoom - this.zoom) * 0.16;
        this.panX += (this.targetPanX - this.panX) * 0.16;
        this.panY += (this.targetPanY - this.panY) * 0.16;
        this.render();
      }
      requestAnimationFrame(() => this._loop());
    }

    render() {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      this.hitRegions = [];

      // Blueprint architectural deep backdrop
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.78);
      bg.addColorStop(0, this.torchMode ? "#1b1208" : "#0e2244");
      bg.addColorStop(1, "#040b18");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural blueprint grid in outer margin
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 36) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 36) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }
      ctx.restore();

      const rect = this._getMapRect();
      if (rect.img && rect.img.complete && rect.img.naturalWidth > 0) {
        ctx.save();
        roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 18);
        ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
        ctx.shadowBlur = 24;
        ctx.fillStyle = "#08142b";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.clip();

        ctx.translate(rect.x + rect.w / 2, rect.y + rect.h / 2);
        if (this.rotation === 1) ctx.scale(-1, 1);
        else if (this.rotation === 2) ctx.rotate(0.05);
        else if (this.rotation === 3) ctx.rotate(-0.05);

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(detailedMap(this, rect.img), -rect.w / 2, -rect.h / 2, rect.w, rect.h);

        if (this.torchMode) {
          ctx.fillStyle = "rgba(10, 6, 2, 0.44)";
          ctx.fillRect(-rect.w / 2, -rect.h / 2, rect.w, rect.h);
          const torch = ctx.createRadialGradient(0, 0, 20, 0, 0, rect.w * 0.45);
          torch.addColorStop(0, "rgba(251, 191, 36, 0.24)");
          torch.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = torch;
          ctx.fillRect(-rect.w / 2, -rect.h / 2, rect.w, rect.h);
        }
        ctx.restore();

        ctx.save();
        roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 18);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      }

      // A perspective illustration has no map coordinates.
      if (this.viewMode === "submap" && this.showRooms && !this.showActors) {
        for (const room of this.rooms) this.drawZonePin(room);
      }

      // 3. Draw Full-Body Transparent PNG Characters Standing Inside Their Exact Rooms!
      if (this.showActors) {
        const sorted = this.actors.slice().sort((a, b) => this.projectPoint(a.gx, a.gy).y - this.projectPoint(b.gx, b.gy).y);
        const crowdScale = sorted.length > 18 ? 0.62 : sorted.length > 14 ? 0.7 : sorted.length > 10 ? 0.77 : sorted.length > 7 ? 0.86 : 1;
        const labelLayout = actorLabelLayout(sorted.map(a => {
          const pt = this.projectPoint(a.gx, a.gy);
          const active = this.highlightedKey === a.key ||
            (this.hoveredItem?.kind === "actor" && this.hoveredItem.data.key === a.key);
          const scale = Math.min(1.55, this.zoom * Math.min(1, w / 960));
          return { key: a.key, ...pt, size: (active ? 104 : 84) * scale * crowdScale * (a.spriteScale || 1) };
        }));
        for (const a of sorted) {
          const p = this.projectPoint(a.gx, a.gy);
          const homeP = this.projectPoint(a.homeGx, a.homeGy);
          const isHov = this.hoveredItem && this.hoveredItem.kind === "actor" && this.hoveredItem.data.key === a.key;
          const isHi = this.highlightedKey === a.key;
          const col = a.color || "#fbbf24";
          const scale = Math.min(1.55, this.zoom * Math.min(1, w / 960));
          const spriteSize = (isHov || isHi ? 104 : 84) * scale * crowdScale * (a.spriteScale || 1);

          ctx.save();
          // Golden dashed link from actor to their room
          if (this.showRooms && (isHov || isHi)) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(homeP.x, homeP.y);
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 2;
            ctx.setLineDash([4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Tier-scaled glowing pedestal, Haki ring, aura halo & rising sparks!
          const aRank = a.rank || "C";
          const aGrp = a.rankGroup || aRank.replace(/[+-]$/, "");
          const ts = drawTierAura(ctx, p.x, p.y, spriteSize, aGrp, this.time, scale, a.gx * 2.1 + a.gy, isHov || isHi, aRank, true);

          const img = a.png && !a.pendingArt ? getImg(`${a.png}?v=10`) : null;
          if (a.pendingArt) drawPendingCharacter(ctx, p.x, p.y, spriteSize, ts.color);
          if (img && img.complete && img.naturalWidth > 0) {
            const ratio = Math.min(spriteSize / img.naturalWidth, (spriteSize * 1.25) / img.naturalHeight);
            const rw = img.naturalWidth * ratio;
            const rh = img.naturalHeight * ratio;
            ctx.shadowColor = ts.color;
            ctx.shadowBlur = (ts.shadow + (isHov || isHi ? 12 : 6)) * ctx.getTransform().a;
            const artRequired = ["thriller_bark", "romance_dawn"].includes(this.arcId) || (this.arcOrder >= 2 && this.arcOrder <= 16);
            const hasArcArt = this.arcId === "thriller_bark" ? !!window.THRILLER_ART?.[a.key]
              : this.arcId === "romance_dawn" ? !!window.ROMANCE_DAWN_ART?.[a.key]
              : !!(window.EARLY_SAGA_ART?.[a.key] || window.ROMANCE_DAWN_ART?.[a.key]);
            if (artRequired && !hasArcArt) ctx.filter = "contrast(1.1) saturate(1.14)";
            ctx.drawImage(img, p.x - rw / 2, p.y - rh + 5, rw, rh);
            ctx.filter = "none";
            ctx.shadowBlur = 0;
          }

          // Speech bubble on hover
          if (isHov && a.quote) {
            const qTxt = `“${a.quote.slice(0, 44)}${a.quote.length > 44 ? "…" : ""}”`;
            ctx.font = "700 9.5px 'Be Vietnam Pro', sans-serif";
            const qw = ctx.measureText(qTxt).width + 14;
            const qx = Math.max(8, Math.min(w - qw - 8, p.x - qw / 2));
            const qy = p.y - spriteSize * 1.15 - 24;
            ctx.fillStyle = "rgba(255, 251, 235, 0.96)";
            roundedRectPath(ctx, qx, qy, qw, 20, 8);
            ctx.fill();
            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 1.4;
            ctx.stroke();
            ctx.fillStyle = "#0f172a";
            ctx.textAlign = "center";
            ctx.fillText(qTxt, qx + qw / 2, qy + 13.5);
          }

          // Always show crisp colored [RANK] + Nameplate inside Submaps!
          const shortN = a.shortName || a.name.split("(")[0].trim();
          const dispName = shortN.length > 13 ? shortN.slice(0, 11) + "…" : shortN;
          if (labelLayout(a.key, p.x, p.y, dispName, aRank, isHov || isHi))
            drawRankNameplate(ctx, p.x, p.y, aRank, aGrp, dispName, isHov || isHi);
          ctx.restore();

          this.hitRegions.push({
            kind: "actor",
            data: a,
            x: p.x - spriteSize * 0.42,
            y: p.y - spriteSize * 1.05,
            w: spriteSize * 0.84,
            h: spriteSize * 1.15 + 20,
          });
        }
      }

      // 4. Minimap Radar inside Submap bottom-right corner
      if (this.zoom > 1.2 && w > 540) this._drawSubmapMinimap(rect);
    }

    drawZonePin(room) {
      const { x, y } = this.projectPoint(room.gx, room.gy);
      const active = room.current || this.hoveredItem?.data === room || this.selectedItem?.data === room;
      const index = room.idx + 1;
      const r = (this.w < 540 ? 11 : 15) + (active ? 3 : 0);
      const ctx = this.ctx;
      ctx.save();
      ctx.translate(x, y);
      ctx.shadowColor = "#06101f";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 3;
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.lineTo(-r * 0.79, -r * 0.89);
      ctx.arc(0, -r * 1.5, r, 2.48, Math.PI * 2 + 0.66);
      ctx.closePath();
      ctx.fillStyle = room.current ? "#56f0de" : active ? "#fff6cf" : "#ffce56";
      ctx.fill();
      ctx.shadowBlur = ctx.shadowOffsetY = 0;
      ctx.strokeStyle = "#311d0a";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = "#14213a";
      ctx.font = `900 ${r}px system-ui`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(index, 0, -r * 1.5);
      ctx.restore();
      if (room.regional && (this.w >= 580 || this.zoom > 1.4)) {
        ctx.save();
        ctx.font = "700 12px system-ui";
        const width = ctx.measureText(room.title).width + 16;
        const left = Math.max(3, Math.min(this.w - width - 3, x - width / 2));
        const top = y + 7;
        roundedRectPath(ctx, left, top, width, 22, 7);
        ctx.fillStyle = room.current ? "#073f49" : "rgba(5,20,38,0.9)";
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(room.title, left + width / 2, top + 11);
        ctx.restore();
        this.hitRegions.push({ kind: "room", data: room, x: left, y: top, w: width, h: 22 });
      }
      const hit = Math.max(15, r + 4);
      this.hitRegions.push({ kind: "room", data: room, x: x-hit, y: y-2*r-10, w: 2*hit, h: 2*r+17 });
    }

    _drawSubmapMinimap(rect) {
      const ctx = this.ctx;
      const mw = 104, mh = 68;
      const mx = this.w - mw - 12;
      const my = this.h - mh - 36;
      ctx.save();
      roundedRectPath(ctx, mx, my, mw, mh, 10);
      ctx.fillStyle = "rgba(6, 14, 31, 0.88)";
      ctx.fill();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.clip();

      if (rect.img && rect.img.complete && rect.img.naturalWidth > 0) {
        ctx.globalAlpha = 0.65;
        ctx.drawImage(rect.img, mx + 3, my + 3, mw - 6, mh - 6);
        ctx.globalAlpha = 1;
      }
      for (const r of this.rooms) {
        const px = mx + 6 + (r.gx / this.gridSize) * (mw - 12);
        const py = my + 6 + (r.gy / this.gridSize) * (mh - 12);
        ctx.fillStyle = r.color;
        ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
      }
      for (const a of this.actors) {
        const px = mx + 6 + (a.gx / this.gridSize) * (mw - 12);
        const py = my + 6 + (a.gy / this.gridSize) * (mh - 12);
        ctx.fillStyle = a.key === this.highlightedKey ? "#fde047" : "#ffffff";
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }

  window.OnePieceMap25D = { WorldVoyage25D, Island25D, IndoorSubmap25D, FACTION_COLORS, resolveCharStageForArc, getTierStyle };
})();
