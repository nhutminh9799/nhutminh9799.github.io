/* ============================================================================
   ONE PIECE GRAND ATLAS — ULTIMATE TECHNIQUE VFX ENGINE (skill_vfx.js)
   Real-time 60 FPS Canvas Ultimate Skill Visual Effects + Canon Technique DB
   Supports 12 distinct anime VFX engines across all 1,634 One Piece characters!
   ============================================================================ */

(function () {
  "use strict";

  const STYLE_PALETTES = {
    conqueror: { primary: "#ef4444", secondary: "#fde047", dark: "#18040a", label: "HAKI BÁ VƯƠNG" },
    sun:       { primary: "#fde047", secondary: "#ffffff", dark: "#451a03", label: "THẦN MẶT TRỜI NIKA" },
    flame:     { primary: "#f97316", secondary: "#fef08a", dark: "#431407", label: "HỎA DIỄM" },
    ifrit:     { primary: "#38bdf8", secondary: "#fef08a", dark: "#082f49", label: "IFRIT JAMBE · LỬA XANH" },
    lightning: { primary: "#38bdf8", secondary: "#fef08a", dark: "#0c4a6e", label: "LÔI ĐÌNH" },
    ice:       { primary: "#67e8f9", secondary: "#e0f2fe", dark: "#083344", label: "BĂNG GIÁ TUYỆT ĐỐI" },
    slash:     { primary: "#34d399", secondary: "#a855f7", dark: "#052e16", label: "KIẾM KHÍ HAKI" },
    room:      { primary: "#22d3ee", secondary: "#bae6fd", dark: "#083344", label: "OPE OPE · ROOM" },
    quake:     { primary: "#e2e8f0", secondary: "#38bdf8", dark: "#0f172a", label: "CHẤN ĐỘNG KHÔNG GIAN" },
    dark:      { primary: "#a855f7", secondary: "#f43f5e", dark: "#090214", label: "HẮC ÁM HƯ VÔ" },
    water:     { primary: "#0ea5e9", secondary: "#a5f3fc", dark: "#082f49", label: "THỦY LƯU ĐẠI DƯƠNG" },
    sakura:    { primary: "#f472b6", secondary: "#fde68a", dark: "#4c0519", label: "HOA ANH ĐÀO" },
    light:     { primary: "#facc15", secondary: "#fef9c3", dark: "#422006", label: "QUANG TỐC LASER" },
  };

  // Curated canon Ultimate Techniques for flagship & beloved characters
  const SIGNATURE_SKILLS = {
    luffy: { name: "Gomu Gomu no Bajrang Gun", sub: "Thần Mặt Trời Nika · Haki Bá Vương", style: "sun" },
    zoro: { name: "Diêm Vương Tam Đao Long", sub: "Bá Vương Kiếm Khí · Enma", style: "slash" },
    sanji: { name: "Ifrit Jambe · Boeuf Burst", sub: "Cước Lửa Xanh Siêu Nhiệt", style: "ifrit" },
    nami: { name: "Zeus Breeze Tempo · Lôi Đình", sub: "Khống Chế Bão Sét & Mây Zeus", style: "lightning" },
    usopp: { name: "Lục Tinh · Sọ Nổ Impact Wolf", sub: "Xạ Thủ Thần Haki Quan Sát", style: "sakura" },
    chopper: { name: "Monster Point · Kokuutei Palm", sub: "Khổng Lồ Hóa · Y Thuật Bậc Thầy", style: "sakura" },
    robin: { name: "Demonio Fleur · Gran Jacuzzi Clutch", sub: "Ác Quỷ Trăm Hoa Thức Tỉnh", style: "sakura" },
    franky: { name: "Franky Radical Beam", sub: "Đại Pháo Laser Vegapunk · SUPER!", style: "light" },
    brook: { name: "Hoàng Tuyền Hàn Kiếm · Soul Solid", sub: "Âm Nhạc Linh Hồn & Băng Địa Ngục", style: "ice" },
    jinbe: { name: "Karate Người Cá · Quỷ Gạch Chính Quyền", sub: "Bậc Thầy Dòng Chảy Đại Dương", style: "water" },
    shanks: { name: "Kamusari (Thần Tịch)", sub: "Haki Bá Vương Tối Thượng", style: "conqueror" },
    mihawk: { name: "Hắc Kiếm Yoru · Đại Trảm", sub: "Đệ Nhất Kiếm Sĩ Thế Giới", style: "slash" },
    kaido: { name: "Hỏa Long Đại Cử · Flame Bagua", sub: "Thanh Long Bách Thú · Lôi Minh Bát Quái", style: "flame" },
    big_mom: { name: "Ikoku Sovereignty · Misery", sub: "Nữ Vương Linh Hồn · Homies Tối Thượng", style: "flame" },
    whitebeard: { name: "Gura Gura · Hải Chấn Phá Không", sub: "Năng Lực Hủy Diệt Thế Giới", style: "quake" },
    roger: { name: "Kamusari · Vua Hải Tặc", sub: "Vô Thượng Đại Bảo Kiếm Ace", style: "conqueror" },
    garp: { name: "Galaxy Impact (Thiên Hà Chấn)", sub: "Thiết Quyền Haki Bá Vương", style: "conqueror" },
    blackbeard: { name: "Black Vortex · Hắc Ám Hải Chấn", sub: "Song Trái Yami Yami & Gura Gura", style: "dark" },
    law: { name: "K-Room · Puncture Wille", sub: "Trái Ope Ope Thức Tỉnh", style: "room" },
    kid: { name: "Damned Punk · Đại Pháo Điện Từ", sub: "Trái Jiki Jiki Thức Tỉnh", style: "lightning" },
    akainu: { name: "Đại Phun Trào · Dai Funka", sub: "Dung Nham Magu Magu Tối Thượng", style: "flame" },
    kuzan: { name: "Ice Age (Kỷ Băng Hà)", sub: "Đóng Băng Cả Đại Dương", style: "ice" },
    aokiji: { name: "Ice Age (Kỷ Băng Hà)", sub: "Đóng Băng Cả Đại Dương", style: "ice" },
    kizaru: { name: "Bát Xích Quỳnh Câu Ngọc", sub: "Ánh Sáng Pika Pika Quang Tốc", style: "light" },
    fujitora: { name: "Thiên Thạch Trọng Lực · Gravito", sub: "Triệu Hồi Thiên Thạch Từ Vũ Trụ", style: "dark" },
    ryokugyu: { name: "Cấm Lâm Rừng Sâu · Mori Mori", sub: "Hệ Tự Nhiên Rừng Rậm", style: "slash" },
    ace: { name: "Viêm Đế · Dai Enkai: Entei", sub: "Hỏa Quyền Mera Mera no Mi", style: "flame" },
    sabo: { name: "Long Trảo Quyền · Hỏa Vương Quyền", sub: "Tổng Tham Mưu Quân Cách Mạng", style: "flame" },
    dragon: { name: "Phong Bão Cách Mạng", sub: "Cơn Lốc Giải Phóng Thế Giới", style: "slash" },
    crocodile: { name: "Ground Death · Bão Cát Sables", sub: "Logia Cát Suna Suna no Mi", style: "flame" },
    doflamingo: { name: "Thần Sát · 16 Thánh Đạn Tơ", sub: "Ito Ito no Mi Thức Tỉnh", style: "sakura" },
    katakuri: { name: "Buzz Cut Mochi · Đấu Vũ", sub: "Haki Quan Sát Nhìn Thấu Tương Lai", style: "conqueror" },
    enel: { name: "Lôi Thần 200 Triệu Volt · Raigo", sub: "Logia Sấm Sét Goro Goro no Mi", style: "lightning" },
    hancock: { name: "Mero Mero Mellow · Mũi Tên Hóa Đá", sub: "Nữ Đế Hải Tặc · Haki Bá Vương", style: "sakura" },
    marco: { name: "Phượng Hoàng Lửa Xanh · Bluebird", sub: "Ngọn Lửa Tái Sinh Bất Tử", style: "ifrit" },
    yamato: { name: "Lôi Minh Bát Quái · Băng Sói Makami", sub: "Hộ Vệ Thần Wano Quốc", style: "ice" },
    oden: { name: "Nhị Kiếm Phái · Oden Togen Totsuka", sub: "Chém Xuyên Lớp Vảy Rồng Kaido", style: "slash" },
    king: { name: "Hỏa Long Hoàng · Karyudon", sub: "Ngọn Lửa Tộc Lunaria", style: "flame" },
    queen: { name: "Brachio Bomber · Laser Germa", sub: "Công Nghệ Khoa Học MADS", style: "light" },
    rayleigh: { name: "Haki Bá Vương · Vua Bóng Tối", sub: "Kiếm Thuật Huyền Thoại Băng Roger", style: "conqueror" },
    rob_lucci: { name: "Lục Vương Thương · Thức Tỉnh Báo Đốm", sub: "Lục Thức Đỉnh Cao CP0", style: "dark" },
    kuma: { name: "Ursus Shock (Chấn Động Gấu)", sub: "Nén Không Khí Nikyu Nikyu no Mi", style: "quake" },
    bonney: { name: "Tương Lai Biến Dạng · Nika Punch", sub: "Trái Toshi Toshi Tự Do Tối Thượng", style: "sun" },
    imu: { name: "Bóng Tối Hư Vô · Abyss Dominion", sub: "Quyền Năng Cấm Thuật Thế Kỷ Trống", style: "dark" },
    garling: { name: "Thánh Kiếm Nguyệt Trảm · Ngũ Lão Tinh", sub: "Tư Lệnh Tối Cao Kỵ Sĩ Thánh", style: "conqueror" },
    shamrock: { name: "Kiếm Địa Ngục Cerberus · Kỵ Sĩ Thánh", sub: "Đội Trưởng Kỵ Sĩ Thánh Elbaf", style: "flame" },
    loki: { name: "Ragnir · Sấm Sét Ragnarok Elbaf", sub: "Hoàng Tử Bị Nguyền Rủa Của Elbaf", style: "lightning" },
    dorry: { name: "Hải Quốc · Hakoku Sovereignty", sub: "Hợp Kích Cự Binh Huyền Thoại Elbaf", style: "conqueror" },
    brogy: { name: "Hải Quốc · Hakoku Sovereignty", sub: "Hợp Kích Cự Binh Huyền Thoại Elbaf", style: "conqueror" },
    nekomamushi: { name: "Sulong · Trảo Lôi Vua Đêm", sub: "Biến Hình Trăng Tròn Tộc Mink", style: "lightning" },
    inuarashi: { name: "Sulong · Kiếm Lôi Vua Ngày", sub: "Biến Hình Trăng Tròn Tộc Mink", style: "lightning" },
    carrot: { name: "Sulong · Electrical Luna", sub: "Lôi Điện Trăng Tròn Tộc Mink", style: "lightning" },
    koby: { name: "Honesty Impact (Cú Đấm Chính Nghĩa)", sub: "Học Trò Anh Hùng Garp · SWORD", style: "conqueror" },
    smoker: { name: "White Blow · Thập Tự Đá Biển", sub: "Logia Khói Moku Moku no Mi", style: "quake" },
    buggy: { name: "Bara Bara Festival · Pháo Muggy", sub: "Tứ Hoàng Cross Guild Huyền Thoại", style: "sakura" },
    makino_c1_881: { name: "Nụ Cười Partys Bar · Tiếp Sức Hải Tặc", sub: "Chủ Quán Rượu Ấm Áp Nhất Làng Foosha", style: "sakura" },
    vivi: { name: "Vũ Điệu Khổng Tước · Peacock Slasher", sub: "Công Chúa Alabasta · Dấu X Tình Bạn", style: "water" },
    vegapunk: { name: "Khoa Học Tương Lai · Punk Records", sub: "Trí Tuệ Đi Trước Nhân Loại 500 Năm", style: "light" },
    joy_boy: { name: "Trống Giải Phóng · Bình Minh Thế Giới", sub: "Hải Tặc Đầu Tiên Trong Lịch Sử", style: "sun" },
    hinokizu: { name: "Xoáy Nước Hắc Thuyền · Lửa Bất Diệt", sub: "Người Giữ Road Poneglyph Cuối Cùng", style: "water" },
    gaban: { name: "Song Phủ Haki · Sơn Thôn Thực Giả", sub: "Cánh Tay Trái Vua Hải Tặc Roger", style: "slash" },
  };

  function getUltimateSkill(ch, stageObj) {
    if (!ch) return { name: "Tuyệt Kỹ Haki", sub: "Sức Mạnh Đại Hải Trình", style: "conqueror", palette: STYLE_PALETTES.conqueror };

    // Stage-aware overrides for Luffy's evolution stages!
    if (ch.key === "luffy" && stageObj) {
      const st = `${stageObj.stage || ""} ${stageObj.power || ""}`.toLowerCase();
      if (st.includes("east blue") || st.includes("foosha") || st.includes("khởi đầu")) {
        return { name: "Gomu Gomu no Gatling", sub: "Liên Hoàn Đấm Cao Su · East Blue", style: "flame", palette: STYLE_PALETTES.flame };
      }
      if (st.includes("gear 2") || st.includes("gear 3") || st.includes("enies")) {
        return { name: "Gomu Gomu no Jet Bazooka", sub: "Gear Second · Tốc Độ Hơi Nước", style: "flame", palette: STYLE_PALETTES.flame };
      }
      if (st.includes("gear 4") || st.includes("dressrosa") || st.includes("snakeman")) {
        return { name: "Gomu Gomu no King Kong Gun", sub: "Gear Fourth · Haki Vũ Trang Tối Đa", style: "conqueror", palette: STYLE_PALETTES.conqueror };
      }
    }

    // Direct curated lookup by key or base name
    let found = SIGNATURE_SKILLS[ch.key];
    if (!found) {
      const low = `${ch.key} ${ch.name} ${ch.originalName || ""}`.toLowerCase();
      for (const [k, v] of Object.entries(SIGNATURE_SKILLS)) {
        if (k.length >= 4 && low.includes(k.replace(/_/g, " "))) {
          found = v;
          break;
        }
      }
    }
    if (found) {
      return { ...found, palette: STYLE_PALETTES[found.style] || STYLE_PALETTES.conqueror };
    }

    // Smart automatic style & skill resolution for all remaining 1,570+ canon characters!
    const text = `${ch.devilFruit || ""} ${ch.haki || ""} ${ch.epithet || ""} ${ch.bio || ""} ${ch.faction || ""}`.toLowerCase();
    let style = "conqueror";
    if (ch.fx === "lightning" || /sấm|sét|lôi|electro|sulong|điện|volt|mink/.test(text)) style = "lightning";
    else if (ch.fx === "ice" || /băng|tuyết|hie|yuki|lạnh/.test(text)) style = "ice";
    else if (ch.fx === "water" || /người cá|karate|biển|nước|tiên cá|fishman|suy/.test(text)) style = "water";
    else if (ch.fx === "sakura" || /hoa|anh đào|wano|kunoichi|bánh|kẹo|tình/.test(text)) style = "sakura";
    else if (ch.fx === "shadow" || /bóng|tối|yami|ma|quỷ|độc|hư vô|trọng lực/.test(text)) style = "dark";
    else if (/kiếm|đao|samurai|sword|slash|trảm/.test(text)) style = "slash";
    else if (/laser|cyborg|khoa học|ánh sáng|pacifista|seraphim|vegapunk/.test(text)) style = "light";
    else if (ch.fx === "flame" || /lửa|hỏa|dung nham|nổ|bom|pháo|rồng/.test(text)) style = "flame";
    else if (ch.fx === "conqueror" || /bá vương|tứ hoàng|huyền thoại|vua/.test(text)) style = "conqueror";
    else if (ch.fx === "wind") style = "slash";

    const DEFAULT_NAMES = {
      conqueror: ["Uy Áp Haki Bá Vương", "Khí Phách Cường Giả Đại Hải Trình"],
      sun:       ["Bình Minh Giải Phóng", "Ánh Sáng Tự Do Nika"],
      flame:     ["Bạo Viêm Liệt Hỏa", "Xung Kích Nhiệt Lực Bùng Nổ"],
      ifrit:     ["Lam Diễm Toàn Lực", "Hỏa Lực Xanh Siêu Tốc"],
      lightning: ["Lôi Quang Xung Kích", "Tia Sét Xé Toạc Bầu Trời"],
      ice:       ["Hàn Băng Tuyệt Lĩnh", "Bão Tuyết Đóng Băng Chiến Trường"],
      slash:     ["Phi Không Kiếm Trảm", "Kiếm Khí Xuyên Phá Không Gian"],
      room:      ["Không Gian Phẫu Thuật · ROOM", "Kiểm Soát Tuyệt Đối"],
      quake:     ["Chấn Động Địa Chấn", "Sóng Xung Kích Phá Vỡ Không Gian"],
      dark:      ["Vòng Xoáy Bóng Tối", "Hấp Lực Hư Vô Nuốt Chửng"],
      water:     ["Thủy Long Nộ Lãng", "Sóng Thần Đại Hải Trình"],
      sakura:    ["Bão Cánh Hoa Anh Đào", "Vũ Điệu Tuyệt Mỹ"],
      light:     ["Quang Pháo Laser Tối Thượng", "Tia Sáng Xuyên Phá Quang Tốc"],
    };
    const [dName, dSub] = DEFAULT_NAMES[style] || DEFAULT_NAMES.conqueror;
    const fruitClean = ch.devilFruit && !/không|xem hồ sơ|—/i.test(ch.devilFruit) ? ch.devilFruit.split("(")[0].trim() : "";
    const finalName = fruitClean ? `${fruitClean} · ${dName}` : dName;
    return {
      name: finalName,
      sub: ch.epithet || dSub,
      style,
      palette: STYLE_PALETTES[style] || STYLE_PALETTES.conqueror,
    };
  }

  // Real-time 60 FPS HTML5 Canvas Ultimate Technique VFX Controller
  class SkillVFXStage {
    constructor(canvas, containerEl) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.container = containerEl;
      this.w = 340;
      this.h = 380;
      this.style = "conqueror";
      this.palette = STYLE_PALETTES.conqueror;
      this.rankGroup = "EX";
      this.active = false;
      this.time = 0;
      this.burst = 0; // 1.0 -> 0.0 dramatic ultimate blast timer
      this.particles = [];
      this.bolts = [];
      this.slashes = [];
      this.cracks = [];
      this.rafId = null;
      this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      this._seedAmbient();
    }

    setConfig({ style, palette, rankGroup }) {
      this.style = style || "conqueror";
      this.palette = palette || STYLE_PALETTES[this.style] || STYLE_PALETTES.conqueror;
      this.rankGroup = rankGroup || "S";
      this._seedAmbient();
    }

    start() {
      this.active = true;
      this.resize();
      if (!this.rafId) this._loop();
    }

    stop() {
      this.active = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    resize() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = rect.width;
      this.h = rect.height;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _seedAmbient() {
      this.particles = [];
      for (let i = 0; i < 48; i++) {
        this.particles.push(this._makeParticle(false));
      }
    }

    _makeParticle(isBurst) {
      const cx = this.w * 0.5;
      const cy = this.h * 0.52;
      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? 2.8 + Math.random() * 6.5 : 0.4 + Math.random() * 1.4;
      return {
        x: isBurst ? cx + (Math.random() - 0.5) * 32 : Math.random() * this.w,
        y: isBurst ? cy + (Math.random() - 0.5) * 40 : Math.random() * this.h,
        vx: isBurst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 0.8,
        vy: isBurst ? Math.sin(angle) * speed : -(0.5 + Math.random() * 1.6),
        size: isBurst ? 2.5 + Math.random() * 5.2 : 1.6 + Math.random() * 3.2,
        life: 1.0,
        decay: isBurst ? 0.015 + Math.random() * 0.02 : 0.005 + Math.random() * 0.009,
        phase: Math.random() * Math.PI * 2,
        isBurst,
      };
    }

    triggerBurst() {
      if (this.reducedMotion) return;
      this.resize();
      this.burst = 1.0;

      // Spawn burst particles
      for (let i = 0; i < 60; i++) {
        this.particles.push(this._makeParticle(true));
      }
      if (this.particles.length > 140) {
        this.particles = this.particles.slice(-140);
      }

      // Generate jagged lightning bolts for conqueror / lightning / sun / ifrit
      this.bolts = [];
      const cx = this.w * 0.5;
      const cy = this.h * 0.5;
      for (let b = 0; b < 9; b++) {
        const ang = (b / 9) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const pts = [{ x: cx, y: cy }];
        let px = cx, py = cy;
        const steps = 7;
        const maxR = Math.max(this.w, this.h) * 0.58;
        for (let s = 1; s <= steps; s++) {
          const r = (s / steps) * maxR;
          const jitter = (Math.random() - 0.5) * 36;
          px = cx + Math.cos(ang) * r - Math.sin(ang) * jitter;
          py = cy + Math.sin(ang) * r + Math.cos(ang) * jitter;
          pts.push({ x: px, y: py });
        }
        this.bolts.push({ pts, width: 2.2 + Math.random() * 3.2 });
      }

      // Generate sweeping flying sword slashes
      this.slashes = [
        { ang: -0.55, offset: -26, delay: 0.0, col: this.palette.primary },
        { ang: 0.42, offset: 8, delay: 0.14, col: this.palette.secondary },
        { ang: -0.22, offset: 30, delay: 0.28, col: "#ffffff" },
      ];

      // Generate quake spatial shatter cracks
      this.cracks = [];
      for (let c = 0; c < 12; c++) {
        const ang = (c / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        const pts = [{ x: cx, y: cy }];
        for (let s = 1; s <= 5; s++) {
          const r = s * 34 + Math.random() * 14;
          const a = ang + (Math.random() - 0.5) * 0.2;
          pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
        }
        this.cracks.push(pts);
      }

      // Trigger subtle CSS impact shake on stage container
      if (this.container) {
        this.container.classList.remove("is-casting-skill");
        void this.container.offsetWidth;
        this.container.classList.add("is-casting-skill");
      }
    }

    _loop() {
      if (!this.active) {
        this.rafId = null;
        return;
      }
      this.time += 0.03;
      if (this.burst > 0) {
        this.burst = Math.max(0, this.burst - 0.016);
      }
      this._render();
      this.rafId = requestAnimationFrame(() => this._loop());
    }

    _render() {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const pal = this.palette;
      const b = this.burst;

      ctx.clearRect(0, 0, w, h);

      // 1. Dynamic Elemental Core Glow
      ctx.save();
      const coreR = Math.min(w, h) * (0.36 + 0.18 * b + Math.sin(this.time * 2.2) * 0.03);
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, coreR);
      grad.addColorStop(0, pal.secondary + (b > 0.2 ? "88" : "35"));
      grad.addColorStop(0.45, pal.primary + (b > 0.2 ? "66" : "24"));
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Style-Specific Continuous + Burst Technique Rendering
      ctx.save();
      if (this.style === "room") {
        // Translucent cyan expanding OPE OPE ROOM sphere with rotating meridian rings!
        const roomR = Math.min(w, h) * (0.38 + (1 - b) * 0.08 * (b > 0 ? 1 : 0)) + Math.sin(this.time * 2) * 4;
        const rg = ctx.createRadialGradient(cx, cy, roomR * 0.2, cx, cy, roomR);
        rg.addColorStop(0, "rgba(34, 211, 238, 0.04)");
        rg.addColorStop(0.75, "rgba(34, 211, 238, 0.16)");
        rg.addColorStop(1, "rgba(186, 230, 253, 0.58)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, cy, roomR, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#67e8f9";
        ctx.lineWidth = 2 + b * 2.5;
        ctx.stroke();
        // Rotating orbital meridians
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.ellipse(cx, cy, roomR * Math.abs(Math.cos(this.time * 0.7 + i)), roomR, i * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(103, 232, 249, 0.32)";
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      } else if (this.style === "conqueror" || this.style === "lightning" || this.style === "sun") {
        // Expanding Haki / Nika pressure shockwave rings
        const ringCount = b > 0 ? 3 : 1;
        for (let r = 0; r < ringCount; r++) {
          const prog = b > 0 ? ((1 - b) * 1.6 + r * 0.28) % 1 : ((this.time * 0.35 + r * 0.5) % 1);
          const rad = 24 + prog * Math.max(w, h) * 0.56;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = this.style === "sun" ? `rgba(253, 224, 71, ${(1 - prog) * (0.45 + b * 0.5)})` : `rgba(239, 68, 68, ${(1 - prog) * (0.38 + b * 0.55)})`;
          ctx.lineWidth = 2.5 + b * 4 * (1 - prog);
          ctx.stroke();
        }

        // Branching Conqueror / Electric Lightning Bolts!
        const showBolts = b > 0.08 || (this.rankGroup === "EX" || this.rankGroup === "SSS" || this.style === "lightning");
        if (showBolts && this.bolts.length) {
          const boltAlpha = b > 0.08 ? Math.min(1, b * 1.45) : 0.34;
          const activeBolts = b > 0.08 ? this.bolts : this.bolts.slice(0, 3);
          for (const bolt of activeBolts) {
            // Outer glow
            ctx.beginPath();
            bolt.pts.forEach((pt, idx) => {
              const jx = pt.x + Math.sin(this.time * 22 + idx * 3) * (b > 0 ? 5 : 2.5);
              const jy = pt.y + Math.cos(this.time * 20 + idx * 2) * (b > 0 ? 5 : 2.5);
              if (idx === 0) ctx.moveTo(jx, jy); else ctx.lineTo(jx, jy);
            });
            ctx.strokeStyle = this.style === "conqueror" ? `rgba(220, 38, 38, ${boltAlpha})` : `rgba(56, 189, 248, ${boltAlpha})`;
            ctx.shadowColor = pal.primary;
            ctx.shadowBlur = 14;
            ctx.lineWidth = bolt.width * (1.2 + b);
            ctx.stroke();
            // Inner dark Conqueror core or white plasma core
            ctx.shadowBlur = 0;
            ctx.strokeStyle = this.style === "conqueror" ? `rgba(15, 2, 8, ${boltAlpha})` : `rgba(255, 255, 255, ${boltAlpha})`;
            ctx.lineWidth = Math.max(1.2, bolt.width * 0.42);
            ctx.stroke();
          }
        }
      } else if (this.style === "slash") {
        // Glowing Crescent Flying Sword Slashes!
        const count = b > 0 ? this.slashes.length : 1;
        for (let i = 0; i < count; i++) {
          const sl = this.slashes[i] || { ang: -0.45, offset: 0, delay: 0, col: pal.primary };
          const prog = b > 0 ? Math.max(0, Math.min(1, (1 - b - sl.delay) * 2.2)) : ((this.time * 0.45) % 1);
          if (prog <= 0 || prog >= 1) continue;
          const alpha = Math.sin(prog * Math.PI) * (b > 0 ? 0.95 : 0.4);
          ctx.save();
          ctx.translate(cx, cy + sl.offset);
          ctx.rotate(sl.ang);
          const span = w * 0.95;
          const xPos = -span * 0.5 + prog * span;
          ctx.beginPath();
          ctx.arc(xPos, 0, 75 + b * 45, -0.75, 0.75);
          ctx.strokeStyle = sl.col;
          ctx.globalAlpha = alpha;
          ctx.shadowColor = pal.primary;
          ctx.shadowBlur = 18;
          ctx.lineWidth = 4 + b * 6;
          ctx.stroke();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }
      } else if (this.style === "quake") {
        // Whitebeard / Blackbeard Spatial Glass Shatter Cracks!
        const crackAlpha = b > 0.05 ? Math.min(1, b * 1.5) : 0.25;
        ctx.strokeStyle = `rgba(226, 232, 240, ${crackAlpha})`;
        ctx.shadowColor = "#38bdf8";
        ctx.shadowBlur = 12;
        ctx.lineWidth = 1.6 + b * 2.2;
        for (const pts of this.cracks) {
          ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();
        }
        // Shockwave orb
        const orbR = 32 + (1 - b) * 120;
        ctx.beginPath();
        ctx.arc(cx, cy, b > 0 ? orbR : 56 + Math.sin(this.time * 4) * 5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(186, 230, 253, ${0.28 + b * 0.65})`;
        ctx.lineWidth = 3 + b * 4;
        ctx.stroke();
      } else if (this.style === "dark" || this.style === "water" || this.style === "flame" || this.style === "ifrit") {
        // Swirling Vortex Ribbons (Black Hole / Water Dragon / Fire Tornado / Ifrit Plasma!)
        const ribbons = 5;
        for (let r = 0; r < ribbons; r++) {
          ctx.beginPath();
          const baseA = this.time * (this.style === "dark" ? -2.4 : 2.6) + (r / ribbons) * Math.PI * 2;
          for (let t = 0; t <= 24; t++) {
            const frac = t / 24;
            const rad = 18 + frac * (Math.min(w, h) * (0.42 + b * 0.14));
            const a = baseA + frac * 3.2;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad * 0.72;
            if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = r % 2 === 0 ? pal.primary : pal.secondary;
          ctx.globalAlpha = 0.25 + b * 0.6;
          ctx.shadowColor = pal.primary;
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2.4 + b * 4.5;
          ctx.stroke();
        }
      } else if (this.style === "ice") {
        // Rotating Crystalline Hexagonal Frost Rings!
        for (let layer = 0; layer < 2; layer++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(this.time * (layer === 0 ? 0.6 : -0.9));
          const rad = (layer === 0 ? 78 : 112) + b * 36;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const px = Math.cos(a) * rad;
            const py = Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = layer === 0 ? "#e0f2fe" : "#38bdf8";
          ctx.globalAlpha = 0.32 + b * 0.6;
          ctx.shadowColor = "#67e8f9";
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2 + b * 2.5;
          ctx.stroke();
          ctx.restore();
        }
      } else if (this.style === "light") {
        // Kizaru / Franky Photonic Laser Rays!
        const rays = 8;
        for (let i = 0; i < rays; i++) {
          const a = (i / rays) * Math.PI * 2 + this.time * 0.5;
          const len = Math.max(w, h) * (0.45 + b * 0.35);
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
          ctx.strokeStyle = i % 2 === 0 ? "#fde047" : "#ffffff";
          ctx.globalAlpha = 0.18 + b * 0.68;
          ctx.shadowColor = "#facc15";
          ctx.shadowBlur = 16;
          ctx.lineWidth = 2 + b * 6;
          ctx.stroke();
        }
      }
      ctx.restore();

      // 3. Animated Elemental Particles (Embers, Sakura Petals, Frost Shards, Haki Sparks)
      ctx.save();
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0 || p.y < -20 || p.x < -20 || p.x > w + 20) {
          if (p.isBurst) {
            this.particles.splice(i, 1);
            continue;
          } else {
            this.particles[i] = this._makeParticle(false);
            this.particles[i].y = h + 8;
            continue;
          }
        }
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * (p.isBurst ? 0.95 : 0.62)));
        ctx.fillStyle = p.phase > 3.1 ? pal.secondary : pal.primary;
        if (this.style === "sakura") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(this.time * 2 + p.phase);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (this.style === "ice") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(this.time + p.phase);
          ctx.fillRect(-p.size, -p.size, p.size * 1.8, p.size * 1.8);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 4. Dramatic Peak Impact Flash (first 0.18s of Ultimate Skill burst)
      if (b > 0.82) {
        const flashAlpha = ((b - 0.82) / 0.18) * 0.48;
        ctx.fillStyle = pal.secondary;
        ctx.globalAlpha = flashAlpha;
        ctx.fillRect(0, 0, w, h);
        ctx.globalAlpha = 1;
      }
    }
  }

  window.OnePieceSkillVFX = {
    STYLE_PALETTES,
    getUltimateSkill,
    SkillVFXStage,
  };
})();
