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

  // Curated canon Ultimate Techniques for 240+ named One Piece characters (exact key or baseKey match!)
  const SIGNATURE_SKILLS = {
    // --- STRAW HAT PIRATES ---
    luffy: { name: "Gomu Gomu no Bajrang Gun", sub: "Thần Mặt Trời Nika · Haki Bá Vương", style: "sun" },
    zoro: { name: "Diêm Vương Tam Đao Long · Bá Vương", sub: "Haki Bá Vương Kiếm Khí · Enma", style: "slash" },
    sanji: { name: "Ifrit Jambe · Boeuf Burst", sub: "Cước Lửa Xanh Siêu Nhiệt · Gen Germa", style: "ifrit" },
    nami: { name: "Zeus Breeze Tempo · Lôi Đình", sub: "Khống Chế Bão Sét & Homie Zeus", style: "lightning" },
    usopp: { name: "Lục Tinh · Sọ Nổ Impact Wolf", sub: "Xạ Thủ Thần · Haki Quan Sát", style: "sakura" },
    chopper: { name: "Monster Point · Kokuutei Palm", sub: "Khổng Lồ Hóa · Y Thuật Bậc Thầy", style: "sakura" },
    robin: { name: "Demonio Fleur · Gran Jacuzzi Clutch", sub: "Ác Quỷ Trăm Hoa Thức Tỉnh", style: "sakura" },
    franky: { name: "Franky Radical Beam", sub: "Đại Pháo Laser Vegapunk · SUPER!", style: "light" },
    brook: { name: "Hoàng Tuyền Hàn Kiếm · Soul Solid", sub: "Âm Nhạc Linh Hồn & Băng Địa Ngục", style: "ice" },
    jinbe: { name: "Karate Người Cá · Quỷ Gạch Chính Quyền", sub: "Bậc Thầy Dòng Chảy Đại Dương", style: "water" },

    // --- GODS, PIRATE KING, ROCKS & LEGENDS ---
    imu: { name: "Bóng Tối Hư Vô · Abyss Dominion", sub: "Quyền Năng Cấm Thuật Thế Kỷ Trống", style: "dark" },
    nerona_imu: { name: "Bóng Tối Hư Vô · Abyss Dominion", sub: "Vua Thế Giới · Ngai Vàng Trống", style: "dark" },
    joy_boy: { name: "Trống Giải Phóng · Bình Minh Thế Giới", sub: "Hải Tặc Đầu Tiên Trong Lịch Sử", style: "sun" },
    roger: { name: "Kamusari (Thần Tịch) · Vua Hải Tặc", sub: "Vô Thượng Đại Bảo Kiếm Ace", style: "conqueror" },
    rocks_d_xebec: { name: "Hủy Diệt God Valley · Uy Áp Hắc Bá", sub: "Thuyền Trưởng Huyền Thoại Băng Rocks", style: "dark" },
    whitebeard: { name: "Gura Gura · Hải Chấn Phá Không", sub: "Năng Lực Hủy Diệt Thế Giới", style: "quake" },
    shanks: { name: "Kamusari (Thần Tịch)", sub: "Haki Bá Vương Tối Thượng · Kiếm Gryphon", style: "conqueror" },
    kaido: { name: "Hỏa Long Đại Cử · Flame Bagua", sub: "Thanh Long Bách Thú · Lôi Minh Bát Quái", style: "flame" },
    big_mom: { name: "Ikoku Sovereignty · Misery", sub: "Nữ Vương Linh Hồn · Homies Tối Thượng", style: "flame" },
    blackbeard: { name: "Black Vortex · Hắc Ám Hải Chấn", sub: "Song Trái Yami Yami & Gura Gura", style: "dark" },
    mihawk: { name: "Hắc Kiếm Yoru · Đại Trảm Vô Song", sub: "Đệ Nhất Kiếm Sĩ Thế Giới", style: "slash" },
    dragon: { name: "Phong Bão Cách Mạng", sub: "Cơn Lốc Giải Phóng Thế Giới", style: "slash" },
    garp: { name: "Galaxy Impact (Thiên Hà Chấn)", sub: "Thiết Quyền Haki Bá Vương", style: "conqueror" },
    sengoku: { name: "Đại Phật Hoàng Kim · Sóng Xung Kích", sub: "Hito Hito no Mi, Model: Daibutsu", style: "sun" },
    kong: { name: "Thiết Quyền Tổng Tư Lệnh", sub: "Cựu Thủy Sư Đô Đốc · Tổng Tư Lệnh Thế Giới", style: "conqueror" },
    shiki: { name: "Sư Tử Uy · Địa Quyển Fuwa Fuwa", sub: "Sư Tử Vàng · Kình Địch Gol D. Roger", style: "slash" },
    shimotsuki_ryuma: { name: "Trảm Long Nhất Kiếm · Thu Thủy", sub: "Kiếm Thần Wano Quốc · Hắc Kiếm", style: "slash" },
    oden: { name: "Nhị Kiếm Phái · Oden Togen Totsuka", sub: "Chém Xuyên Lớp Vảy Rồng Kaido", style: "slash" },
    kouzuki_oden: { name: "Nhị Kiếm Phái · Oden Togen Totsuka", sub: "Huyền Thoại Wano · Enma & Ame no Habakiri", style: "slash" },
    rayleigh: { name: "Haki Bá Vương · Vua Bóng Tối", sub: "Kiếm Thuật Huyền Thoại Băng Roger", style: "conqueror" },
    gaban: { name: "Song Phủ Haki · Sơn Thôn Thực Giả", sub: "Cánh Tay Trái Vua Hải Tặc Roger", style: "slash" },
    hinokizu: { name: "Xoáy Nước Hắc Thuyền · Lửa Bất Diệt", sub: "Người Giữ Road Poneglyph Cuối Cùng", style: "water" },
    ochoku: { name: "Bá Chủ Đảo Hải Tặc · Cựu Băng Rocks", sub: "Huyền Thoại Vụ Biến Cảng Rocky", style: "dark" },
    emet: { name: "Thiết Quyền Cổ Đại · Nút Thắt Haki Joy Boy", sub: "Người Máy Khổng Lồ 900 Năm Trước", style: "conqueror" },
    harald: { name: "Chiến Phủ Vua Khổng Lồ Elbaf", sub: "Quốc Vương Huyền Thoại Vương Quốc Elbaf", style: "conqueror" },
    mont_blanc_noland: { name: "Nhất Kích Trảm Đại Xà Kashigami", sub: "Nhà Thám Hiểm Huyền Thoại Biển Bắc", style: "slash" },
    calgara: { name: "Thương Lửa Chiến Thần Shandora", sub: "Quỷ Chiến Thần Bộ Tộc Shandia", style: "flame" },

    // --- FIVE ELDERS (GOROSEI) & HOLY KNIGHTS ---
    figarland_garling: { name: "Thánh Kiếm Nguyệt Trảm · Ngũ Lão Tinh", sub: "Tư Lệnh Tối Cao Kỵ Sĩ Thánh", style: "conqueror" },
    garling: { name: "Thánh Kiếm Nguyệt Trảm · Ngũ Lão Tinh", sub: "Tư Lệnh Tối Cao Kỵ Sĩ Thánh", style: "conqueror" },
    topman_warcury: { name: "Hống Bá Vương · Hỏa Trư Fengxi", sub: "Ngũ Lão Tinh · Phòng Thủ Bất Khả Xâm Phạm", style: "conqueror" },
    ethanbaron_v_nusjuro: { name: "Băng Kiếm Đệ Nhất Quỷ Triệt · Bakotsu", sub: "Ngũ Lão Tinh · Shodai Kitetsu", style: "ice" },
    marcus_mars: { name: "Hỏa Khẩu Yêu Điểu · Itsumade", sub: "Ngũ Lão Tinh · Thống Trị Bầu Trời", style: "flame" },
    shepherd_ju_peter: { name: "Hố Đen Cát Nuốt Chửng · Sandworm", sub: "Ngũ Lão Tinh · Đại Trùng Đất", style: "dark" },
    saturn: { name: "Độc Trảo Nhện Quỷ · Gyuki", sub: "Ngũ Lão Tinh · Bom Độc Hủy Diệt", style: "dark" },
    shamrock: { name: "Kiếm Địa Ngục Cerberus · Kỵ Sĩ Thánh", sub: "Đội Trưởng Kỵ Sĩ Thánh Elbaf", style: "flame" },
    killingham: { name: "Ảo Mộng Kỳ Lân · Kirin Thức Tỉnh", sub: "Kỵ Sĩ Thánh · Biến Giấc Mơ Thành Thật", style: "lightning" },
    gunko: { name: "Mũi Tên Định Mệnh · Aro Aro no Mi", sub: "Kỵ Sĩ Thánh Elbaf", style: "conqueror" },
    shepherd_sommers: { name: "Rừng Gai Vô Hình · Iba Iba no Mi", sub: "Kỵ Sĩ Thánh Elbaf", style: "sakura" },

    // --- ADMIRALS, VICE ADMIRALS, SWORD, CP0 & SERAPHIM ---
    akainu: { name: "Đại Phun Trào · Dai Funka", sub: "Dung Nham Magu Magu Tối Thượng", style: "flame" },
    kuzan: { name: "Ice Age (Kỷ Băng Hà)", sub: "Đóng Băng Cả Đại Dương · Hie Hie no Mi", style: "ice" },
    aokiji: { name: "Ice Age (Kỷ Băng Hà)", sub: "Đóng Băng Cả Đại Dương", style: "ice" },
    kizaru: { name: "Bát Xích Quỳnh Câu Ngọc", sub: "Ánh Sáng Pika Pika Quang Tốc", style: "light" },
    fujitora: { name: "Thiên Thạch Trọng Lực · Gravito", sub: "Triệu Hồi Thiên Thạch Từ Vũ Trụ", style: "dark" },
    ryokugyu: { name: "Cấm Lâm Rừng Sâu · Mori Mori", sub: "Hệ Tự Nhiên Rừng Rậm", style: "slash" },
    aramaki: { name: "Cấm Lâm Rừng Sâu · Mori Mori", sub: "Đô Đốc Lục Ngưu · Logia Rừng Rậm", style: "slash" },
    tsuru: { name: "Rửa Sạch Tội Ác · Woshu Woshu no Mi", sub: "Đại Tham Mưu Huyền Thoại Hải Quân", style: "water" },
    gion: { name: "Kim Bì La Trảm · Bảo Kiếm Konpira", sub: "Ứng Viên Đô Đốc · Momousagi", style: "sakura" },
    tokikake: { name: "Nắm Đấm Đôn Hậu · Haki Phó Đô Đốc", sub: "Ứng Viên Đô Đốc · Chaton", style: "conqueror" },
    bogard: { name: "Cư Hợp Kiếm Pháp · Trảm Thần Tốc", sub: "Cánh Tay Phải Anh Hùng Hải Quân Garp", style: "slash" },
    tensei: { name: "Kurouma · Thiết Luật Điều Tra", sub: "Giám Đốc Cục Điều Tra Hình Sự Hải Quân", style: "conqueror" },
    koby: { name: "Honesty Impact (Cú Đấm Chính Nghĩa)", sub: "Học Trò Anh Hùng Garp · SWORD", style: "conqueror" },
    helmeppo: { name: "Song Đao Kukri · Liên Hoàn Trảm", sub: "Thiếu Tá SWORD · Đồng Đội Koby", style: "slash" },
    prince_grus: { name: "Binh Đoàn Golem Đất Sét · Gunyo Gunyo", sub: "Chuẩn Đô Đốc SWORD", style: "quake" },
    kujaku: { name: "Roi Thống Trị · Muchi Muchi no Mi", sub: "Chuẩn Đô Đốc SWORD · Cháu Gái Tsuru", style: "sakura" },
    hibari: { name: "Đạn Hoa Tỉa Chuẩn Xác · GP Flower", sub: "Xạ Thủ Tinh Nhuệ SWORD", style: "sakura" },
    smoker: { name: "White Blow · Thập Tự Đá Biển", sub: "Logia Khói Moku Moku no Mi", style: "quake" },
    tashigi: { name: "Thời Vũ · Kiếm Đạo Trảm Tốc", sub: "Đại Tá G-5 · Kiếm Sĩ Chính Nghĩa", style: "slash" },
    hina: { name: "Lồng Sắt Đen · Awase Baori", sub: "Ori Ori no Mi · Chuẩn Đô Đốc", style: "dark" },
    t_bone: { name: "Trực Giác Kiếm Đạo · Nhất Đường Trảm", sub: "Chuẩn Đô Đốc Chính Nghĩa", style: "slash" },
    sentomaru: { name: "Túc Không Độc Đả · Ashigara Dokkoi", sub: "Haki Lưu Anh · Phòng Thủ Số 1 Thế Giới", style: "quake" },
    vergo: { name: "Toàn Thân Haki Vũ Trang · Quỷ Trúc", sub: "Haki Vũ Trang Thuần Túy & Lục Thức", style: "dark" },
    momonga: { name: "Cư Hợp Kiếm Đạo · Sát Hải Vương", sub: "Phó Đô Đốc Tổng Bộ Hải Quân", style: "slash" },
    onigumo: { name: "Bát Kiếm Hắc Chu · Kiếm Trận Hải Quân", sub: "Phó Đô Đốc Hải Quân · Zoan Nhện", style: "slash" },
    doll: { name: "Cương Quyền Phá Khổng Lồ · Rock & Roll", sub: "Phó Đô Đốc Căn Cứ G-14", style: "conqueror" },
    doberman: { name: "Hải Quân Đại Trảm · Thiết Luật Buster Call", sub: "Phó Đô Đốc Tổng Bộ Hải Quân", style: "slash" },
    bluegrass: { name: "Nori Nori · Khống Chế Pacifista", sub: "Phó Đô Đốc Hải Quân", style: "light" },
    red_king: { name: "Bạo Kích Hơi Nước · Steam Knuckle", sub: "Phó Đô Đốc Hải Quân", style: "flame" },
    hound: { name: "Hound Fang · Liệp Khuyển Tốc Kích", sub: "Phó Đô Đốc Hải Quân", style: "dark" },
    pomsky: { name: "Vỏ Sò Chấn Kích · Rako Rako", sub: "Phó Đô Đốc Hải Quân", style: "water" },
    tosa: { name: "Tosa Biting Palm · Chưởng Lực Cắn Xé", sub: "Phó Đô Đốc Hải Quân", style: "conqueror" },
    guillotine: { name: "Phi Đao Đoạn Đầu · Guillotine Boomerang", sub: "Phó Đô Đốc Hải Quân", style: "slash" },
    urban: { name: "Đại Pháo Xung Kích · Tsutsu Tsutsu", sub: "Phó Đô Đốc Hải Quân", style: "flame" },
    strawberry: { name: "Song Kiếm Hải Quân · Trảm Phong", sub: "Phó Đô Đốc Tổng Bộ Hải Quân", style: "slash" },
    yamakaji: { name: "Hải Quân Kiếm Pháp · Haki Vũ Trang", sub: "Phó Đô Đốc Tổng Bộ Hải Quân", style: "slash" },
    bastille: { name: "Đại Đao Chém Cá Mập · Samekiri", sub: "Phó Đô Đốc Hải Quân", style: "slash" },
    john_giant: { name: "Đại Kiếm Khổng Lồ · Công Lý Tuyệt Đối", sub: "Phó Đô Đốc Khổng Lồ Hải Quân", style: "quake" },
    dalmatian: { name: "Chỉ Thương Chó Đốm · Shigan Haki", sub: "Phó Đô Đốc Hải Quân · Lục Thức", style: "conqueror" },
    stainless: { name: "Vô Song Kiếm Đạo · Phó Đô Đốc", sub: "Phó Đô Đốc Tổng Bộ Hải Quân", style: "slash" },
    lacroix: { name: "Cự Kiếm Khổng Lồ · Hải Quân", sub: "Phó Đô Đốc Khổng Lồ", style: "slash" },
    maynard: { name: "Đột Kích Haki · Truy Kích Đấu Trường", sub: "Phó Đô Đốc Hải Quân", style: "conqueror" },
    rob_lucci: { name: "Lục Vương Thương · Thức Tỉnh Báo Đốm", sub: "Lục Thức Đỉnh Cao CP0", style: "dark" },
    kaku: { name: "Lam Cước Chu Đoạn · Hươu Cao Cổ Thức Tỉnh", sub: "Tứ Kiếm Phái Lục Thức CP0", style: "slash" },
    stussy: { name: "Phi Chỉ Thương · Hút Máu Ma Cà Rồng", sub: "Lục Thức & Bản Sao MADS", style: "dark" },
    guernica: { name: "Chỉ Thương Tuyệt Mệnh · Ám Sát CP0", sub: "Đặc Vụ Cấp Cao Nhất CP0", style: "dark" },
    maha: { name: "Lục Thức Ám Kích · Đặc Vụ CP0", sub: "Chiến Binh Mặt Nạ CP0", style: "dark" },
    jabra: { name: "Thập Chỉ Thương Sói · Thiết Khối Di Động", sub: "Zoan Sói · Lục Thức CP0/CP9", style: "dark" },
    blueno: { name: "Air Door · Cửa Không Gian Xoay Vòng", sub: "Doa Doa no Mi · Lục Thức CP0/CP9", style: "room" },
    kumadori: { name: "Sinh Mệnh Quy Hồi · Sư Tử Chỉ Thương", sub: "Lục Thức CP0/CP9", style: "flame" },
    fukurou: { name: "Thú Vương Quyền · Chapapa Lục Thức", sub: "Sát Thủ Không Tiếng Động CP0/CP9", style: "slash" },
    kalifa: { name: "Golden Hour · Bong Bóng Rửa Trôi", sub: "Awa Awa no Mi · Lục Thức CP0/CP9", style: "water" },
    s_hawk: { name: "Hắc Kiếm Lửa Lunaria · Supa Supa Trảm", sub: "Seraphim Bản Sao Mihawk", style: "flame" },
    s_snake: { name: "Mero Mero Mellow · Tia Hóa Đá Lunaria", sub: "Seraphim Bản Sao Boa Hancock", style: "sakura" },
    s_shark: { name: "Karate Người Cá · Bơi Xuyên Đất Đá", sub: "Seraphim Bản Sao Jinbe · Sui Sui", style: "water" },
    s_bear: { name: "Ursus Shock · Quang Pháo Laser Pacifista", sub: "Seraphim Bản Sao Kuma", style: "quake" },
    s_flamingo: { name: "16 Thánh Đạn Tơ · Hỏa Diệm Lunaria", sub: "Seraphim Bản Sao Doflamingo", style: "sakura" },
    magellan: { name: "Độc Long Đỏ · Venom Demon", sub: "Doku Doku no Mi · Địa Ngục Impel Down", style: "dark" },
    hannyabal: { name: "Huyết Xà Đao Lửa · Hannya Carnival", sub: "Tân Cai Ngục Trưởng Impel Down", style: "flame" },
    sadi: { name: "Roi Da Điều Khiển Quái Thú Thức Tỉnh", sub: "Trưởng Cai Ngục Impel Down", style: "sakura" },
    donquixote_rosinante: { name: "Silent · Không Gian Tĩnh Lặng Tuyệt Đối", sub: "Nagi Nagi no Mi · Thiếu Tá Hải Quân Mật", style: "dark" },

    // --- RED HAIR PIRATES ---
    benn_beckman: { name: "Haki Đạn Xuyên Giáp · Thuyền Phó Tóc Đỏ", sub: "Súng Trường Phủ Haki Vũ Trang Đỉnh Cao", style: "conqueror" },
    lucky_roux: { name: "Self-Bowling · Cuộn Tròn Tốc Độ Ánh Sáng", sub: "Cán Bộ Chủ Lực Băng Tóc Đỏ", style: "conqueror" },
    yasopp: { name: "Nhất Tiễn Xuyên Tàu · Xạ Thủ Bất Bại", sub: "Haki Quan Sát Nhìn Thấu Tương Lai", style: "light" },
    hongo: { name: "Trượng Haki Giải Cấu Vũ Khí", sub: "Bác Sĩ & Cán Bộ Cấp Cao Băng Tóc Đỏ", style: "conqueror" },
    limejuice: { name: "Lôi Trượng Không Chiến · Băng Tóc Đỏ", sub: "Cán Bộ Chủ Lực Băng Tóc Đỏ", style: "lightning" },
    bonk_punch: { name: "Siêu Trọng Quyền Tụ Lực Tối Đa", sub: "Cán Bộ Chủ Lực Băng Tóc Đỏ", style: "quake" },
    building_snake: { name: "Song Kiếm Xoắn Ốc · Hoa Tiêu Tóc Đỏ", sub: "Cán Bộ Chủ Lực Băng Tóc Đỏ", style: "slash" },
    monster: { name: "Lôi Quyền Cộng Hưởng · Đồng Đội Bonk Punch", sub: "Cán Bộ Chủ Lực Băng Tóc Đỏ", style: "conqueror" },
    rockstar: { name: "Kiếm Xoáy Phá Công · Băng Tóc Đỏ", sub: "Chiến Binh 94 Triệu Belly", style: "slash" },

    // --- BLACKBEARD PIRATES ---
    shiryu: { name: "Tàng Hình Đoạt Mệnh · Huyết Kiếm Raiu", sub: "Suke Suke no Mi · Đội Trưởng Đội 2 Râu Đen", style: "dark" },
    jesus_burgess: { name: "Riki Riki · Ném Núi & Sóng Khuỷu Tay", sub: "Siêu Sức Mạnh · Đội Trưởng Đội 1 Râu Đen", style: "quake" },
    van_augur: { name: "Wapu Wapu · Bắn Tỉa Dịch Chuyển Xuyên Không", sub: "Xạ Thủ Đội Trưởng Đội 3 Râu Đen", style: "light" },
    avalo_pizarro: { name: "Shima Shima · Bàn Tay Đảo Quỷ Hachinosu", sub: "Vua Tham Nhũng · Đội Trưởng Đội 4 Râu Đen", style: "quake" },
    laffitte: { name: "Vũ Điệu Thôi Miên · Cánh Thiên Thần Đen", sub: "Hoa Tiêu Đội Trưởng Đội 5 Râu Đen", style: "dark" },
    catarina_devon: { name: "Cửu Vĩ Huyễn Trảm · Thợ Săn Trăng Khuyết", sub: "Inu Inu no Mi · Đội Trưởng Đội 6 Râu Đen", style: "dark" },
    sanjuan_wolf: { name: "Deka Deka · Thiết Hạm Khổng Lồ Đạp Biển", sub: "Đội Trưởng Đội 7 Râu Đen", style: "water" },
    vasco_shot: { name: "Gabu Gabu · Liệt Hỏa Tửu Cuồng", sub: "Đội Trưởng Đội 8 Râu Đen", style: "flame" },
    doc_q: { name: "Shiku Shiku · Táo Nổ & Bệnh Dịch Tử Thần", sub: "Thần Chết · Đội Trưởng Đội 9 Râu Đen", style: "dark" },

    // --- WHITEBEARD PIRATES ---
    marco: { name: "Phượng Hoàng Lửa Xanh · Bluebird", sub: "Ngọn Lửa Tái Sinh Bất Tử · Đội Trưởng 1", style: "ifrit" },
    polo_marco: { name: "Phượng Hoàng Lửa Xanh · Bluebird", sub: "Tori Tori no Mi, Model: Phoenix", style: "ifrit" },
    ace: { name: "Viêm Đế · Dai Enkai: Entei", sub: "Hỏa Quyền Mera Mera no Mi · Đội Trưởng 2", style: "flame" },
    jozu: { name: "Kim Cương Đột Kích · Brilliant Punk", sub: "Kira Kira no Mi · Đội Trưởng Đội 3", style: "ice" },
    thatch: { name: "Song Kiếm Râu Trắng · Đội Trưởng 4", sub: "Cựu Đội Trưởng Đội 4 Băng Râu Trắng", style: "slash" },
    vista: { name: "Hoa Kiếm Điệp Trảm · Rose Rondo", sub: "Kiếm Sĩ Đấu Ngang Mihawk · Đội Trưởng 5", style: "sakura" },
    blamenco: { name: "Túi Không Gian · Cự Chùy Poke Poke", sub: "Đội Trưởng Đội 6 Băng Râu Trắng", style: "quake" },
    rakuyo: { name: "Chùy Xích Ma Thú · Đập Tan Hải Quân", sub: "Đội Trưởng Đội 7 Băng Râu Trắng", style: "conqueror" },
    namur: { name: "Karate Cá Mập · Xé Nát Chiến Hạm", sub: "Đội Trưởng Đội 8 Băng Râu Trắng", style: "water" },
    curiel: { name: "Liên Hoàn Pháo Đôi · Hỏa Lực Râu Trắng", sub: "Đội Trưởng Đội 10 Băng Râu Trắng", style: "flame" },
    kingdew: { name: "Thiết Quyền Haki · Cận Chiến Râu Trắng", sub: "Đội Trưởng Đội 11 Băng Râu Trắng", style: "conqueror" },
    haruta: { name: "Tốc Kiếm Liên Hoàn · Đội Trưởng 12", sub: "Đội Trưởng Đội 12 Băng Râu Trắng", style: "slash" },
    atmos: { name: "Song Kiếm Thủy Ngưu · Càn Quét Marineford", sub: "Đội Trưởng Đội 13 Băng Râu Trắng", style: "slash" },
    fossa: { name: "Hỏa Kiếm Rực Cháy · Đội Trưởng 15", sub: "Đội Trưởng Đội 15 Băng Râu Trắng", style: "flame" },
    izou: { name: "Song Súng Đạn Haki · Bạch Hổ Wano", sub: "Đội Trưởng Đội 16 Băng Râu Trắng", style: "sakura" },
    little_oars_jr: { name: "Cự Đao Quỷ Khổng Lồ · Phá Vây Marineford", sub: "Hậu Duệ Quỷ Kéo Lục Địa Oars", style: "quake" },
    whitey_bay: { name: "Phù Thủy Băng · Xé Nát Tường Băng", sub: "Thuyền Trưởng Đồng Minh Râu Trắng", style: "ice" },
    squard: { name: "Đại Đao Lốc Xoáy · Maelstrom Spider", sub: "Thuyền Trưởng Đồng Minh Râu Trắng", style: "slash" },

    // --- BIG MOM PIRATES & GERMA 66 ---
    katakuri: { name: "Buzz Cut Mochi · Đấu Vũ Tối Thượng", sub: "Haki Quan Sát Nhìn Thấu Tương Lai", style: "conqueror" },
    smoothie: { name: "Vắt Kiệt Kiếm Khí Khổng Lồ · Shibo Shibo", sub: "Tư Lệnh Ngọt · 932 Triệu Belly", style: "water" },
    cracker: { name: "Binh Đoàn Bánh Quy · Honey Pretzel", sub: "Bisu Bisu no Mi · Tư Lệnh Ngọt", style: "conqueror" },
    charlotte_snack: { name: "Trọng Kiếm Totto Land · Cựu Tư Lệnh Ngọt", sub: "600 Triệu Belly · Băng Big Mom", style: "slash" },
    charlotte_perospero: { name: "Kẹo Mũi Tên · Candy Maiden", sub: "Pero Pero no Mi · Trưởng Nam Big Mom", style: "sakura" },
    charlotte_oven: { name: "Nhiệt Hải Sôi Sục · Netsu Den", sub: "Netsu Netsu no Mi · Bộ Trưởng Nướng", style: "flame" },
    charlotte_daifuku: { name: "Thần Đèn Đại Đao · Hoya Hoya no Mi", sub: "Bộ Trưởng Đậu · Băng Big Mom", style: "dark" },
    charlotte_compote: { name: "Trái Cây Cự Lực · Trưởng Nữ Big Mom", sub: "Bộ Trưởng Hoa Quả Totto Land", style: "sakura" },
    charlotte_amande: { name: "Chậm Rãi Tùng Xẻo · Danh Kiếm Shirauo", sub: "Quý Cô Quỷ Totto Land", style: "slash" },
    charlotte_mont_d_or: { name: "Thế Giới Sách Giam Cầm · Buku Buku", sub: "Bộ Trưởng Phô Mai Totto Land", style: "dark" },
    pekoms: { name: "Mai Rùa Kim Cương · Sulong Sư Tử", sub: "Kame Kame no Mi · 330 Triệu Belly", style: "lightning" },
    tamago: { name: "Bá Tước Gà Trống · Tiến Hóa Tama Tama", sub: "429 Triệu Belly · Băng Big Mom", style: "conqueror" },
    prometheus: { name: "Hỏa Cầu Mặt Trời · Heavenly Fire", sub: "Homie Đặc Biệt Của Tứ Hoàng Big Mom", style: "flame" },
    zeus: { name: "Lôi Vân Sấm Sét · Thunder Bolt", sub: "Homie Mây Sấm Sét", style: "lightning" },
    napoleon: { name: "Hoàng Kiếm Cognac · Ikoku Trảm", sub: "Homie Vũ Khí Của Big Mom", style: "slash" },
    streusen: { name: "Biến Hóa Mỹ Thực · Kuku Kuku no Mi", sub: "Bếp Trưởng Đồng Sáng Lập Băng Big Mom", style: "sakura" },
    vinsmoke_ichiji: { name: "Sparking Valkyrie · Chùm Laser Đỏ", sub: "Germa 66 · Chiến Binh Siêu Nhân", style: "light" },
    vinsmoke_niji: { name: "Henry Needle · Lôi Điện Xanh Siêu Tốc", sub: "Germa 66 · Điện Quang Xanh", style: "lightning" },
    vinsmoke_yonji: { name: "Winch Danton · Tời Thép Xanh Hủy Diệt", sub: "Germa 66 · Cánh Tay Tời Thép", style: "slash" },
    vinsmoke_reiju: { name: "Pink Hornet · Độc Tố Hấp Thụ", sub: "Germa 66 · Độc Hồng", style: "sakura" },
    vinsmoke_judge: { name: "Blaster · Thương Điện Magnet", sub: "Vua Vương Quốc Germa 66", style: "lightning" },

    // --- BEAST PIRATES & SUPERNOVAS ---
    king: { name: "Hỏa Long Hoàng · Karyudon", sub: "Ngọn Lửa Tộc Lunaria · Tam Tai Số 1", style: "flame" },
    queen: { name: "Brachio Bomber · Quang Pháo Germa", sub: "Công Nghệ Khoa Học MADS · Tam Tai", style: "light" },
    jack: { name: "Hạn Hán Ma Mút · Vòi Voi Tàn Phá", sub: "Zou Zou no Mi Cổ Đại · Tam Tai", style: "quake" },
    who_s_who: { name: "Nanh Súng Hổ Kiếm Răng · Fang Pistol", sub: "Phi Lục Bào · Cựu Thiên Tài CP9", style: "dark" },
    ulti: { name: "Ulti-Mortar · Thiết Đầu Công Haki", sub: "Pachycephalosaurus · Phi Lục Bào", style: "conqueror" },
    page_one: { name: "Spinosaurus · Cú Đớp Khủng Long", sub: "Zoan Cổ Đại · Phi Lục Bào", style: "quake" },
    black_maria: { name: "Tơ Nhện Lửa · Maria Net", sub: "Kumo Kumo no Mi Cổ Đại · Phi Lục Bào", style: "flame" },
    sasaki: { name: "Heliceratops · Xung Kích Sừng Tam Giác", sub: "Triceratops Cổ Đại · Phi Lục Bào", style: "quake" },
    x_drake: { name: "X-Calibur · Cú Đớp Khủng Long Allosaurus", sub: "Đội Trưởng SWORD · Siêu Tân Tinh", style: "slash" },
    scratchmen_apoo: { name: "Scratch Boom · Âm Ba Phá Hủy & Trảm", sub: "Oto Oto no Mi · Siêu Tân Tinh", style: "lightning" },
    basil_hawkins: { name: "Bù Nhìn Rơm Đinh · Straw Man's Card", sub: "Wara Wara no Mi · Siêu Tân Tinh", style: "dark" },
    law: { name: "K-Room · Puncture Wille", sub: "Trái Ope Ope Thức Tỉnh", style: "room" },
    kid: { name: "Damned Punk · Đại Pháo Điện Từ", sub: "Trái Jiki Jiki Thức Tỉnh", style: "lightning" },
    killer: { name: "Âm Ba Lưỡi Hái · Sonic Scythe", sub: "Song Đao Xoay Cắt Xuyên Vảy Rồng", style: "slash" },
    capone_bege: { name: "Pháo Đài Khổng Lồ · Big Father", sub: "Shiro Shiro no Mi · Siêu Tân Tinh", style: "flame" },
    urouge: { name: "Nhân Quả Ứng Báo · Karma Punch", sub: "Chuyển Sát Thương Thành Cự Lực", style: "conqueror" },
    bonney: { name: "Tương Lai Biến Dạng · Nika Punch", sub: "Trái Toshi Toshi Tự Do Tối Thượng", style: "sun" },

    // --- REVOLUTIONARY ARMY ---
    sabo: { name: "Long Trảo Quyền · Hỏa Vương Quyền", sub: "Tổng Tham Mưu Quân Cách Mạng", style: "flame" },
    ivankov: { name: "Hell Wink · Galaxy Wink", sub: "Horu Horu no Mi · Nữ Hoàng Newkama", style: "sakura" },
    kuma: { name: "Ursus Shock (Chấn Động Gấu)", sub: "Nén Không Khí Nikyu Nikyu no Mi", style: "quake" },
    karasu: { name: "Đàn Quạ Muội Than · Crow Renda", sub: "Susu Susu no Mi · Tư Lệnh Bắc Hải", style: "dark" },
    morley: { name: "Đâm Xiên Đẩy Đất · Oshi Oshi no Mi", sub: "Khổng Lồ · Tư Lệnh Tây Hải", style: "quake" },
    lindbergh: { name: "Pháo Băng Tương Lai · Cool Shooter", sub: "Thiên Tài Phát Minh · Tư Lệnh Nam Hải", style: "ice" },
    belo_betty: { name: "Phất Cờ Giải Phóng · Kobu Kobu no Mi", sub: "Khơi Dậy Sức Mạnh · Tư Lệnh Đông Hải", style: "flame" },
    inazuma: { name: "Kéo Cắt Lục Địa · Choki Choki no Mi", sub: "Cán Bộ Quân Cách Mạng", style: "slash" },
    koala: { name: "Karate Người Cá · Phá Ngói Chính Quyền", sub: "Sư Phụ Karate Quân Cách Mạng", style: "water" },
    hack: { name: "Tứ Thiên Ngõa Chính Quyền · 100 Đẳng", sub: "Bậc Thầy Karate Người Cá", style: "water" },

    // --- WARLORDS, CROSS GUILD, DONQUIXOTE & GRAND FLEET ---
    crocodile: { name: "Ground Death · Bão Cát Sables", sub: "Logia Cát Suna Suna no Mi", style: "flame" },
    doflamingo: { name: "Thần Sát · 16 Thánh Đạn Tơ", sub: "Ito Ito no Mi Thức Tỉnh", style: "sakura" },
    hancock: { name: "Mero Mero Mellow · Mũi Tên Hóa Đá", sub: "Nữ Đế Hải Tặc · Haki Bá Vương", style: "sakura" },
    moria: { name: "Bóng Đêm Hấp Thụ · Shadow's Asgard", sub: "Kage Kage no Mi · 1.000 Cái Bóng", style: "dark" },
    buggy: { name: "Bara Bara Festival · Pháo Muggy", sub: "Tứ Hoàng Cross Guild Huyền Thoại", style: "sakura" },
    edward_weevil: { name: "Đại Đao Đinh Ba · Sức Mạnh Râu Trắng Trẻ", sub: "Cựu Thất Vũ Hải Hủy Diệt Hạm Đội", style: "conqueror" },
    hanafuda: { name: "Huyết Chiến Thằn Lằn Cổ Đại", sub: "Cựu Thất Vũ Hải · Vua Zoan Cổ Đại", style: "flame" },
    daz_bonez: { name: "Atomic Spurt · Trảm Thép Toàn Thân", sub: "Supa Supa no Mi · Mr. 1 Cross Guild", style: "slash" },
    pica: { name: "Cự Nhân Đá Dressrosa · Bitestone", sub: "Ishi Ishi no Mi · Toàn Thân Haki", style: "quake" },
    diamante: { name: "Vũ Điệu Tử Thần · Death Enjambre", sub: "Hira Hira no Mi · Anh Hùng Đấu Trường", style: "slash" },
    trebol: { name: "Beta Beta Meteor · Nhầy Lửa Bùng Nổ", sub: "Cán Bộ Cấp Cao Gia Tộc Donquixote", style: "flame" },
    sugar: { name: "Khế Ước Đồ Chơi · Hobi Hobi no Mi", sub: "Chạm Tay Xóa Sổ Ký Ức", style: "sakura" },
    gladius: { name: "Pamu Pamu · Kích Nổ Toàn Diện", sub: "Nổ Phá Vô Cơ · Gia Tộc Donquixote", style: "flame" },
    lao_g: { name: "Địa Ông Quyền · Chữ G Tối Thượng", sub: "Tích Trữ Sức Mạnh 70 Năm", style: "conqueror" },
    senor_pink: { name: "Nyan Nyan Suplex · Bơi Xuyên Đất Đá", sub: "Sui Sui no Mi · Hard-Boiled", style: "water" },
    dellinger: { name: "Pistol High Heel · Cước Đấu Ngư", sub: "Lai Người Cá Gia Tộc Donquixote", style: "water" },
    machvise: { name: "10.000 Tấn Địa Ngục · Ton Ton no Mi", sub: "Nghiền Nát Đối Thủ", style: "quake" },
    monet: { name: "Bão Tuyết Thỏ Tuyết · Mannen Yuki", sub: "Logia Tuyết Yuki Yuki no Mi", style: "ice" },
    baby_5: { name: "Missile Girl · Toàn Thân Hóa Vũ Khí", sub: "Buki Buki no Mi", style: "flame" },
    caesar: { name: "Gastanet · Rút Sạch Oxy Gastille", sub: "Logia Khí Gas Gasu Gasu no Mi", style: "dark" },
    cavendish: { name: "Thánh Kiếm Durandal · Hakuba Cuồng Phong", sub: "Đội Trưởng Đội 1 Đại Hạm Đội Mũ Rơm", style: "slash" },
    bartolomeo: { name: "Bari Bari no Pistol · Rào Chắn Bất Hoại", sub: "Đội Trưởng Đội 2 Đại Hạm Đội Mũ Rơm", style: "light" },
    chinjao: { name: "Đầu Khoan Chẻ Lục Địa Băng · Bát Xung Quyền", sub: "Huyền Thoại Thủy Quân Bát Bảo", style: "conqueror" },
    don_chinjao: { name: "Đầu Khoan Chẻ Lục Địa Băng · Bát Xung Quyền", sub: "Huyền Thoại Thủy Quân Bát Bảo", style: "conqueror" },
    sai: { name: "Long Trảo Bát Xung Quyền · Kiryu Kirikugi", sub: "Đội Trưởng Đội 3 Đại Hạm Đội Mũ Rơm", style: "conqueror" },
    ideo: { name: "Pháo Quyền Nổ Phá · Hakaishin", sub: "Đội Trưởng Đội 4 Đại Hạm Đội Mũ Rơm", style: "flame" },
    leo: { name: "Haute Couture Patchwork · Khâu Dính Tốc Độ", sub: "Đội Trưởng Đội 5 · Tộc Tí Hon Tontatta", style: "sakura" },
    hajrudin: { name: "Gungnir · Cú Đấm 10.000 Tấn Elbaf", sub: "Hoàng Tử Elbaf · Đội Trưởng Đội 6", style: "quake" },
    kyros: { name: "Trunder Bastard · Kiếm Đạo Bất Bại 3.000 Trận", sub: "Chiến Binh Huyền Thoại Dressrosa", style: "slash" },
    elizabello_ii: { name: "King Punch · Cú Đấm Phá Nát Pháo Đài", sub: "Tụ Lực 1 Giờ · Sức Công Phá Tứ Hoàng", style: "conqueror" },

    // --- WANO, ELBAF, MINK, FISH-MAN, SKYPIEA & EAST BLUE ---
    yamato: { name: "Lôi Minh Bát Quái · Băng Sói Makami", sub: "Hộ Vệ Thần Wano Quốc", style: "ice" },
    kin_emon: { name: "Hồ Hỏa Lưu · Hỏa Diễm Trảm", sub: "Thủ Lĩnh Cửu Hồng Bao · Chém Đứt Lửa", style: "flame" },
    denjiro: { name: "Cửu Hồng Bao Nhất Đao · Haki Lưu Anh", sub: "Thủ Lĩnh Kiếm Đạo Kyoshiro", style: "slash" },
    ashura_doji: { name: "Togen Totsuka · Bạo Đao Shutenmaru", sub: "Cửu Hồng Bao Chém Ngang Jack", style: "slash" },
    kawamatsu: { name: "Kappa Lưu · Dòng Sông Haki Trảm", sub: "Thiên Tài Sumo & Kiếm Đạo Wano", style: "water" },
    raizo: { name: "Nhẫn Pháp Cuộn Giấy · Phản Đòn Bolo Breath", sub: "Maki Maki no Mi · Cửu Hồng Bao", style: "flame" },
    kurozumi_kanjuro: { name: "Hỏa Quỷ Kazenbo · Bút Mực Huyễn Ảnh", sub: "Fude Fude no Mi", style: "flame" },
    kouzuki_momonosuke: { name: "Bolo Breath · Hơi Thở Rồng Hồng Wano", sub: "Tướng Quân Wano · Thanh Long Nhân Tạo", style: "flame" },
    fukurokuju: { name: "Nhẫn Pháp Tai Dài · Ngự Tiền Nhẫn Giả", sub: "Thủ Lĩnh Nhẫn Giả Hoa Đô", style: "dark" },
    onimaru: { name: "Tăng Binh Cáo Thần · Hộ Vệ Cầu Ringo", sub: "Hito Hito no Mi, Model: Onyudo", style: "ice" },
    shimotsuki_koushirou: { name: "Kiếm Đạo Vô Thanh · Chém Không Chạm Giấy", sub: "Sư Phụ Kiếm Đạo Của Roronoa Zoro", style: "slash" },
    loki: { name: "Ragnir · Sấm Sét Ragnarok Elbaf", sub: "Hoàng Tử Bị Nguyền Rủa Của Elbaf", style: "lightning" },
    dorry: { name: "Hải Quốc · Hakoku Sovereignty", sub: "Hợp Kích Cự Binh Huyền Thoại Elbaf", style: "conqueror" },
    brogy: { name: "Hải Quốc · Hakoku Sovereignty", sub: "Hợp Kích Cự Binh Huyền Thoại Elbaf", style: "conqueror" },
    jarul: { name: "Cự Kiếm Trưởng Lão Elbaf", sub: "Chiến Binh Khổng Lồ 408 Tuổi", style: "conqueror" },
    jorul: { name: "Chiến Phủ Huyền Thoại Elbaf", sub: "Cựu Thủ Lĩnh Băng Cự Binh", style: "conqueror" },
    jaguar_d_saul: { name: "Thiết Quyền Phó Đô Đốc Khổng Lồ", sub: "Người Bảo Vệ Di Sản Ohara Tại Elbaf", style: "ice" },
    ripley: { name: "Chiến Phủ Nữ Chiến Binh Elbaf", sub: "Giáo Viên Trường Hải Mã & Vợ Gaban", style: "conqueror" },
    nekomamushi: { name: "Sulong · Trảo Lôi Vua Đêm", sub: "Biến Hình Trăng Tròn Tộc Mink", style: "lightning" },
    inuarashi: { name: "Sulong · Kiếm Lôi Vua Ngày", sub: "Biến Hình Trăng Tròn Tộc Mink", style: "lightning" },
    carrot: { name: "Sulong · Electrical Luna", sub: "Lôi Điện Trăng Tròn Tộc Mink", style: "lightning" },
    pedro: { name: "Electro Kiếm Thuật · Bình Minh Thế Giới", sub: "Đội Trưởng Hộ Vệ Rừng Cá Voi Zou", style: "lightning" },
    shishilian: { name: "Sulong Sư Tử · Lôi Kiếm Ngự Lâm Quân", sub: "Thủ Lĩnh Ba Chàng Ngự Lâm Zou", style: "lightning" },
    bepo: { name: "Sulong Gấu Trắng · Đột Kích Phá Vây", sub: "Thuyền Phó Băng Heart", style: "lightning" },
    wanda: { name: "Electro Kiếm Pháp · Nữ Chiến Binh Zou", sub: "Hộ Vệ Công Quốc Mokomo", style: "lightning" },
    enel: { name: "Lôi Thần 200 Triệu Volt · Raigo", sub: "Logia Sấm Sét Goro Goro no Mi", style: "lightning" },
    ohm: { name: "Mây Sắt Biến Hình · Kiếm Đạo Mantra", sub: "Thần Quan Skypiea", style: "slash" },
    gan_fall: { name: "Impact Dial · Thương Kỵ Sĩ Bầu Trời", sub: "Thần Skypiea", style: "slash" },
    fisher_tiger: { name: "Karate Người Cá · Giải Phóng Mary Geoise", sub: "Anh Hùng Huyền Thoại Băng Mặt Trời", style: "water" },
    arlong: { name: "Đại Đao Cá Mập Kiribachi · Shark On Darts", sub: "Thủ Lĩnh Băng Người Cá Arlong", style: "water" },
    hody: { name: "Thủy Tiễn Xuyên Thấu · Uchimizu", sub: "Thủ Lĩnh Tân Băng Người Cá", style: "water" },
    neptune: { name: "Long Vương Đinh Ba · Ultra Marine", sub: "Quốc Vương Đảo Người Cá", style: "water" },
    fukaboshi: { name: "Đinh Ba Hoàng Gia · Ultramarine", sub: "Thái Tử Vương Quốc Ryugu", style: "water" },
    kuroobi: { name: "Karate Người Cá · Thiên Ngõa Chính Quyền", sub: "40 Đẳng Karate Người Cá", style: "water" },
    hatchan: { name: "Lục Kiếm Phái Bạch Tuộc · Takohachi", sub: "Kiếm Sĩ Bạch Tuộc", style: "water" },
    uta: { name: "Tot Musica · Bản Giao Hưởng Thế Giới Ảo", sub: "Uta Uta no Mi · Diva Toàn Cầu", style: "sakura" },
    vegapunk: { name: "Khoa Học Tương Lai · Punk Records", sub: "Trí Tuệ Đi Trước Nhân Loại 500 Năm", style: "light" },
    shaka: { name: "Hệ Thống Phòng Thủ Frontier Dome", sub: "Vegapunk Punk-01 · Chính", style: "light" },
    lilith: { name: "Súng Bong Bóng Đá Biển & Vegaforce-01", sub: "Vegapunk Punk-02 · Ác", style: "light" },
    atlas: { name: "Găng Tay Ánh Sáng · Đấm Vỡ Hologram", sub: "Vegapunk Punk-05 · Bạo", style: "light" },
    zeff: { name: "Cước Đỏ Huyền Thoại · Grand Line", sub: "Sư Phụ Sanji · Chủ Nhà Hàng Baratie", style: "flame" },
    paulie: { name: "Rope Action · Khóa Dây Thừng Dock 1", sub: "Đốc Công Số 1 Galley-La", style: "slash" },
    pell: { name: "Chim Ưng Hộ Vệ · Cánh Bão Alabasta", sub: "Tori Tori no Mi, Model: Falcon", style: "slash" },
    vivi: { name: "Vũ Điệu Khổng Tước · Peacock Slasher", sub: "Công Chúa Alabasta · Dấu X Tình Bạn", style: "water" },
    makino: { name: "Nụ Cười Partys Bar · Tiếp Sức Hải Tặc", sub: "Chủ Quán Rượu Ấm Áp Nhất Làng Foosha", style: "sakura" },
    shakuyaku: { name: "Hóa Đơn Cắt Cổ · Uy Nghiêm Cựu Hoàng Hậu", sub: "Chủ Quán Bar Khu 13 Sabaody", style: "sakura" },
    gloriosa: { name: "Võ Thuật Cổ Điển Băng Kuja", sub: "Cựu Hoàng Hậu Kuja & Cựu Băng Rocks", style: "sakura" },
    perona: { name: "Bóng Ma Tiêu Cực · Negative Hollow", sub: "Horo Horo no Mi · Công Chúa Ma", style: "dark" },
    oars: { name: "Gomu Gomu no Bazooka Khổng Lồ", sub: "Quỷ Kéo Lục Địa · Zombie Số 900", style: "quake" },
    jigoro: { name: "Tam Kiếm Phái · Phi Long Hỏa Diệm", sub: "Zombie Tướng Quân Mang Bóng Zoro", style: "slash" },
    spandam: { name: "Voi Kiếm Funkfreed · Triệu Hồi Buster Call", sub: "Trưởng Quan CP9 (Đạo Lực 9)", style: "dark" },
  };

  const NUMBERS_SET = new Set(["inbi", "fuga", "zanki", "jaki", "goki", "hacha", "nangi", "roki", "kunyun", "juki"]);

  function getUltimateSkill(ch, stageObj) {
    if (!ch) return { name: "Tuyệt Kỹ Chiến Đấu", sub: "Đại Hải Trình", style: "conqueror", palette: STYLE_PALETTES.conqueror };

    // Stage-aware evolution overrides for iconic Straw Hats & Koby!
    if (stageObj) {
      const st = `${stageObj.stage || ""} ${stageObj.power || ""}`.toLowerCase();
      if (ch.key === "luffy") {
        if (st.includes("east blue") || st.includes("foosha") || st.includes("khởi đầu")) {
          return { name: "Gomu Gomu no Gatling", sub: "Liên Hoàn Đấm Cao Su · East Blue", style: "flame", palette: STYLE_PALETTES.flame };
        }
        if (st.includes("gear 2") || st.includes("gear 3") || st.includes("enies")) {
          return { name: "Gomu Gomu no Jet Bazooka", sub: "Gear Second · Tốc Độ Hơi Nước", style: "flame", palette: STYLE_PALETTES.flame };
        }
        if (st.includes("gear 4") || st.includes("dressrosa") || st.includes("snakeman")) {
          return { name: "Gomu Gomu no King Kong Gun", sub: "Gear Fourth · Haki Vũ Trang Tối Đa", style: "conqueror", palette: STYLE_PALETTES.conqueror };
        }
      } else if (ch.key === "zoro" && (st.includes("east blue") || st.includes("shells"))) {
        return { name: "Tam Kiếm Phái · Quỷ Trảm (Oni Giri)", sub: "Thợ Săn Hải Tặc East Blue", style: "slash", palette: STYLE_PALETTES.slash };
      } else if (ch.key === "sanji" && (st.includes("east blue") || st.includes("baratie"))) {
        return { name: "Mouton Shot · Cước Pháp Chân Đỏ", sub: "Đầu Bếp Chiến Đấu Baratie", style: "flame", palette: STYLE_PALETTES.flame };
      } else if (ch.key === "koby" && (st.includes("east blue") || st.includes("shells") || st.includes("tập sự"))) {
        return { name: "Ý Chí Tập Sự Hải Quân", sub: "Giấc Mơ Đô Đốc Từ Shells Town", style: "water", palette: STYLE_PALETTES.water };
      }
    }

    // 1. Pacifista Mark III & Numbers pattern match
    const bk = ch.key.replace(/_c\d+_\d+$/, "");
    if (ch.key.startsWith("px_iii_")) {
      return {
        name: "Quang Pháo Laser Kizaru · Khiên Bong Bóng",
        sub: "Pacifista Mark III · Vũ Khí Sinh Học Vegapunk",
        style: "light",
        palette: STYLE_PALETTES.light,
      };
    }
    if (NUMBERS_SET.has(bk)) {
      return {
        name: "Đại Chùy Quỷ Khổng Lồ · Đập Tan Chiến Trường",
        sub: "Numbers · Thí Nghiệm Khổng Lồ Cổ Đại Băng Bách Thú",
        style: "quake",
        palette: STYLE_PALETTES.quake,
      };
    }

    // 2. Exact key or clean base-key lookup (ZERO false substring collisions!)
    const found = SIGNATURE_SKILLS[ch.key] || SIGNATURE_SKILLS[bk];
    if (found) {
      return { ...found, palette: STYLE_PALETTES[found.style] || STYLE_PALETTES.conqueror };
    }

    // 3. Tier-aware & lore-aware automatic resolution for all remaining minor canon characters!
    const text = `${ch.devilFruit || ""} ${ch.haki || ""} ${ch.epithet || ""} ${ch.bio || ""} ${ch.factionVi || ""}`.toLowerCase();
    const grp = ch.rankGroup || "C";
    const isLowCivilian = grp === "F" || grp === "E";
    const isMidTier = grp === "D" || grp === "C" || grp === "B";

    if (isLowCivilian) {
      return {
        name: "Ý Chí Cư Dân · Tiếp Sức Hành Trình",
        sub: ch.epithet || "Người Dân Hiền Hòa Của Thế Giới One Piece",
        style: "sakura",
        palette: STYLE_PALETTES.sakura,
      };
    }

    let style = isMidTier ? "slash" : "conqueror";
    if (ch.fx === "lightning" || /sấm|sét|lôi|electro|sulong|điện|volt|mink/.test(text)) style = "lightning";
    else if (ch.fx === "ice" || /băng|tuyết|hie|yuki|lạnh/.test(text)) style = "ice";
    else if (ch.fx === "water" || ch.faction === "fishman" || /người cá|karate|biển|nước|tiên cá|fishman/.test(text)) style = "water";
    else if (ch.fx === "sakura" || /hoa|anh đào|kunoichi|bánh|kẹo|tình|kuja/.test(text)) style = "sakura";
    else if (ch.fx === "shadow" || /bóng|tối|yami|ma|quỷ|độc|hư vô|trọng lực/.test(text)) style = "dark";
    else if (/kiếm|đao|samurai|sword|slash|trảm/.test(text)) style = "slash";
    else if (/laser|cyborg|khoa học|ánh sáng|pacifista|seraphim|vegapunk/.test(text)) style = "light";
    else if (ch.fx === "flame" || /lửa|hỏa|dung nham|nổ|bom|pháo|rồng/.test(text)) style = "flame";
    else if (ch.faction === "giant" || /khổng lồ|elbaf/.test(text)) style = "quake";
    else if (!isMidTier && (ch.fx === "conqueror" || /bá vương|tứ hoàng|huyền thoại|vua/.test(text))) style = "conqueror";

    const HIGH_NAMES = {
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
    const MID_NAMES = {
      conqueror: ["Cương Quyền Chiến Đấu", "Đòn Tấn Công Toàn Lực"],
      flame:     ["Hỏa Pháo Đột Kích", "Tấn Công Thuốc Súng & Lửa"],
      lightning: ["Lôi Trảo Electro", "Đòn Điện Xung Tốc Độ"],
      ice:       ["Hàn Phong Trảm Kích", "Cơn Gió Lạnh Chiến Trường"],
      slash:     ["Nhất Đao Xung Kích", "Kiếm Thuật Thực Chiến"],
      quake:     ["Trọng Kích Phá Giáp", "Sức Mạnh Cận Chiến Hạng Nặng"],
      dark:      ["Ám Kích Chiến Thuật", "Đòn Đánh Bất Ngờ"],
      water:     ["Thủy Lưu Cận Chiến", "Võ Thuật Sóng Biển"],
      sakura:    ["Chiến Thuật Khéo Léo", "Đòn Đánh Nhanh Nhạy"],
      light:     ["Xạ Kích Chuẩn Xác", "Hỏa Lực Tầm Xa"],
    };
    const table = isMidTier ? MID_NAMES : HIGH_NAMES;
    const [dName, dSub] = table[style] || table.slash || HIGH_NAMES.slash;
    const fruitClean = ch.devilFruit && !/^(không|xem hồ sơ|—)/i.test(ch.devilFruit.trim()) ? ch.devilFruit.split("(")[0].trim() : "";
    const finalName = fruitClean ? `${fruitClean} · ${dName}` : dName;
    return {
      name: finalName,
      sub: ch.epithet || dSub,
      style,
      palette: STYLE_PALETTES[style] || STYLE_PALETTES.slash,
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
