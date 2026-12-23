// Complete One Piece Chronological Voyage Dataset: Chapter 1 (Romance Dawn) -> Elbaph (Elbaf) Arc
// 11 Sagas · 32 Iconic Arcs · 2.5D Isometric Village/House Layouts · Famous Landmarks · Pirates on Map

window.ONEPIECE_SAGAS = [
  { id: "east_blue", name: "East Blue Saga", nameVi: "Biển Đông (East Blue)", chapters: "Chap 1–100", color: "#38bdf8", sea: "East Blue" },
  { id: "alabasta", name: "Alabasta Saga", nameVi: "Vương Quốc Alabasta", chapters: "Chap 101–217", color: "#f59e0b", sea: "Grand Line (Paradise)" },
  { id: "sky_island", name: "Sky Island Saga", nameVi: "Đảo Trên Trời (Skypiea)", chapters: "Chap 218–302", color: "#60a5fa", sea: "Grand Line (Sky Sea)" },
  { id: "water_7", name: "Water 7 Saga", nameVi: "Thủy Đô Water 7 & Enies Lobby", chapters: "Chap 303–441", color: "#22d3ee", sea: "Grand Line (Paradise)" },
  { id: "thriller_bark", name: "Thriller Bark Saga", nameVi: "Tam Giác Ma Florian", chapters: "Chap 442–489", color: "#a855f7", sea: "Grand Line (Paradise)" },
  { id: "summit_war", name: "Summit War Saga", nameVi: "Đại Chiến Thượng Đỉnh", chapters: "Chap 490–597", color: "#ef4444", sea: "Red Line / Paradise" },
  { id: "fishman_island", name: "Fish-Man Island Saga", nameVi: "Đảo Người Cá (Sau 2 Năm)", chapters: "Chap 598–653", color: "#14b8a6", sea: "Under Red Line (10,000m)" },
  { id: "dressrosa", name: "Dressrosa Saga", nameVi: "Vương Quốc Dressrosa", chapters: "Chap 654–801", color: "#f43f5e", sea: "New World (Tân Thế Giới)" },
  { id: "whole_cake", name: "Whole Cake Island Saga", nameVi: "Đảo Bánh & Hội Nghị Levely", chapters: "Chap 802–908", color: "#ec4899", sea: "New World (Tân Thế Giới)" },
  { id: "wano", name: "Wano Country Saga", nameVi: "Wano Quốc & Onigashima", chapters: "Chap 909–1057", color: "#fb7185", sea: "New World (Tân Thế Giới)" },
  { id: "final_saga", name: "Final Saga (Egghead → Elbaph)", nameVi: "Final Saga: Egghead → Elbaf", chapters: "Chap 1058–Hiện tại", color: "#fbbf24", sea: "New World (Elbaph)" },
  { id: "final_horizon", name: "Post-Elbaf (Giả Tưởng: Lodestar → Laugh Tale)", nameVi: "🌟 Giả Tưởng Sau Elbaf (Lodestar → Laugh Tale)", chapters: "Chap 1175–1260+ (Concept)", color: "#f97316", sea: "Tận Cùng Tân Thế Giới" },
];

window.ONEPIECE_ARCS = [
  // ==================== 1. EAST BLUE SAGA ====================
  {
    id: "romance_dawn",
    order: 1,
    name: "Romance Dawn",
    nameVi: "Làng Foosha & Shells Town",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 1–7",
    episodes: "Tập 1–3",
    ship: "Thuyền gỗ nhỏ",
    worldPos: { x: 64, y: 120 },
    bountyUpdate: "0 Belly (Khởi đầu ước mơ Vua Hải Tặc)",
    theme: {
      water: "#0c4a6e", waterLight: "#0ea5e9", land: "#4ade80", landSide: "#15803d",
      sand: "#fde68a", path: "#d6b888", sky: "#0f2942", weather: "sunny"
    },
    summary: "Luffy ăn trái Gomu Gomu no Mi tại quán rượu Partys Bar ở Làng Foosha, nhận chiếc Mũ Rơm huyền thoại từ Shanks Tóc Đỏ, ra khơi ở tuổi 17, đánh bại Alvida và Đại tá Morgan Tay Rìu tại căn cứ Hải quân Shells Town để chiêu mộ đồng đội đầu tiên — Kiếm sĩ Roronoa Zoro.",
    villages: [
      { id: "foosha", name: "Làng Foosha (Cối Xay Gió)", gx: 3.2, gy: 3.5, desc: "Quê hương bình yên của Luffy trên Đảo Dawn, nổi tiếng với cối xay gió trên đồi và quán rượu của Makino." },
      { id: "mt_colubo", name: "Núi Colubo & Bến Cảng Foosha", gx: 2.2, gy: 8.2, desc: "Nơi băng sơn tặc Dadan nuôi dưỡng bộ ba ASL (Ace - Sabo - Luffy) và bến tàu nơi Luffy ra khơi." },
      { id: "shells_town", name: "Thị Trấn Shells Town", gx: 8.5, gy: 6.5, desc: "Đảo có Chi nhánh Hải quân 153 dưới sự cai trị độc tài của Đại tá Morgan Tay Rìu." }
    ],
    buildings: [
      { id: "windmill_foosha", name: "Cối Xay Gió Làng Foosha", type: "windmill", gx: 1.8, gy: 3.5, w: 1.4, d: 1.4, h: 3.6, color: "#fef3c7", roofColor: "#dc2626", village: "Làng Foosha", desc: "Biểu tượng cao nhất của Làng Foosha, nhìn thẳng ra bến cảng nơi tàu Red Force từng neo đậu." },
      { id: "partys_bar", name: "Quán Rượu Partys Bar (Makino)", type: "bar", gx: 3.9, gy: 6.4, w: 1.8, d: 1.4, h: 1.5, color: "#fde68a", roofColor: "#b45309", village: "Làng Foosha", desc: "Nơi Shanks đóng quân suốt 1 năm và Luffy vô tình ăn Trái Ác Quỷ Gomu Gomu no Mi." },
      { id: "mayor_house", name: "Nhà Trưởng Làng Woop Slap", type: "house", gx: 1.75, gy: 6.6, w: 1.3, d: 1.2, h: 1.2, color: "#f8fafc", roofColor: "#2563eb", village: "Làng Foosha", desc: "Ngôi nhà gỗ mái xanh của Trưởng làng Woop Slap, người luôn lo lắng về vận mệnh của Luffy." },
      { id: "dadan_hut", name: "Căn Cứ Sơn Tặc Dadan (Núi Colubo)", type: "house", gx: 5.9, gy: 2.1, w: 1.6, d: 1.3, h: 1.3, color: "#d97706", roofColor: "#78350f", village: "Núi Colubo", desc: "Ngôi nhà gỗ giữa rừng rậm nơi Ace, Sabo và Luffy thề kết nghĩa anh em bằng chén rượu." },
      { id: "foosha_dock", name: "Bến Cảng Ra Khơi & Tàu Red Force", type: "dock", gx: 4.0, gy: 9.3, w: 2.0, d: 1.2, h: 0.6, color: "#92400e", roofColor: "#dc2626", village: "Bến Cảng Foosha", desc: "Nơi Luffy đấm hạ Chúa Tể Vùng Biển bằng Gomu Gomu no Pistol khi bắt đầu hành trình." },
      { id: "marine_base_153", name: "Căn Cứ Hải Quân 153 (Shells Town)", type: "castle", gx: 10, gy: 3.95, w: 2.2, d: 2.0, h: 3.2, color: "#e2e8f0", roofColor: "#1d4ed8", village: "Shells Town", desc: "Pháo đài trắng có bức tượng Morgan khổng lồ trên nóc và sân hành quyết nơi Zoro bị trói 9 ngày." },
      { id: "rika_house", name: "Nhà Hàng Ririka & Thị Trấn", type: "house", gx: 8.65, gy: 6.7, w: 1.4, d: 1.2, h: 1.2, color: "#fed7aa", roofColor: "#ea580c", village: "Shells Town", desc: "Nơi cô bé Rika làm cơm nắm cho Zoro và Luffy đụng độ Helmeppo." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Thuyền trưởng Mũ Rơm", bounty: "0 → 30M", gx: 4.4, gy: 4.9, quote: "Tôi sẽ trở thành Vua Hải Tặc!" },
      { key: "shanks", name: "Shanks Tóc Đỏ", faction: "yonko", role: "Thuyền trưởng Băng Tóc Đỏ", bounty: "1.04B → 4.048B", gx: 5.5, gy: 3.6, quote: "Hãy giữ chiếc mũ này, khi nào trở thành hải tặc vĩ đại hãy trả lại cho ta." },
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Thợ săn hải tặc · Kiếm sĩ", bounty: "Đồng đội #1", gx: 8.0, gy: 7.2, quote: "Tôi sẽ trở thành kiếm sĩ mạnh nhất thế giới!" },
      { key: "koby", name: "Koby", faction: "marine", role: "Tân binh Hải quân (Chi nhánh 153)", bounty: "Hải quân", gx: 9.8, gy: 7.6, quote: "Em muốn trở thành một Đô đốc Hải quân!" },
      { key: "morgan", name: "Đại tá Morgan Tay Rìu", faction: "villain", role: "Chỉ huy Chi nhánh 153", bounty: "Boss Arc", gx: 8.8, gy: 3.9, quote: "Kẻ mạnh mới là công lý!" }
    ]
  },
  {
    id: "orange_town",
    order: 2,
    name: "Orange Town",
    nameVi: "Thị Trấn Cam (Băng Buggy)",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 8–21",
    episodes: "Tập 4–8",
    ship: "Thuyền buồm nhỏ",
    worldPos: { x: 105, y: 155 },
    bountyUpdate: "Thành lập bộ ba đầu tiên: Luffy – Zoro – Nami",
    theme: {
      water: "#0c4a6e", waterLight: "#0284c7", land: "#86efac", landSide: "#166534",
      sand: "#fcd34d", path: "#e7d5b8", sky: "#1e293b", weather: "sunny"
    },
    summary: "Luffy và Zoro cập bến Thị Trấn Cam đang bị băng hải tặc Chú Hề Buggy chiếm đóng bằng đại bác Buggy Ball. Nami lần đầu hợp tác với Luffy, chú chó Chouchou bảo vệ tiệm thú cưng đến cùng, và Luffy đánh bay Buggy khỏi đảo.",
    villages: [
      { id: "orange_square", name: "Quảng Trường Thị Trấn Cam", gx: 5.5, gy: 5.0, desc: "Trung tâm thị trấn với những mái nhà ngói cam đặc trưng, nơi băng Buggy dựng lều tiệc." },
      { id: "orange_harbor", name: "Cảng Orange & Khu Dân Cư", gx: 2.8, gy: 8.5, desc: "Bến tàu nơi Nami cướp bản đồ Grand Line từ Buggy." }
    ],
    buildings: [
      { id: "buggy_tent", name: "Rạp Xiếc & Pháo Đài Buggy", type: "tower", gx: 6.2, gy: 3.6, w: 2.0, d: 2.0, h: 3.0, color: "#fef08a", roofColor: "#dc2626", village: "Quảng Trường Cam", desc: "Bản doanh tạm thời của Băng Buggy với khẩu đại bác Buggy Ball có thể san phẳng cả dãy phố." },
      { id: "pet_shop", name: "Cửa Hàng Thú Cưng (Chouchou)", type: "house", gx: 4.0, gy: 6.0, w: 1.5, d: 1.3, h: 1.4, color: "#ffedd5", roofColor: "#ea580c", village: "Quảng Trường Cam", desc: "Kho báu của chú chó trung thành Chouchou, bị sư tử Richie đốt cháy nhưng Luffy lấy lại hộp thức ăn." },
      { id: "boodle_house", name: "Tòa Thị Chính Thị Trưởng Boodle", type: "house", gx: 8.2, gy: 6.4, w: 1.6, d: 1.5, h: 1.7, color: "#f8fafc", roofColor: "#f97316", village: "Thị Trấn Cam", desc: "Nơi Thị trưởng Boodle đứng lên bảo vệ thị trấn mà ông gây dựng suốt 40 năm." },
      { id: "orange_houses", name: "Dãy Nhà Mái Cam", type: "village_cluster", gx: 2.8, gy: 4.2, w: 1.6, d: 1.4, h: 1.2, color: "#fed7aa", roofColor: "#c2410c", village: "Khu Dân Cư", desc: "Khu dân cư bị tàn phá bởi pháo Buggy Ball." },
      { id: "big_top_ship", name: "Tàu Big Top (Băng Buggy)", type: "ship", gx: 3.5, gy: 9.4, w: 2.2, d: 1.2, h: 1.8, color: "#991b1b", roofColor: "#facc15", village: "Cảng Orange", desc: "Chiến thuyền hình rạp xiếc của Buggy." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Thuyền trưởng", bounty: "Đánh bại Buggy", gx: 5.0, gy: 5.5, quote: "Chú chó nhỏ kia đã chiến đấu vì kho báu của nó!" },
      { key: "nami", name: "Nami", faction: "strawhat", role: "Hoa tiêu · Kẻ trộm hải tặc", bounty: "Hợp tác", gx: 3.4, gy: 7.2, quote: "Tôi chỉ hợp tác tạm thời để chôm bản đồ Grand Line thôi!" },
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Kiếm sĩ (vs Cabaji)", bounty: "Kiếm sĩ", gx: 7.3, gy: 5.2, quote: "Vết thương này không đủ để hạ gục ta đâu." },
      { key: "buggy", name: "Buggy Chú Hề", faction: "villain", role: "Thuyền trưởng Băng Buggy (Bara Bara)", bounty: "15M → 3.189B (Tứ Hoàng!)", gx: 6.4, gy: 4.8, quote: "Ai dám nói mũi ta to hả?!" }
    ]
  },
  {
    id: "syrup_village",
    order: 3,
    name: "Syrup Village",
    nameVi: "Làng Syrup (Going Merry)",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 22–41",
    episodes: "Tập 9–18",
    ship: "Going Merry (Khởi thủy)",
    worldPos: { x: 148, y: 122 },
    bountyUpdate: "Sở hữu con tàu Going Merry & Xạ thủ Usopp",
    theme: {
      water: "#0369a1", waterLight: "#38bdf8", land: "#4ade80", landSide: "#15803d",
      sand: "#fef08a", path: "#d6c3a5", sky: "#0f172a", weather: "sunny"
    },
    summary: "Tại Làng Syrup trên Quần đảo Gecko, nhóm Luffy gặp Usopp — chàng trai hay nói dối nhưng mang trái tim dũng cảm. Họ phá tan âm mưu 3 năm của Thuyền trưởng Kuro (Băng Mèo Đen) nhằm sát hại tiểu thư Kaya và được tặng con tàu Going Merry.",
    villages: [
      { id: "syrup_center", name: "Làng Syrup & Biệt Thự Kaya", gx: 5.5, gy: 4.5, desc: "Ngôi làng thanh bình với biệt thự lớn của tiểu thư Kaya trên đỉnh đồi." },
      { id: "north_slope", name: "Con Dốc Phía Bắc (Chiến Trường)", gx: 8.6, gy: 8.0, desc: "Con dốc ven biển duy nhất dẫn vào làng, nơi Luffy, Zoro và Usopp chặn đứng băng Mèo Đen." }
    ],
    buildings: [
      { id: "kaya_mansion", name: "Biệt Thự Tiểu Thư Kaya", type: "palace", gx: 5.5, gy: 3.0, w: 2.5, d: 2.0, h: 2.8, color: "#fefce8", roofColor: "#0284c7", village: "Làng Syrup", desc: "Dinh thự sang trọng nơi Usopp ngày nào cũng leo cây kể chuyện phiêu lưu cho Kaya nghe." },
      { id: "usopp_house", name: "Nhà Của Usopp", type: "house", gx: 3.0, gy: 5.2, w: 1.4, d: 1.2, h: 1.3, color: "#fde68a", roofColor: "#16a34a", village: "Làng Syrup", desc: "Căn nhà nhỏ nơi Usopp lớn lên cùng mẹ Banchina, chờ đợi cha Yasopp." },
      { id: "syrup_houses", name: "Cụm Nhà Làng Syrup", type: "village_cluster", gx: 4.8, gy: 6.4, w: 1.8, d: 1.4, h: 1.2, color: "#f8fafc", roofColor: "#65a30d", village: "Làng Syrup", desc: "Những ngôi nhà yên bình mà Usopp luôn hét 'Hải tặc tới!' mỗi sáng." },
      { id: "going_merry_dock", name: "Bến Tàu & Going Merry", type: "ship", gx: 2.4, gy: 9.0, w: 2.1, d: 1.2, h: 1.9, color: "#f8fafc", roofColor: "#ea580c", village: "Bến Cảng Syrup", desc: "Chiến thuyền đầu tiên của băng Mũ Rơm do quản gia Merry thiết kế." },
      { id: "bezan_black", name: "Tàu Bezan Black (Băng Mèo Đen)", type: "ship", gx: 9.2, gy: 9.3, w: 2.1, d: 1.1, h: 1.7, color: "#1e293b", roofColor: "#64748b", village: "Con Dốc Phía Bắc", desc: "Chiến thuyền đầu mèo đen của Thuyền trưởng Kuro và Jango." }
    ],
    pirates: [
      { key: "usopp", name: "Usopp", faction: "strawhat", role: "Xạ thủ Mũ Rơm · Đồng đội #3", bounty: "Chiến binh dũng cảm", gx: 4.4, gy: 5.5, quote: "Ta là Thuyền trưởng Usopp với 8.000 thuộc hạ!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Thuyền trưởng", bounty: "Đánh bại Kuro", gx: 7.4, gy: 7.6, quote: "Lên tàu đi Usopp, chúng ta là đồng đội rồi!" },
      { key: "kuro", name: "Thuyền trưởng Kuro", faction: "villain", role: "Băng Mèo Đen (Klahadore)", bounty: "16,000,000 Belly", gx: 8.6, gy: 6.8, quote: "Kế hoạch hoàn hảo suốt 3 năm không thể thất bại!" },
      { key: "kaya", name: "Tiểu thư Kaya", faction: "ally", role: "Chủ nhân Biệt thự & Tặng Going Merry", bounty: "Đồng minh", gx: 5.7, gy: 4.5, quote: "Xin hãy chăm sóc Going Merry nhé!" }
    ]
  },
  {
    id: "baratie",
    order: 4,
    name: "Baratie",
    nameVi: "Nhà Hàng Trên Biển Baratie",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 42–68",
    episodes: "Tập 19–30",
    ship: "Going Merry",
    worldPos: { x: 192, y: 162 },
    bountyUpdate: "Chiêu mộ Đầu bếp Sanji · Chạm trán Thất Vũ Hải Mihawk",
    theme: {
      water: "#0369a1", waterLight: "#0ea5e9", land: "#38bdf8", landSide: "#075985",
      sand: "#e2e8f0", path: "#cbd5e1", sky: "#0c4a6e", weather: "sunny"
    },
    summary: "Giữa đại dương Biển Đông, băng Mũ Rơm đến nhà hàng nổi Baratie của Zeff Chân Đỏ và gặp Sanji. Don Krieg dẫn hạm đội 50 tàu tới cướp nhà hàng, trong khi Đệ nhất kiếm sĩ Dracule Mihawk bất ngờ xuất hiện và chém gục Zoro — khơi dậy lời thề bất bại.",
    villages: [
      { id: "baratie_main", name: "Nhà Hàng Nổi Baratie", gx: 5.6, gy: 5.5, desc: "Con tàu nhà hàng hình đầu cá khổng lồ giữa biển, nuôi sống bất kỳ ai đói bụng." }
    ],
    buildings: [
      { id: "baratie_ship", name: "Nhà Hàng Biển Baratie (Đầu Cá)", type: "palace", gx: 5.5, gy: 5.0, w: 3.4, d: 2.4, h: 3.0, color: "#f1f5f9", roofColor: "#0284c7", village: "Baratie", desc: "Nhà hàng nổi nổi tiếng nhất Biển Đông với sàn chiến đấu dạng vây cá bung ra hai bên." },
      { id: "dreadnaught", name: "Soái Hạm Dreadnaught Sabre (Don Krieg)", type: "ship", gx: 9.0, gy: 3.8, w: 2.6, d: 1.5, h: 2.2, color: "#475569", roofColor: "#ca8a04", village: "Hạm Đội Krieg", desc: "Chiến hạm khổng lồ bị Mihawk chém đôi ngay trước khi vào Baratie." },
      { id: "mihawk_coffin", name: "Thuyền Quan Tài (Dracule Mihawk)", type: "ship", gx: 2.2, gy: 4.5, w: 1.5, d: 1.0, h: 1.6, color: "#1e1b4b", roofColor: "#22c55e", village: "Biển Đông", desc: "Chiếc bè nhỏ với hai ngọn nến xanh mà Đệ nhất kiếm sĩ dùng để vượt đại dương." },
      { id: "merry_baratie", name: "Tàu Going Merry", type: "ship", gx: 2.8, gy: 8.6, w: 2.0, d: 1.1, h: 1.8, color: "#f8fafc", roofColor: "#ea580c", village: "Baratie", desc: "Nơi Nami bất ngờ lái đi về hướng Arlong Park." }
    ],
    pirates: [
      { key: "sanji", name: "Vinsmoke Sanji", faction: "strawhat", role: "Đầu bếp Mũ Rơm · Đồng đội #4", bounty: "0 → 1.032B", gx: 5.2, gy: 6.8, quote: "Chủ quán Zeff! Suốt thời gian qua cảm ơn ông rất nhiều!" },
      { key: "mihawk", name: "Dracule Mihawk", faction: "warlord", role: "Thất Vũ Hải · Đệ Nhất Kiếm Sĩ", bounty: "3.59B Belly", gx: 2.8, gy: 5.6, quote: "Hãy trở nên mạnh hơn nữa, Roronoa Zoro!" },
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Lời thề không bao giờ thua nữa", bounty: "Kiếm sĩ", gx: 3.9, gy: 6.4, quote: "Vết thương sau lưng là nỗi nhục của kiếm sĩ!" },
      { key: "don_krieg", name: "Đô Đốc Don Krieg", faction: "villain", role: "Hạm đội 5.000 hải tặc", bounty: "17,000,000 Belly", gx: 8.2, gy: 5.5, quote: "Ta là bá chủ mạnh nhất Biển Đông!" }
    ]
  },
  {
    id: "arlong_park",
    order: 5,
    mapVersion: 10,
    name: "Arlong Park",
    nameVi: "Làng Cocoyasi & Arlong Park",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 69–95",
    episodes: "Tập 31–44",
    ship: "Going Merry",
    worldPos: { x: 235, y: 128 },
    bountyUpdate: "30,000,000 Belly (Lệnh truy nã đầu tiên của Luffy!)",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#4ade80", landSide: "#166534",
      sand: "#fde68a", path: "#d6b888", sky: "#0f2942", weather: "sunny"
    },
    summary: "Băng Mũ Rơm đến Đảo Conomi giải cứu Nami và Làng Cocoyasi khỏi 8 năm áp bức của băng Người Cá Arlong. Khoảnh khắc huyền thoại 'Luffy... cứu tớ với!' dẫn đến cú bước đi huyền thoại của bộ tứ Luffy–Zoro–Sanji–Usopp đánh sập hoàn toàn Arlong Park.",
    villages: [
      { id: "cocoyasi", name: "Làng Cocoyasi & Vườn Quýt Bell-mère", gx: 3.2, gy: 7.4, desc: "Quê hương Nami và Nojiko, nổi tiếng với vườn quýt bên sườn đồi và chong chóng của chú Genzo." },
      { id: "arlong_zone", name: "Pháo Đài Arlong Park", gx: 8.2, gy: 3.6, desc: "Cung điện người cá phỏng theo Sabaody Park, nơi giam cầm tuổi thơ Nami trong phòng vẽ bản đồ." }
    ],
    buildings: [
      { id: "arlong_tower", name: "Tháp Arlong Park (Phòng Bản Đồ Nami)", type: "pagoda", gx: 9.0, gy: 3.08, w: 2.5, d: 2.2, h: 4.2, color: "#fef08a", roofColor: "#dc2626", village: "Arlong Park", desc: "Tòa tháp 5 tầng bị Luffy đánh sập hoàn toàn bằng Gomu Gomu no Battle Axe." },
      { id: "bellmere_house", name: "Nhà & Vườn Quýt Bell-mère", type: "house", gx: 3.4, gy: 4.73, w: 1.7, d: 1.4, h: 1.4, color: "#ffedd5", roofColor: "#f97316", village: "Làng Cocoyasi", desc: "Ngôi nhà ngập tràn cây quýt nơi Nami và Nojiko lớn lên cùng mẹ nuôi Bell-mère." },
      { id: "cocoyasi_houses", name: "Làng Cocoyasi & Nhà Chú Genzo", type: "village_cluster", gx: 4.15, gy: 8.2, w: 2.0, d: 1.5, h: 1.3, color: "#f8fafc", roofColor: "#0ea5e9", village: "Làng Cocoyasi", desc: "Nơi dân làng kiên cường chịu thuế suốt 8 năm để bảo vệ Nami." },
      { id: "gosa_ruins", name: "Tàn Tích Làng Gosa", type: "house", gx: 9.55, gy: 8.15, w: 1.5, d: 1.2, h: 0.9, color: "#94a3b8", roofColor: "#475569", village: "Đảo Conomi", desc: "Ngôi làng bị Momoo và băng Arlong lật úp làm gương." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Đội Mũ Rơm lên đầu Nami", bounty: "30,000,000 Belly", gx: 6.2, gy: 5.6, quote: "Đương nhiên rồi!!" },
      { key: "nami", name: "Nami", faction: "strawhat", role: "Hoa tiêu chính thức Mũ Rơm", bounty: "Đồng đội #2", gx: 4.5, gy: 6.6, quote: "Luffy... cứu tớ với!" },
      { key: "arlong", name: "Arlong Cá Mập Cưa", faction: "villain", role: "Thuyền trưởng Băng Người Cá Arlong", bounty: "20,000,000 Belly", gx: 8.4, gy: 4.8, quote: "Con người chỉ là sinh vật hạ đẳng!" },
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Đánh bại Hatchan 6 kiếm", bounty: "Kiếm sĩ", gx: 6.9, gy: 4.2, quote: "Ta sẽ không ngã trước khi hoàn thành lời hứa!" },
      { key: "sanji", name: "Vinsmoke Sanji", faction: "strawhat", role: "Đánh bại Kuroobi dưới nước", bounty: "Đầu bếp", gx: 7.4, gy: 6.2, quote: "Đừng bao giờ làm phụ nữ khóc!" }
    ]
  },
  {
    id: "loguetown",
    order: 6,
    name: "Loguetown",
    nameVi: "Thị Trấn Khởi Đầu & Kết Thúc",
    sagaId: "east_blue",
    sea: "East Blue",
    chapters: "Chap 96–100",
    episodes: "Tập 45–53",
    ship: "Going Merry",
    worldPos: { x: 278, y: 158 },
    bountyUpdate: "Sẵn sàng tiến vào Đại Hải Trình (Grand Line)",
    theme: {
      water: "#0f172a", waterLight: "#1e3a8a", land: "#cbd5e1", landSide: "#475569",
      sand: "#94a3b8", path: "#e2e8f0", sky: "#0f172a", weather: "storm"
    },
    summary: "Hòn đảo cuối cùng của Biển Đông — nơi Vua Hải Tặc Gol D. Roger sinh ra và bị hành quyết. Zoro nhận hai thanh kiếm mới (Sandai Kitetsu & Yubashiri), Luffy mỉm cười trên đài hành quyết trước tia sét định mệnh, và Monkey D. Dragon lần đầu xuất hiện cứu con trai khỏi Đại tá Smoker.",
    villages: [
      { id: "logue_plaza", name: "Quảng Trường Hành Quyết Roger", gx: 5.6, gy: 4.6, desc: "Biểu tượng lịch sử nơi mở ra Thời Đại Hải Tặc Vĩ Đại." },
      { id: "logue_market", name: "Phố Mua Sắm & Tiệm Kiếm Ipponmatsu", gx: 3.2, gy: 7.2, desc: "Khu thương mại sầm uất chuẩn bị tiếp tế cho hải tặc vào Grand Line." }
    ],
    buildings: [
      { id: "execution_platform", name: "Đài Hành Quyết Gol D. Roger", type: "tower", gx: 5.6, gy: 4.2, w: 1.8, d: 1.8, h: 3.8, color: "#78350f", roofColor: "#fbbf24", village: "Quảng Trường Trung Tâm", desc: "Nơi Luffy mỉm cười 'Xin lỗi nhé, tớ chết rồi!' ngay trước khi sét đánh xuống cứu cậu." },
      { id: "sword_shop", name: "Tiệm Vũ Khí Ipponmatsu", type: "house", gx: 3.0, gy: 6.8, w: 1.6, d: 1.4, h: 1.5, color: "#e2e8f0", roofColor: "#334155", village: "Phố Thương Mại", desc: "Nơi Zoro tung thanh ma kiếm Sandai Kitetsu lên trời thử vận may với cánh tay." },
      { id: "marine_hq_logue", name: "Đồn Hải Quân Loguetown (Smoker)", type: "castle", gx: 8.6, gy: 4.8, w: 2.0, d: 1.8, h: 2.6, color: "#f1f5f9", roofColor: "#1d4ed8", village: "Đồn Hải Quân", desc: "Nơi Smoker thề không để tên hải tặc nào thoát khỏi Loguetown." },
      { id: "gold_roger_bar", name: "Quán Rượu Gold Roger", type: "bar", gx: 7.6, gy: 7.8, w: 1.5, d: 1.3, h: 1.4, color: "#fde68a", roofColor: "#92400e", village: "Phố Cổ", desc: "Quán rượu cổ giữ ký ức về Vua Hải Tặc." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Mỉm cười trên đài hành quyết", bounty: "30,000,000 Belly", gx: 5.5, gy: 5.6, quote: "Xin lỗi mọi người, tớ chết rồi! Shishishi!" },
      { key: "dragon", name: "Monkey D. Dragon", faction: "ally", role: "Tổng Tư Lệnh Quân Cách Mạng", bounty: "Tội phạm nguy hiểm nhất", gx: 4.4, gy: 4.0, quote: "Hải tặc à? Cũng tốt thôi!" },
      { key: "smoker", name: "Smoker Thợ Săn Trắng", faction: "marine", role: "Đại tá Hải quân (Moku Moku)", bounty: "Hải quân", gx: 8.0, gy: 6.2, quote: "Mũ Rơm, ta sẽ đuổi theo ngươi đến tận Grand Line!" },
      { key: "roger", name: "Gol D. Roger (Ký Ức)", faction: "yonko", role: "Vua Hải Tặc", bounty: "5,564,800,000 Belly", gx: 6.4, gy: 3.4, quote: "Kho báu của ta ư? Muốn thì cứ ra biển mà tìm!" }
    ]
  },

  // ==================== 2. ALABASTA SAGA ====================
  {
    id: "reverse_mountain",
    order: 7,
    name: "Reverse Mountain",
    nameVi: "Núi Đảo Ngược & Mũi Sinh Đôi",
    sagaId: "alabasta",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 101–105",
    episodes: "Tập 61–63",
    ship: "Going Merry",
    worldPos: { x: 318, y: 215 },
    bountyUpdate: "Chính thức bước vào Đại Hải Trình (Grand Line)",
    theme: {
      water: "#0369a1", waterLight: "#38bdf8", land: "#b91c1c", landSide: "#7f1d1d",
      sand: "#fca5a5", path: "#0ea5e9", sky: "#0f2942", weather: "storm"
    },
    summary: "Băng Mũ Rơm vượt dòng nước chảy ngược lên đỉnh Red Line để tiến vào Grand Line, gặp chú cá voi khổng lồ Laboon và bác sĩ Crocus (cựu thuyền viên băng Roger) tại Mũi Sinh Đôi, nhận chiếc Log Pose đầu tiên và lời hứa tái ngộ Laboon.",
    villages: [
      { id: "twin_cape", name: "Ngọn Hải Đăng Mũi Sinh Đôi", gx: 5.5, gy: 6.5, desc: "Cửa ngõ chính thức vào Grand Line nơi Crocus chăm sóc Laboon suốt 50 năm." }
    ],
    buildings: [
      { id: "red_line_peak", name: "Đỉnh Núi Reverse Mountain (Red Line)", type: "tower", gx: 5.5, gy: 2.5, w: 3.0, d: 2.5, h: 4.5, color: "#b91c1c", roofColor: "#38bdf8", village: "Red Line", desc: "Điểm giao hội của 4 đại dương đổ nước ngược lên đỉnh rồi trượt xuống Grand Line." },
      { id: "twin_lighthouse", name: "Hải Đăng Mũi Sinh Đôi (Crocus)", type: "windmill", gx: 3.2, gy: 6.8, w: 1.4, d: 1.4, h: 3.6, color: "#f8fafc", roofColor: "#dc2626", village: "Mũi Sinh Đôi", desc: "Ngọn hải đăng trắng sọc đỏ của bác sĩ Crocus." },
      { id: "laboon_bay", name: "Vịnh Cá Voi Laboon", type: "dome", gx: 7.4, gy: 7.2, w: 2.4, d: 2.0, h: 1.8, color: "#334155", roofColor: "#64748b", village: "Mũi Sinh Đôi", desc: "Chú cá voi đảo khổng lồ mang biểu tượng Mũ Rơm do Luffy vẽ lên đầu." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Lời hứa với Laboon", bounty: "30,000,000 Belly", gx: 6.0, gy: 7.4, quote: "Chúng ta vẫn chưa đấu xong đâu Laboon! Đợi tớ quay lại!" },
      { key: "crocus", name: "Crocus", faction: "ally", role: "Cựu Bác sĩ Băng Roger", bounty: "Huyền thoại", gx: 4.2, gy: 7.5, quote: "Liệu chúng có phải là những hải tặc mà Roger đang chờ đợi?" },
      { key: "vivi", name: "Nefertari Vivi (Miss Wednesday)", faction: "ally", role: "Công chúa Alabasta nằm vùng", bounty: "Đồng đội danh dự", gx: 8.2, gy: 5.4, quote: "Cứu đất nước của tôi với!" }
    ]
  },
  {
    id: "whisky_peak",
    order: 8,
    name: "Whisky Peak",
    nameVi: "Đảo Xương Rồng Whisky Peak",
    sagaId: "alabasta",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 106–114",
    episodes: "Tập 64–67",
    ship: "Going Merry",
    worldPos: { x: 355, y: 245 },
    bountyUpdate: "Lộ diện Baroque Works & Thất Vũ Hải Crocodile",
    theme: {
      water: "#0f172a", waterLight: "#1e3a8a", land: "#d97706", landSide: "#78350f",
      sand: "#fde68a", path: "#b45309", sky: "#090d16", weather: "spooky"
    },
    summary: "Thị trấn chào đón hải tặc nhiệt tình nhất Grand Line hóa ra là sào huyệt của 100 thợ săn tiền thưởng Baroque Works. Zoro một mình hạ gục cả 100 tên trong đêm trăng, phát hiện thân phận thật của Công chúa Vivi và lần đầu chạm mặt Miss All Sunday (Nico Robin).",
    villages: [
      { id: "whisky_town", name: "Thị Trấn Đón Tiếp Whisky Peak", gx: 5.5, gy: 6.0, desc: "Ẩn dưới những ngọn núi hình xương rồng khổng lồ mà gai chính là bia mộ hải tặc." }
    ],
    buildings: [
      { id: "cactus_rock", name: "Núi Đá Xương Rồng (Bia Mộ Hải Tặc)", type: "tower", gx: 3.4, gy: 3.0, w: 2.0, d: 2.0, h: 4.2, color: "#15803d", roofColor: "#166534", village: "Whisky Peak", desc: "Ngọn núi xương rồng khổng lồ đầy bia mộ trên đỉnh." },
      { id: "banquet_hall", name: "Hội Trường Tiệc Rượu (Igaram)", type: "bar", gx: 6.2, gy: 5.5, w: 2.2, d: 1.8, h: 1.8, color: "#fef3c7", roofColor: "#b45309", village: "Thị Trấn Whisky", desc: "Nơi băng Mũ Rơm dự tiệc và Zoro thức trắng hạ 100 thợ săn." },
      { id: "whisky_houses", name: "Khu Nhà Thợ Săn Baroque Works", type: "village_cluster", gx: 8.2, gy: 7.4, w: 1.8, d: 1.5, h: 1.3, color: "#fed7aa", roofColor: "#92400e", village: "Thị Trấn Whisky", desc: "Các mái nhà nơi Zoro giao chiến với Mr. 8, Miss Monday và Mr. 5." }
    ],
    pirates: [
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Một mình hạ 100 thợ săn tiền thưởng", bounty: "Thợ săn hải tặc", gx: 5.5, gy: 6.4, quote: "Tỉnh rượu rồi, lên hết đi!" },
      { key: "robin", name: "Nico Robin (Miss All Sunday)", faction: "villain", role: "Phó Chủ tịch Baroque Works", bounty: "79,000,000 Belly", gx: 3.8, gy: 8.2, quote: "Cầm lấy Eternal Pose tới Đảo Hư Vô đi." },
      { key: "vivi", name: "Nefertari Vivi", faction: "ally", role: "Công chúa Vương quốc Alabasta", bounty: "Đồng minh", gx: 7.4, gy: 6.0, quote: "Kẻ đứng sau Baroque Works là Thất Vũ Hải Crocodile!" }
    ]
  },
  {
    id: "little_garden",
    order: 9,
    name: "Little Garden",
    nameVi: "Đảo Tiền Sử Little Garden (Dorry & Brogy)",
    sagaId: "alabasta",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 115–129",
    episodes: "Tập 70–77",
    ship: "Going Merry",
    worldPos: { x: 392, y: 210 },
    bountyUpdate: "Khởi nguồn ước mơ đến Elbaf của Usopp!",
    theme: {
      water: "#0369a1", waterLight: "#0ea5e9", land: "#22c55e", landSide: "#14532d",
      sand: "#fde047", path: "#854d0e", sky: "#0f2942", weather: "sunny"
    },
    summary: "Hòn đảo kỷ Jura đầy khủng long nơi hai chiến binh Khổng Lồ của Elbaf — Dorry và Brogy — đã quyết đấu danh dự suốt 100 năm! Sanji lừa thành công Crocodile bằng biệt danh 'Mr. Prince', và hai người khổng lồ tung đòn Hakoku Sovereignty mở đường cho băng Mũ Rơm.",
    villages: [
      { id: "giant_valley", name: "Thung Lũng Quyết Đấu 100 Năm", gx: 5.6, gy: 5.6, desc: "Nơi Dorry và Brogy chiến đấu mỗi khi núi lửa phun trào." }
    ],
    buildings: [
      { id: "volcano_lg", name: "Núi Lửa Báo Hiệu Quyết Đấu", type: "tower", gx: 5.6, gy: 2.6, w: 2.6, d: 2.4, h: 4.3, color: "#78350f", roofColor: "#ef4444", village: "Little Garden", desc: "Mỗi khi núi lửa phun là hiệu lệnh bắt đầu trận quyết đấu thứ 73.467 của Dorry & Brogy." },
      { id: "wax_house", name: "Tượng Sáp Khổng Lồ Mr. 3 (Candle Service)", type: "tower", gx: 8.2, gy: 6.0, w: 1.8, d: 1.8, h: 3.0, color: "#fefce8", roofColor: "#facc15", village: "Rừng Sáp", desc: "Bánh kem sáp khổng lồ nơi Zoro, Nami và Vivi suýt hóa tượng sáp." },
      { id: "mr3_hideout", name: "Ngôi Nhà Sáp Ẩn Nấp (Mr. Prince)", type: "house", gx: 2.8, gy: 7.4, w: 1.5, d: 1.3, h: 1.4, color: "#f8fafc", roofColor: "#60a5fa", village: "Rừng Rậm", desc: "Nơi Sanji nghe điện thoại Den Den Mushi của Crocodile và đoạt Eternal Pose Alabasta." }
    ],
    pirates: [
      { key: "dorry", name: "Dorry Quỷ Xanh", faction: "giant", role: "Đồng Thuyền trưởng Băng Khổng Lồ Elbaf", bounty: "100M → 1.8B Belly", gx: 4.0, gy: 5.5, quote: "Elbaf là quê hương của những chiến binh dũng mãnh nhất!" },
      { key: "brogy", name: "Brogy Quỷ Đỏ", faction: "giant", role: "Đồng Thuyền trưởng Băng Khổng Lồ Elbaf", bounty: "100M → 1.8B Belly", gx: 7.0, gy: 5.5, quote: "Gahahaha! Vinh quang của chiến binh Elbaf là bất diệt!" },
      { key: "usopp", name: "Usopp", faction: "strawhat", role: "Ngưỡng mộ chiến binh Elbaf", bounty: "Xạ thủ", gx: 5.2, gy: 7.2, quote: "Một ngày nào đó tôi nhất định sẽ đến Elbaf!" },
      { key: "mr3", name: "Galdino (Mr. 3)", faction: "villain", role: "Đặc vụ Baroque Works (Doru Doru)", bounty: "24,000,000 Belly", gx: 8.4, gy: 7.5, quote: "Nghệ thuật tượng sáp tối thượng!" }
    ]
  },
  {
    id: "drum_island",
    order: 10,
    name: "Drum Island",
    nameVi: "Đảo Mùa Đông Drum (Chopper)",
    sagaId: "alabasta",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 130–154",
    episodes: "Tập 78–91",
    ship: "Going Merry",
    worldPos: { x: 432, y: 248 },
    bountyUpdate: "Chiêu mộ Bác sĩ Tony Tony Chopper · Hoa Anh Đào Hiriluk",
    theme: {
      water: "#0c4a6e", waterLight: "#38bdf8", land: "#f1f5f9", landSide: "#94a3b8",
      sand: "#e2e8f0", path: "#cbd5e1", sky: "#1e293b", weather: "snow"
    },
    summary: "Nami sốt nặng buộc cả băng phải lên Đảo Mùa Đông tìm bác sĩ. Luffy tay trần leo vách núi băng dựng đứng 5.000m để cõng Nami và Sanji lên Lâu đài Drum. Sau khi đánh bay tên bạo chúa Wapol, hoa anh đào hồng của bác sĩ Hiriluk nở rộ khắp bầu trời tuyết khi Chopper chính thức gia nhập băng.",
    villages: [
      { id: "bighorn", name: "Làng Bighorn (Cảng Tuyết)", gx: 3.4, gy: 8.0, desc: "Ngôi làng ven biển đầy tuyết nơi Dalton tiếp đón nhóm Luffy." },
      { id: "drum_rockies", name: "Đỉnh Núi Drum & Lâu Đài Kureha", gx: 6.2, gy: 3.2, desc: "Ngọn núi hình trụ cao 5.000m nơi Bác sĩ Kureha và Chopper sinh sống." }
    ],
    buildings: [
      { id: "drum_castle", name: "Lâu Đài Drum (Cờ Hải Tặc Hiriluk)", type: "castle", gx: 6.2, gy: 2.8, w: 2.4, d: 2.2, h: 4.4, color: "#cbd5e1", roofColor: "#ec4899", village: "Đỉnh Núi Drum", desc: "Lâu đài tuyết trên đỉnh núi cao nơi Luffy giữ chặt lá cờ đầu lâu hoa anh đào của Hiriluk." },
      { id: "bighorn_village", name: "Làng Bighorn (Nhà Dalton)", type: "village_cluster", gx: 3.2, gy: 7.4, w: 2.0, d: 1.5, h: 1.3, color: "#e2e8f0", roofColor: "#3b82f6", village: "Làng Bighorn", desc: "Những ngôi nhà mái vòm chống tuyết đặc trưng của Vương quốc Sakura." },
      { id: "cocoa_weed", name: "Thị Trấn Cocoa Weed & Gyasta", type: "house", gx: 8.4, gy: 7.2, w: 1.6, d: 1.3, h: 1.3, color: "#f8fafc", roofColor: "#0284c7", village: "Vương Quốc Sakura", desc: "Khu dân cư bên bờ biển mùa đông." }
    ],
    pirates: [
      { key: "chopper", name: "Tony Tony Chopper", faction: "strawhat", role: "Bác sĩ Mũ Rơm · Đồng đội #5", bounty: "50 → 1,000 Belly", gx: 5.5, gy: 4.8, quote: "Câm mồm đi đồ ngốc, ra biển thôi!!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Bảo vệ lá cờ Hiriluk", bounty: "30,000,000 Belly", gx: 7.2, gy: 4.4, quote: "Lá cờ đầu lâu này không bao giờ gãy đâu!" },
      { key: "kureha", name: "Bác sĩ Kureha", faction: "ally", role: "Bác sĩ 141 tuổi · Ý chí D.", bounty: "Đồng minh", gx: 4.6, gy: 3.8, quote: "Con tuần lộc ngốc nghếch, hãy đi đi!" },
      { key: "wapol", name: "Wapol", faction: "villain", role: "Cựu Vua độc tài (Baku Baku)", bounty: "Boss Arc", gx: 8.0, gy: 5.8, quote: "Lâu đài này là của ta!" }
    ]
  },
  {
    id: "alabasta",
    order: 11,
    name: "Alabasta",
    nameVi: "Vương Quốc Sa Mạc Alabasta",
    sagaId: "alabasta",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 155–217",
    episodes: "Tập 92–130",
    ship: "Going Merry",
    worldPos: { x: 472, y: 205 },
    bountyUpdate: "Luffy 100M Belly · Zoro 60M · Nico Robin gia nhập!",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#f59e0b", landSide: "#b45309",
      sand: "#fde68a", path: "#d97706", sky: "#451a03", weather: "desert"
    },
    summary: "Băng Mũ Rơm vượt sa mạc Sandy rộng lớn qua Nanohana, Yuba, Rainbase đến kinh đô Alubarna để ngăn cuộc nội chiến do Thất Vũ Hải Crocodile dàn dựng. Luffy đánh bại Crocodile dưới hầm mộ Poneglyph, chấm dứt hạn hán, chia tay Vivi bằng dấu X trên cánh tay và chào đón Nico Robin gia nhập băng.",
    villages: [
      { id: "nanohana", name: "Thành Phố Cảng Nanohana", gx: 2.7, gy: 8.6, desc: "Nơi Luffy bất ngờ hội ngộ anh trai Portgas D. Ace giữa quán ăn." },
      { id: "yuba", name: "Ốc Đảo Yuba (Ông Toto)", gx: 2.3, gy: 5.1, desc: "Ốc đảo bị bão cát vùi lấp vì bột tạo mưa Dance Powder." },
      { id: "rainbase", name: "Thành Phố Sòng Bạc Rainbase", gx: 6.1, gy: 2.3, desc: "Sào huyệt sòng bạc Rain Dinners kim tự tháp cá sấu của Crocodile." },
      { id: "alubarna", name: "Kinh Đô Alubarna & Lăng Mộ Hoàng Gia", gx: 7.4, gy: 5.6, desc: "Thủ đô cổ kính trên cao nguyên đá, chiến trường quyết định với Baroque Works." }
    ],
    buildings: [
      { id: "alubarna_palace", name: "Hoàng Cung Alubarna", type: "palace", gx: 7.2, gy: 4.9, w: 3.0, d: 2.4, h: 3.8, color: "#fef3c7", roofColor: "#0284c7", village: "Kinh Đô Alubarna", desc: "Cung điện vương triều Nefertari lưu giữ Poneglyph về Vũ Khí Cổ Đại Pluton." },
      { id: "clock_tower", name: "Tháp Đồng Hồ Quảng Trường Alubarna", type: "tower", gx: 7.9, gy: 3.7, w: 1.4, d: 1.4, h: 3.8, color: "#fde68a", roofColor: "#b45309", village: "Kinh Đô Alubarna", desc: "Nơi Pell Chim Ưng bay vút lên trời ôm quả bom cứu cả kinh đô." },
      { id: "rain_dinners", name: "Sòng Bạc Rain Dinners (Kim Tự Tháp Cá Sấu)", type: "dome", gx: 6.1, gy: 1.7, w: 2.2, d: 2.0, h: 2.8, color: "#fbbf24", roofColor: "#15803d", village: "Rainbase", desc: "Sòng bạc kim tự tháp cá sấu vàng xa hoa có tầng hầm lồng đá biển giam nhóm Luffy và Smoker." },
      { id: "yuba_oasis", name: "Làng Ốc Đảo Yuba", type: "village_cluster", gx: 2.3, gy: 4.5, w: 1.8, d: 1.5, h: 1.2, color: "#fed7aa", roofColor: "#92400e", village: "Ốc Đảo Yuba", desc: "Nơi ông Toto miệt mài đào giếng giữa sa mạc." },
      { id: "nanohana_port", name: "Phố Cảng Nanohana", type: "house", gx: 2.7, gy: 8.1, w: 1.8, d: 1.4, h: 1.5, color: "#ffedd5", roofColor: "#0ea5e9", village: "Nanohana", desc: "Thành phố nước hoa bên cửa sông Sandora." }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Hạ gục Thất Vũ Hải đầu tiên", bounty: "100,000,000 Belly", gx: 7.1, gy: 5.5, quote: "Ta sẽ vượt qua ngươi, Crocodile!!" },
      { key: "crocodile", name: "Sir Crocodile (Mr. 0)", faction: "warlord", role: "Thất Vũ Hải · Chủ Sòng Bạc Rain Dinners", bounty: "81M → 1.965B Belly", gx: 6.1, gy: 2.2, quote: "Kẻ yếu không có quyền chọn cách chết!" },
      { key: "vivi", name: "Công Chúa Nefertari D. Vivi", faction: "ally", role: "Công Chúa Alabasta · Đồng Đội Danh Dự", bounty: "Hoàng Gia Nefertari", gx: 7.4, gy: 4.9, quote: "Nếu gặp lại nhau, các cậu vẫn gọi tớ là đồng đội chứ?!" },
      { key: "ace", name: "Portgas D. Ace", faction: "yonko", role: "Đội trưởng Đội 2 · Hội ngộ tại Nanohana", bounty: "550,000,000 Belly", gx: 2.8, gy: 7.8, quote: "Hãy chăm sóc thằng em rắc rối của anh nhé!" },
      { key: "robin", name: "Nico Robin", faction: "strawhat", role: "Nhà Khảo Cổ · Đọc Poneglyph Lăng Mộ", bounty: "79M → 930M Belly", gx: 6.7, gy: 4.8, quote: "Cậu đã cứu tôi, giờ cậu phải chịu trách nhiệm!" },
      { key: "smoker", name: "Đại Tá Smoker", faction: "marine", role: "Truy đuổi Luffy tại Nanohana & Rainbase", bounty: "Hải Quân", gx: 3.3, gy: 8.3, quote: "Mũ Rơm, ta sẽ đuổi theo ngươi tới tận cùng!" },
      { key: "mr2", name: "Bentham (Mr. 2 Bon Clay)", faction: "ally", role: "Tình bạn Okama bất diệt", bounty: "32,000,000 Belly", gx: 4.5, gy: 7.5, quote: "Tình bạn không tính bằng thời gian gặp nhau!" }
    ]
  },

  // ==================== 3. SKY ISLAND SAGA ====================
  {
    id: "jaya",
    order: 12,
    name: "Jaya (Mock Town)",
    nameVi: "Đảo Jaya & Thị Trấn Mock Town",
    sagaId: "sky_island",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 218–236",
    episodes: "Tập 144–152",
    ship: "Going Merry (Bay lên trời)",
    worldPos: { x: 510, y: 175 },
    bountyUpdate: "Luffy hạ Bellamy 1 đấm · Lần đầu gặp Râu Đen",
    theme: {
      water: "#0369a1", waterLight: "#38bdf8", land: "#84cc16", landSide: "#3f6212",
      sand: "#fde68a", path: "#a16207", sky: "#0f2942", weather: "sunny"
    },
    summary: "Chiếc Log Pose bất ngờ chỉ thẳng lên bầu trời! Tại thị trấn hải tặc hỗn loạn Mock Town, Luffy lần đầu gặp Marshall D. Teach (Râu Đen) với câu nói bất hủ 'Giấc mơ của con người sẽ không bao giờ kết thúc!', hạ Bellamy bằng đúng một cú đấm và cùng Liên minh Khỉ Đỉnh Cao cưỡi dòng hải lưu Knock Up Stream bay lên Đảo Trên Trời.",
    villages: [
      { id: "mock_town", name: "Thị Trấn Hải Tặc Mock Town", gx: 3.4, gy: 6.4, desc: "Thị trấn vô pháp luật đầy hải tặc chế nhạo giấc mơ Đảo Trên Trời." },
      { id: "cricket_cape", name: "Mũi Đất Mont Blanc Cricket", gx: 8.2, gy: 4.8, desc: "Ngôi nhà nửa mảnh của hậu duệ Noland, nơi nâng cấp Going Merry thành dạng 'gà bay'." }
    ],
    buildings: [
      { id: "tropical_hotel", name: "Khách Sạn & Quán Rượu Mock Town", type: "bar", gx: 3.4, gy: 5.8, w: 2.0, d: 1.6, h: 2.0, color: "#fef3c7", roofColor: "#dc2626", village: "Mock Town", desc: "Nơi Luffy và Râu Đen cãi nhau về bánh cherry ngon hay dở." },
      { id: "cricket_house", name: "Nhà Cắt Đôi Mont Blanc Cricket", type: "house", gx: 8.2, gy: 4.4, w: 1.8, d: 1.4, h: 1.8, color: "#f8fafc", roofColor: "#2563eb", village: "Mũi Cricket", desc: "Ngôi nhà bị cắt đôi như biểu tượng một nửa Jaya đã bay lên trời 400 năm trước." },
      { id: "mock_village", name: "Khu Phố Cảng Mock Town", type: "village_cluster", gx: 4.6, gy: 8.2, w: 2.0, d: 1.5, h: 1.3, color: "#fed7aa", roofColor: "#92400e", village: "Mock Town", desc: "Nơi tụ tập của hàng chục băng hải tặc Biển Xanh." },
      { id: "knock_up", name: "Cột Nước Knock Up Stream", type: "tower", gx: 8.6, gy: 8.4, w: 1.8, d: 1.8, h: 4.4, color: "#38bdf8", roofColor: "#e0f2fe", village: "Vùng Biển Jaya", desc: "Cột hải lưu khổng lồ bắn thẳng lên độ cao 10.000 mét tới Biển Trắng." }
    ],
    pirates: [
      { key: "blackbeard", name: "Marshall D. Teach (Râu Đen)", faction: "yonko", role: "Thuyền trưởng Băng Râu Đen", bounty: "0 → 3.996B Belly", gx: 4.6, gy: 5.6, quote: "Giấc mơ của con người sẽ không bao giờ kết thúc!!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Một đấm hạ Bellamy 55M", bounty: "100,000,000 Belly", gx: 3.4, gy: 7.4, quote: "Cả bọn, chúng ta lên Đảo Trên Trời thôi!" },
      { key: "bellamy", name: "Bellamy Linh Cẩu", faction: "villain", role: "Thuyền trưởng Băng Bellamy", bounty: "55,000,000 Belly", gx: 5.8, gy: 7.4, quote: "Thời đại của những kẻ mơ mộng đã hết rồi!" },
      { key: "cricket", name: "Mont Blanc Cricket", faction: "ally", role: "Liên Minh Khỉ Đỉnh Cao", bounty: "25,000,000 Belly", gx: 7.6, gy: 5.6, quote: "Thành phố Vàng chắc chắn ở trên kia!" }
    ]
  },
  {
    id: "skypiea",
    order: 13,
    name: "Skypiea",
    nameVi: "Đảo Trên Trời Skypiea & Shandora",
    sagaId: "sky_island",
    sea: "Grand Line (Sky Sea)",
    chapters: "Chap 237–302",
    episodes: "Tập 153–195",
    ship: "Going Merry",
    worldPos: { x: 528, y: 112 },
    bountyUpdate: "Đánh bại 'Thần' Enel · Rung Chuông Vàng Shandora",
    theme: {
      water: "#bae6fd", waterLight: "#f0f9ff", land: "#e0f2fe", landSide: "#7dd3fc",
      sand: "#fef08a", path: "#4ade80", sky: "#0284c7", weather: "clouds"
    },
    mapVersion: 12,
    summary: "Từ Cổng Trời, băng Mũ Rơm theo sông mây lên Đảo Thiên Thần. Qua bốn cánh cổng thử thách là Upper Yard, phần đất của Jaya bị đẩy lên trời 400 năm trước. Dưới chân Giant Jack là Shandora. Gần ngọn cây, Chuông Vàng nằm trên một đám mây riêng.",
    villages: [
      { id: "angel_island", name: "Đảo Thiên Thần", gx: 10.40, gy: 9.91, desc: "Từ bãi biển Angel qua phố Lovely đến bến thuyền." },
      { id: "shandia_village", name: "Làng Shandia", gx: 0.50, gy: 3.68, desc: "Nơi người Shandia sinh sống trên mây sau khi rời quê hương." },
      { id: "upper_yard", name: "Upper Yard", gx: 1.46, gy: 8.46, desc: "Khu rừng, tế đàn và lối vào bốn thử thách." },
      { id: "sky_sea", name: "Biển mây", gx: 0.50, gy: 10.20, desc: "Từ Biển Trắng qua Cổng Trời tới tầng biển trên cao." }
    ],
    buildings: [
      { id: "giant_jack", name: "Cây đậu khổng lồ Giant Jack", village: "Upper Yard", type: "tree", gx: 4.69, gy: 4.55,
        desc: "Cây đậu xuyên qua tàn tích Shandora và các tầng mây. Từ gốc cây có thể lần theo thân xoắn lên những phế tích phía trên.", links: ["shandora_ruins", "upper_ruins", "god_shrine", "golden_belfry"] },
      { id: "ark_maxim", name: "Phi thuyền Ark Maxim", village: "Bầu trời Skypiea", type: "ship", gx: 1.60, gy: 1.22,
        desc: "Con tàu bay do Enel vận hành bằng điện. Sanji và Usopp lên tàu tìm cách cứu Nami.", links: ["god_shrine", "golden_belfry"] },
      { id: "angel_village", name: "Đảo Thiên Thần · Làng Mây", village: "Đảo Thiên Thần", type: "village_cluster", gx: 10.40, gy: 9.91,
        desc: "Những ngôi nhà mái vòm được dựng trên mây đảo. Từ khu dân cư, Conis dẫn nhóm Luffy đi qua phố chợ tới bến thuyền.", links: ["angel_beach", "conis_house", "lovely_street", "angel_dock"] },
      { id: "shandia_huts", name: "Làng Shandia ẩn trong mây", village: "Làng Shandia", type: "village_cluster", gx: 0.50, gy: 3.68,
        desc: "Các chiến binh Shandia sống trên một đảo mây tách biệt sau khi mất quê hương ở Upper Yard.", links: ["upper_yard_land", "shandora_ruins"] },
      { id: "shandora_ruins", name: "Phế tích thành phố vàng Shandora", village: "Upper Yard", type: "palace", gx: 3.25, gy: 6.00,
        desc: "Dưới chân Giant Jack là phần chính của Shandora, nơi Robin tìm thấy dấu vết dẫn đến văn tự trên tháp chuông. Hồ sơ tại đây bao gồm cả Kalgara và Noland trong hồi tưởng 400 năm trước.", links: ["shandora_chamber", "upper_ruins", "giant_jack", "golden_belfry"] },
      { id: "golden_belfry", name: "Tháp Chuông Vàng Shandora", village: "Trên tầng mây", type: "bell", gx: 7.38, gy: 0.64,
        desc: "Tháp chuông nằm trên một đám mây riêng gần ngọn Giant Jack. Tiếng chuông vọng xuống Jaya, báo cho Cricket biết thành phố vàng vẫn tồn tại. Roger và Oden từng tới đây trong chuyến đi trước đó nhiều năm.", links: ["giant_jack", "shandora_chamber"] },
      { id: "god_shrine", name: "Điện thờ của Enel", village: "Upper Yard", type: "palace", gx: 8.39, gy: 2.67,
        desc: "Dinh thự của người cai quản Skypiea nằm trên tầng mây phía trên các phế tích. Enel theo dõi cuộc sinh tồn từ đây.", links: ["upper_ruins", "ark_maxim", "giant_jack"] },
      { id: "ordeal_gate", name: "Cổng bốn thử thách", village: "Upper Yard", type: "gate", gx: 8.27, gy: 7.74,
        desc: "Từ trái sang phải là các cửa Đầm lầy, Sắt, Dây và Bóng. Luffy, Sanji và Usopp chọn cửa Bóng để tới tế đàn.", links: ["ordeal_swamp", "ordeal_iron", "ordeal_string", "ordeal_balls"] },
      { id: "sacrifice_altar", name: "Tế đàn hiến sinh", village: "Đông bắc Upper Yard", type: "temple", gx: 9.51, gy: 4.26,
        desc: "Tàu Going Merry bị đưa lên đỉnh tế đàn giữa hồ. Chopper ở lại giữ tàu trong khi các bạn thám hiểm khu rừng.", links: ["sky_camp", "upper_yard_land"] },
      { id: "gan_fall_home", name: "Nhà Gan Fall và vườn bí", village: "Đảo mây biệt lập", type: "house", gx: 11.50, gy: 2.96,
        desc: "Sau khi mất ngôi, Gan Fall sống cùng Pierre và trồng bí ngô trên một đảo mây nhỏ.", links: ["gan_fall_stable", "white_white_sea"] },
      { id: "heavens_gate", name: "Cổng Trời · Heaven’s Gate", village: "Biển Trắng", type: "gate", gx: 0.50, gy: 10.20,
        desc: "Amazon trông coi cửa ngõ lên Skypiea. Sau khi đi qua cổng, tàu được tôm tốc hành đưa ngược dòng mây.", links: ["sky_white_sea", "milky_road", "white_white_sea", "cloud_end"] },
      { id: "upper_yard_land", name: "Rừng Upper Yard", village: "Upper Yard", type: "forest", gx: 1.46, gy: 8.46,
        desc: "Mảnh đất từng thuộc Jaya được dòng hải lưu Knock Up Stream đẩy lên trời. Rừng rậm và những dòng sông mây chia cắt các lối vào.", links: ["ordeal_gate", "sacrifice_altar", "sky_camp"] },
    ],
    subLocations: [
      { id: "sky_white_sea", name: "Biển Trắng · White Sea", village: "Đường lên Skypiea",
        desc: "Sau khi vượt dòng hải lưu, Going Merry tới biển mây ở độ cao khoảng 7.000 mét. Tại đây thủy thủ đoàn gặp Gan Fall và Pierre.", links: ["heavens_gate"] },
      { id: "milky_road", name: "Sông mây · Milky Road", village: "Đường lên Skypiea",
        desc: "Tôm tốc hành đưa thuyền đi dọc dòng mây cuộn lên tầng biển phía trên. Một tuyến sông mây khác nối Đảo Thiên Thần với Upper Yard.", links: ["heavens_gate", "white_white_sea"] },
      { id: "white_white_sea", name: "Biển Trắng Trắng · White-White Sea", village: "Skypiea",
        desc: "Ở độ cao khoảng 10.000 mét, những đảo mây nằm giữa các dòng hải lưu trên trời. Băng Mũ Rơm đặt chân lên bãi biển Angel.", links: ["angel_beach", "gan_fall_home", "cloud_end"] },
      { id: "angel_beach", name: "Bãi biển Angel", village: "Đảo Thiên Thần",
        desc: "Băng Mũ Rơm gặp Conis và cáo mây Su trên bãi biển. Pagaya trở về sau chuyến đánh cá trên chiếc Waver.", links: ["conis_house", "lovely_street"] },
      { id: "conis_house", name: "Nhà Conis và Pagaya", village: "Đảo Thiên Thần",
        desc: "Trong nhà của hai cha con, nhóm bạn tìm hiểu cách người dân dùng các loại vỏ Dial trong sinh hoạt hằng ngày.", links: ["angel_village", "lovely_street"] },
      { id: "lovely_street", name: "Phố Lovely", village: "Đảo Thiên Thần",
        desc: "Conis đưa Luffy, Usopp và Sanji qua phố tới bến thuyền. Người dân né tránh họ sau khi họ bị quy tội.", links: ["angel_dock", "angel_village"] },
      { id: "angel_dock", name: "Bến thuyền Đảo Thiên Thần", village: "Đảo Thiên Thần",
        desc: "Tại bến, Conis tiết lộ nguy hiểm phía trước. Ba người bạn lên thuyền Karasumaru để đi cứu nhóm trên Going Merry.", links: ["ordeal_gate", "lovely_street"] },
      { id: "upper_ruins", name: "Phế tích tầng trên", village: "Upper Yard",
        desc: "Những phần cao của công trình cổ nằm trên mây, giữa thành phố Shandora và điện thờ của Enel.", links: ["ordeal_iron", "god_shrine", "shandora_ruins"] },
      { id: "shandora_chamber", name: "Phòng văn tự cổ Shandora", village: "Shandora",
        desc: "Bản khắc ở khu phế tích hướng Robin tới phiến đá bên Chuông Vàng. Hai văn bản nằm ở hai vị trí khác nhau. Kalgara và Noland thuộc hồi tưởng về Shandora, cách thời Robin 400 năm.", links: ["shandora_ruins", "golden_belfry"] },
      { id: "gan_fall_stable", name: "Chuồng của Pierre", village: "Đảo mây biệt lập",
        desc: "Khu chuồng và nơi cất yên cương ở vườn bí của Gan Fall.", links: ["gan_fall_home"] },
      { id: "maxim_hangar", name: "Hang giấu Ark Maxim", village: "Shandora",
        desc: "Trong hang bên dưới tàn tích Shandora, Enel đưa Nami đến xem con tàu bay được chế tạo bí mật.", links: ["shandora_ruins", "ark_maxim", "shandora_chamber"] },
      { id: "sky_camp", name: "Trại đêm trong rừng", village: "Upper Yard",
        desc: "Sau khi hội ngộ, cả nhóm đốt lửa giữa rừng và bàn đường đi tìm thành phố vàng.", links: ["sacrifice_altar", "shandora_ruins"] },
      { id: "cloud_end", name: "Rìa mây · Cloud End", village: "Đường về Biển Xanh",
        desc: "Đường mây kết thúc ở một vực sâu. Băng Mũ Rơm nhờ bạch tuộc bóng bay đưa Going Merry xuống Biển Xanh.", links: ["white_white_sea"] },
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Rung Chuông Vàng (Quả Cầu Vàng)", bounty: "100,000,000 Belly", gx: 6.89, gy: 1.37, quote: "Hãy lắng nghe đi! Thành Phố Vàng ở ngay trên trời!!" },
      { key: "enel", name: "Thần Enel", faction: "villain", role: "Kẻ thống trị Skypiea (Goro Goro)", bounty: "Ước tính 500M Belly", gx: 8.89, gy: 2.38, quote: "Ta chính là Sấm Sét — Đấng Toàn Năng!" },
      { key: "wyper", name: "Wyper Chiến Quỷ", faction: "ally", role: "Chiến binh mạnh nhất Shandia", bounty: "Hậu duệ Kalgara", gx: 0.84, gy: 3.76, quote: "Thắp sáng ngọn lửa của Shandora lên!" },
      { key: "robin", name: "Nico Robin", faction: "strawhat", role: "Giải mã Poneglyph Shandora", bounty: "Nhà Khảo Cổ", gx: 3.66, gy: 6.36, quote: "Gol D. Roger thực sự đã đặt chân đến đây!" }
    ]
  },

  // ==================== 4. WATER 7 SAGA ====================
  {
    id: "long_ring",
    order: 14,
    name: "Long Ring Long Land",
    nameVi: "Đảo Vòng Nhẫn (Davy Back Fight)",
    sagaId: "water_7",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 303–321",
    episodes: "Tập 207–228",
    ship: "Going Merry",
    worldPos: { x: 562, y: 200 },
    bountyUpdate: "Lần đầu chạm trán Đô Đốc Aokiji (Kuzan)!",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#86efac", landSide: "#15803d",
      sand: "#fef08a", path: "#d6b888", sky: "#0f2942", weather: "sunny"
    },
    summary: "Băng Mũ Rơm tham gia trò chơi hải tặc Davy Back Fight cùng Băng Foxy Cáo Bạc (Afro Luffy huyền thoại!). Ngay sau đó, Đô đốc Hải quân Aokiji (Kuzan) bất ngờ xuất hiện đóng băng Robin và Luffy, báo hiệu cơn bão lớn nhắm vào Nico Robin.",
    villages: [
      { id: "tonjit_camp", name: "Thảo Nguyên Du Mục Ông Tonjit", gx: 3.4, gy: 5.5, desc: "Thảo nguyên nơi mọi sinh vật đều kéo dài kỳ lạ." },
      { id: "sexy_foxy_bay", name: "Đấu Trường Davy Back Fight", gx: 7.5, gy: 6.2, desc: "Chiến thuyền Sexy Foxy nơi Afro Luffy đấu quyền anh với Foxy." }
    ],
    buildings: [
      { id: "tonjit_tent", name: "Lều Du Mục Tonjit & Cà Kheo Cao Nhất", type: "house", gx: 3.2, gy: 4.8, w: 1.6, d: 1.4, h: 1.8, color: "#fef3c7", roofColor: "#16a34a", village: "Thảo Nguyên", desc: "Lều của ông cụ du mục kẹt 10 năm trên đôi cà kheo tre." },
      { id: "sexy_foxy", name: "Chiến Thuyền Sexy Foxy", type: "ship", gx: 7.8, gy: 5.5, w: 2.6, d: 1.6, h: 2.2, color: "#f43f5e", roofColor: "#fbbf24", village: "Đấu Trường", desc: "Sàn đấu boxing nơi Afro Luffy đánh bại Foxy." },
      { id: "ice_road", name: "Con Đường Băng Ice Age (Aokiji)", type: "iceberg", gx: 5.4, gy: 8.6, w: 3.0, d: 1.2, h: 1.4, color: "#bae6fd", roofColor: "#e0f2fe", village: "Biển Đóng Băng", desc: "Aokiji đóng băng cả mặt biển giúp dân du mục đi bộ sang đảo bên." }
    ],
    pirates: [
      { key: "kuzan", name: "Đô đốc Aokiji (Kuzan)", faction: "marine", role: "Đô đốc Hải quân (Hie Hie no Mi)", bounty: "Đô đốc / Đội trưởng 10 BB", gx: 5.6, gy: 7.2, quote: "Arara... Mọi thứ trở nên rắc rối rồi đây." },
      { key: "luffy", name: "Afro Luffy", faction: "strawhat", role: "Vô địch Davy Back Fight", bounty: "100,000,000 Belly", gx: 7.2, gy: 6.8, quote: "Tóc xù giúp nắm đấm mạnh gấp bội!" },
      { key: "foxy", name: "Foxy Cáo Bạc", faction: "villain", role: "Thuyền trưởng Băng Foxy (Noro Noro)", bounty: "24,000,000 Belly", gx: 8.6, gy: 4.6, quote: "Fehfehfeh! Tia Làm Chậm Noro Noro!" }
    ]
  },
  {
    id: "water_7",
    order: 15,
    name: "Water 7",
    nameVi: "Thủy Đô Water 7 (Xưởng Galley-La)",
    sagaId: "water_7",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 322–374",
    episodes: "Tập 229–263",
    ship: "Going Merry → Tàu Hỏa Biển Rocketman",
    worldPos: { x: 605, y: 235 },
    bountyUpdate: "Lộ diện CP9 · Quyết đấu Luffy vs Usopp · Franky xuất hiện",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#fef3c7", landSide: "#d97706",
      sand: "#e2e8f0", path: "#38bdf8", sky: "#0f2942", weather: "storm"
    },
    summary: "Thành phố trên mặt nước đẹp như Venice với những con kênh Yagara Bull và xưởng đóng tàu lừng danh Galley-La. Bi kịch liên tiếp ập đến: Going Merry hỏng sống tàu không thể sửa, Usopp rời băng, Robin hy sinh bản thân theo mật vụ CP9 lên Tàu Hỏa Biển Puffing Tom trong cơn sóng thần Aqua Laguna.",
    villages: [
      { id: "galley_la", name: "Xưởng Đóng Tàu Galley-La (Dock 1)", gx: 8.2, gy: 6.2, desc: "Đại bản doanh của Thị trưởng Iceburg và những thợ đóng tàu giỏi nhất thế giới." },
      { id: "canal_city", name: "Khu Phố Kênh Đào & Nhà Franky", gx: 6.4, gy: 8.2, desc: "Phố cổ ven kênh rạch và căn cứ Nhà Franky (Franky House)." },
      { id: "blue_station", name: "Ga Tàu Hỏa Biển Blue Station", gx: 2.3, gy: 7.2, desc: "Nhà ga nơi Tàu Hỏa Biển Puffing Tom chở Robin tiến về Enies Lobby." }
    ],
    buildings: [
      { id: "water7_fountain", name: "Đài Phun Nước & Dinh Thị Trưởng Iceburg", type: "palace", gx: 5.0, gy: 2.2, w: 2.8, d: 2.4, h: 4.0, color: "#fefce8", roofColor: "#0284c7", village: "Đỉnh Thủy Đô", desc: "Tòa nhà cao nhất thành phố với dòng nước đổ từ đỉnh xuống hệ thống kênh đào." },
      { id: "dock_one", name: "Xưởng Đóng Tàu Dock 1 (Galley-La)", type: "dock", gx: 8.2, gy: 5.8, w: 2.2, d: 1.8, h: 2.2, color: "#fed7aa", roofColor: "#b45309", village: "Galley-La", desc: "Nơi Rob Lucci, Kaku, Kalifa ẩn thân suốt 5 năm để tìm bản vẽ Pluton." },
      { id: "franky_house", name: "Căn Cứ Franky House", type: "house", gx: 6.4, gy: 7.8, w: 1.8, d: 1.5, h: 1.8, color: "#f97316", roofColor: "#0ea5e9", village: "Khu Kênh Đào", desc: "Hang ổ của Gia đình Franky bị nhóm Luffy san phẳng để trả thù cho Usopp." },
      { id: "canal_houses", name: "Phố Nhà Cổ Kênh Đào Water 7", type: "village_cluster", gx: 4.3, gy: 6.4, w: 2.2, d: 1.6, h: 1.6, color: "#ffedd5", roofColor: "#dc2626", village: "Khu Kênh Đào", desc: "Những ngôi nhà nổi màu ấm chạy dọc kênh nước xanh biếc." },
      { id: "blue_station_b", name: "Ga Tàu Hỏa Biển Blue Station", type: "gate", gx: 2.3, gy: 6.7, w: 2.2, d: 1.4, h: 2.0, color: "#cbd5e1", roofColor: "#1e40af", village: "Blue Station", desc: "Điểm khởi hành của tuyến đường ray trên biển do ông Tom xây dựng." }
    ],
    pirates: [
      { key: "franky", name: "Franky (Cutty Flam)", faction: "strawhat", role: "Thợ đóng tàu · Đồng đội #7", bounty: "44M → 394M Belly", gx: 3.2, gy: 7.4, quote: "AUU!! SUPER!!" },
      { key: "rob_lucci", name: "Rob Lucci (CP9)", faction: "villain", role: "Mật vụ mạnh nhất CP9", bounty: "Chính Phủ Thế Giới", gx: 7.6, gy: 5.2, quote: "Công lý đen tối không cần lòng thương xót." },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Chạy xuyên Aqua Laguna cứu Robin", bounty: "100,000,000 Belly", gx: 5.5, gy: 5.4, quote: "Robin không thể rời đi như thế được!" },
      { key: "iceburg", name: "Thị trưởng Iceburg", faction: "ally", role: "Chủ tịch Galley-La", bounty: "Thợ đóng tàu huyền thoại", gx: 5.2, gy: 4.0, quote: "Đệ tử của ông Tom sẽ đóng con tàu của Vua Hải Tặc." }
    ]
  },
  {
    id: "enies_lobby",
    order: 16,
    name: "Enies Lobby",
    nameVi: "Đảo Tư Pháp Enies Lobby (Gear 2 & 3)",
    sagaId: "water_7",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 375–441",
    episodes: "Tập 264–325",
    ship: "Going Merry (Chia tay) → Thousand Sunny!",
    worldPos: { x: 642, y: 200 },
    bountyUpdate: "Luffy 300M · Cả băng có truy nã · Ra đời Thousand Sunny!",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#cbd5e1", landSide: "#475569",
      sand: "#e2e8f0", path: "#94a3b8", sky: "#1e3a8a", weather: "sunny"
    },
    summary: "Đỉnh cao cảm xúc của nửa đầu One Piece! Băng Mũ Rơm đứng ngang hàng trên nóc Tòa Án, Sogeking bắn cháy lá cờ Chính Phủ Thế Giới tuyên chiến với cả thế giới, Robin bật khóc hét lên 'TÔI MUỐN SỐNG!'. Luffy khai mở Gear 2 & Gear 3 đánh bại Rob Lucci, và Going Merry bất ngờ đến cứu cả băng lần cuối trước lễ hỏa táng đầy nước mắt.",
    villages: [
      { id: "main_island_el", name: "Thị Trấn Tiền Đồn & Tòa Án", gx: 3.4, gy: 7.0, desc: "Khu quân sự dày đặc 10.000 lính Hải quân và hai người khổng lồ Oimo & Kashi." },
      { id: "tower_of_law", name: "Tháp Tư Pháp & Cầu Do Dự", gx: 7.4, gy: 3.8, desc: "Nơi diễn ra các trận tử chiến với toàn bộ mật vụ CP9 và cuộc vây hãm Buster Call." }
    ],
    buildings: [
      { id: "tower_justice", name: "Tháp Tư Pháp (Tower of Law)", type: "castle", gx: 7.2, gy: 3.4, w: 2.5, d: 2.2, h: 4.2, color: "#e2e8f0", roofColor: "#1d4ed8", village: "Tháp Tư Pháp", desc: "Nơi Robin đứng trên ban công đối diện băng Mũ Rơm và hét lên 'TÔI MUỐN SỐNG!'." },
      { id: "courthouse", name: "Tòa Án Tối Cao Enies Lobby", type: "palace", gx: 3.6, gy: 6.2, w: 2.4, d: 2.0, h: 2.8, color: "#f8fafc", roofColor: "#dc2626", village: "Đảo Chính", desc: "Nơi 6 thành viên Mũ Rơm đứng hiên ngang và bắn cháy cờ Chính Phủ Thế Giới." },
      { id: "gates_of_justice", name: "Cánh Cổng Công Lý (Gates of Justice)", type: "gate", gx: 9.2, gy: 2.4, w: 2.4, d: 1.0, h: 4.6, color: "#94a3b8", roofColor: "#0f172a", village: "Cổng Công Lý", desc: "Cánh cổng thép khổng lồ dẫn đến Impel Down và Marineford." },
      { id: "bridge_hesitation", name: "Cầu Do Dự (Bridge of Hesitation)", type: "dock", gx: 8.6, gy: 5.6, w: 2.4, d: 1.1, h: 0.9, color: "#cbd5e1", roofColor: "#ef4444", village: "Cầu Do Dự", desc: "Chiến trường cuối cùng giữa Luffy Gear 2/3 và Rob Lucci giữa hỏa lực Buster Call." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (Gear 2 & 3)", faction: "strawhat", role: "Đánh bại Rob Lucci (Jet Gatling)", bounty: "300,000,000 Belly", gx: 7.2, gy: 5.4, quote: "Sogeking, bắn cháy lá cờ đó đi!!" },
      { key: "robin", name: "Nico Robin", faction: "strawhat", role: "Tôi muốn sống!", bounty: "80,000,000 Belly", gx: 6.2, gy: 4.2, quote: "TÔI MUỐN SỐNG!! Hãy đưa tôi ra biển cùng các cậu!!" },
      { key: "usopp", name: "Sogeking (Vua Bắn Tỉa)", faction: "strawhat", role: "Bắn cháy cờ Chính Phủ Thế Giới", bounty: "30,000,000 Belly", gx: 3.4, gy: 7.6, quote: "Đến từ Đảo Bắn Tỉa trong trái tim các bạn!" },
      { key: "rob_lucci", name: "Rob Lucci (Báo Đốm)", faction: "villain", role: "CP9 · Neko Neko no Mi", bounty: "4.000 Doriki", gx: 8.4, gy: 6.4, quote: "Rokuogan!!" },
      { key: "garp", name: "Phó Đô Đốc Monkey D. Garp", faction: "marine", role: "Anh hùng Hải quân · Ông nội Luffy", bounty: "Hải quân huyền thoại", gx: 2.6, gy: 8.8, quote: "Bwahaha! Cha cháu là Nhà cách mạng Dragon đấy!" }
    ]
  },

  // ==================== 5. THRILLER BARK SAGA ====================
  {
    id: "thriller_bark",
    order: 17,
    name: "Thriller Bark",
    nameVi: "Con Tàu Ma Thriller Bark (Brook)",
    sagaId: "thriller_bark",
    sea: "Grand Line (Paradise)",
    chapters: "Chap 442–489",
    episodes: "Tập 337–381",
    ship: "Thousand Sunny",
    worldPos: { x: 682, y: 255 },
    bountyUpdate: "Chiêu mộ Nhạc công Brook · Khoảnh khắc 'Không có gì xảy ra' của Zoro",
    theme: {
      water: "#1e1b4b", waterLight: "#4c1d95", land: "#334155", landSide: "#0f172a",
      sand: "#475569", path: "#64748b", sky: "#09071a", weather: "spooky"
    },
    summary: "Tiến vào Tam Giác Ma Florian trên con tàu mới Thousand Sunny, băng Mũ Rơm gặp bộ xương nhạc công Brook và rơi vào bẫy của Thất Vũ Hải Gecko Moria. Cả băng hợp lực hạ gục người khổng lồ Oars, Zoro nhận thanh danh kiếm Shusui từ Ryuma và gánh toàn bộ nỗi đau của Luffy trước Bartholomew Kuma: 'Không có chuyện gì xảy ra cả!'",
    villages: [
      { id: "graveyard_tb", name: "Nghĩa Trang Ma & Rừng Sương Mù", gx: 3.0, gy: 7.4, desc: "Khu rừng đầy thây ma của bác sĩ Hogback và Cerberus." },
      { id: "mast_mansion", name: "Đại Dinh Thự Cột Buồm & Nhà Nguyện", gx: 6.4, gy: 3.6, desc: "Tòa lâu đài Gothic khổng lồ ở trung tâm con tàu đảo lớn nhất thế giới." }
    ],
    buildings: [
      { id: "mast_castle", name: "Lâu Đài Cột Buồm Thriller Bark", type: "castle", gx: 6.2, gy: 3.0, w: 2.8, d: 2.4, h: 4.6, color: "#475569", roofColor: "#7e22ce", village: "Dinh Thự Cột Buồm", desc: "Sào huyệt của Gecko Moria và phòng thí nghiệm thây ma của Hogback." },
      { id: "perona_garden", name: "Khu Vườn Ma Ám Perona", type: "tower", gx: 8.6, gy: 5.2, w: 1.6, d: 1.6, h: 2.8, color: "#f472b6", roofColor: "#581c87", village: "Cánh Đông", desc: "Nơi Usopp trở thành khắc tinh duy nhất của Hồn Ma Tiêu Cực Perona." },
      { id: "ryuma_tower", name: "Tháp Samurai Huyền Thoại Ryuma", type: "pagoda", gx: 3.2, gy: 4.4, w: 1.8, d: 1.6, h: 3.2, color: "#334155", roofColor: "#dc2626", village: "Cánh Tây", desc: "Nơi Zoro thắng xác ướp kiếm thần Ryuma và kế thừa Hắc Kiếm Shusui." },
      { id: "graveyard_huts", name: "Nghĩa Trang & Cổng Miệng Quỷ", type: "village_cluster", gx: 3.4, gy: 8.0, w: 2.0, d: 1.5, h: 1.3, color: "#64748b", roofColor: "#312e81", village: "Nghĩa Trang Ma", desc: "Nơi nhóm Nami, Usopp và Chopper bị truy đuổi bởi zombie." }
    ],
    pirates: [
      { key: "brook", name: "Brook (Humming Brook)", faction: "strawhat", role: "Nhạc công Mũ Rơm · Đồng đội #8", bounty: "33M → 383M Belly", gx: 4.6, gy: 6.4, quote: "Yohohoho! Laboon vẫn đang đợi tôi suốt 50 năm qua!" },
      { key: "zoro", name: "Roronoa Zoro", faction: "strawhat", role: "Gánh toàn bộ nỗi đau của Luffy", bounty: "120,000,000 Belly", gx: 7.4, gy: 7.4, quote: "Không có chuyện gì xảy ra cả!" },
      { key: "moria", name: "Gecko Moria", faction: "warlord", role: "Thất Vũ Hải (Kage Kage no Mi)", bounty: "320,000,000 Belly", gx: 6.6, gy: 4.6, quote: "Kishishishi! Hãy giao bóng của các ngươi cho ta!" },
      { key: "kuma", name: "Bartholomew Kuma", faction: "warlord", role: "Thất Vũ Hải · Bạo Chúa (Nikyu Nikyu)", bounty: "296,000,000 Belly", gx: 8.4, gy: 8.0, quote: "Hắn quả thực có những người bạn rất tốt, con trai của ngươi đấy, Dragon." }
    ]
  },

  // ==================== 6. SUMMIT WAR SAGA ====================
  {
    id: "sabaody",
    order: 18,
    name: "Sabaody Archipelago",
    nameVi: "Quần Đảo Sabaody (11 Siêu Tân Tinh)",
    sagaId: "summit_war",
    sea: "Red Line / Paradise",
    chapters: "Chap 490–513",
    episodes: "Tập 385–405",
    ship: "Thousand Sunny (Tráng nhựa)",
    worldPos: { x: 722, y: 195 },
    bountyUpdate: "Đấm Thiên Long Nhân · Cả băng bị Kuma chia tách 2 năm",
    theme: {
      water: "#0ea5e9", waterLight: "#7dd3fc", land: "#86efac", landSide: "#15803d",
      sand: "#fef08a", path: "#d6b888", sky: "#0f2942", weather: "sunny"
    },
    summary: "Quần đảo hình thành từ 79 cây đước khổng lồ Yarukiman nổi bong bóng nhựa. Hội tụ 11 Siêu Tân Tinh (Luffy, Zoro, Law, Kid...), gặp Phó Thuyền trưởng Vua Hải Tặc Silvers Rayleigh. Luffy tung cú đấm lịch sử thẳng mặt Thiên Long Nhân Charlos, kéo theo Đô đốc Kizaru và màn 'chia tách cứu mạng' đầy đau đớn của Bartholomew Kuma.",
    villages: [
      { id: "grove_1", name: "Khu 1 – Nhà Đấu Giá Nhân Quyền", gx: 6.2, gy: 4.0, desc: "Nơi Luffy đấm bay Thiên Long Nhân Charlos và hội tụ cùng Trafalgar Law, Eustass Kid." },
      { id: "grove_13", name: "Khu 13 – Quán Rượu Shakky", gx: 3.0, gy: 5.5, desc: "Quán rượu Rip-Off Bar nơi Vua Bóng Tối Rayleigh kể sự thật về Thế Kỷ Trống." },
      { id: "grove_32", name: "Khu 32–44 – Công Viên Sabaody & Bến Tráng Nhựa", gx: 7.8, gy: 7.6, desc: "Khu giải trí bong bóng và bãi neo tàu trước khi lặn xuống Đảo Người Cá." }
    ],
    buildings: [
      { id: "yarukiman_1", name: "Cây Đước Số 1 & Nhà Đấu Giá", type: "tree", gx: 6.2, gy: 3.4, w: 2.4, d: 2.2, h: 4.2, color: "#854d0e", roofColor: "#22c55e", village: "Khu 1 (Lawless)", desc: "Nơi Luffy phá nát buổi đấu giá người cá Camie và kích hoạt cuộc đổ bộ của Đô đốc Kizaru." },
      { id: "shakkys_bar", name: "Quán Rượu Shakky (Khu 13)", type: "bar", gx: 2.8, gy: 5.2, w: 1.8, d: 1.5, h: 1.6, color: "#fef3c7", roofColor: "#7c3aed", village: "Khu 13", desc: "Nơi Rayleigh quyết định tráng nhựa miễn phí cho Thousand Sunny." },
      { id: "sabaody_park", name: "Công Viên Bong Bóng Sabaody Park", type: "dome", gx: 8.2, gy: 7.4, w: 2.2, d: 1.8, h: 2.6, color: "#f472b6", roofColor: "#38bdf8", village: "Khu 32", desc: "Công viên giải trí rực rỡ ánh sáng với vòng quay bong bóng khổng lồ." },
      { id: "grove_12", name: "Rừng Bong Bóng Khu 12 (Trận Kizaru)", type: "tree", gx: 4.2, gy: 8.2, w: 2.0, d: 1.8, h: 3.6, color: "#713f12", roofColor: "#16a34a", village: "Khu 12", desc: "Nơi Kuma dịch chuyển toàn bộ 9 thành viên Mũ Rơm đi khắp thế giới để cứu họ khỏi Kizaru." }
    ],
    pirates: [
      { key: "rayleigh", name: "Silvers Rayleigh", faction: "ally", role: "Vua Bóng Tối · Phó Thuyền trưởng Roger", bounty: "Huyền thoại", gx: 3.6, gy: 6.4, quote: "Đừng cố vội vàng, hãy tự mình nhìn thấy câu trả lời ở cuối hành trình!" },
      { key: "law", name: "Trafalgar D. Water Law", faction: "supernova", role: "Thuyền trưởng Băng Heart", bounty: "200M → 3B Belly", gx: 6.0, gy: 5.2, quote: "ROOM! Shambles!" },
      { key: "kid", name: "Eustass Captain Kid", faction: "supernova", role: "Thuyền trưởng Băng Kid", bounty: "315M → 3B Belly", gx: 7.4, gy: 4.8, quote: "Nếu không có gan nói ra giấc mơ ở Tân Thế Giới thì đừng đi!" },
      { key: "kizaru", name: "Đô đốc Kizaru (Borsalino)", faction: "marine", role: "Đô đốc Hải quân (Pika Pika)", bounty: "Đô đốc", gx: 4.8, gy: 7.8, quote: "Ngươi từng bị đá với tốc độ ánh sáng chưa?" }
    ]
  },
  {
    id: "amazon_lily",
    order: 19,
    name: "Amazon Lily",
    nameVi: "Đảo Nữ Nhi Amazon Lily (Boa Hancock)",
    sagaId: "summit_war",
    sea: "Calm Belt",
    chapters: "Chap 514–524",
    episodes: "Tập 408–421",
    ship: "Chiến hạm Hải quân (Hancock)",
    worldPos: { x: 750, y: 270 },
    bountyUpdate: "Luffy đánh thức Haki Bá Vương · Nhận tin Ace sắp bị hành quyết",
    theme: {
      water: "#0f766e", waterLight: "#2dd4bf", land: "#22c55e", landSide: "#14532d",
      sand: "#fde68a", path: "#d97706", sky: "#0f2942", weather: "sunny"
    },
    summary: "Kuma bay Luffy thẳng vào Vành Đai Tĩnh Lặng đến đảo toàn phụ nữ Amazon Lily của bộ tộc chiến binh Kuja. Luffy chinh phục trái tim Nữ Hoàng Hải Tặc Boa Hancock bằng sự chân thành, phát hiện anh trai Ace bị giam ở Impel Down và nhờ Hancock lẻn vào ngục tù tối kiên cố nhất thế giới.",
    villages: [
      { id: "kuja_village", name: "Thành Phố Bộ Tộc Kuja", gx: 5.4, gy: 6.0, desc: "Khu phố kiến trúc cổ đại giữa rừng núi rậm rạp, nơi mọi nữ chiến binh đều biết Haki." }
    ],
    buildings: [
      { id: "kuja_palace", name: "Hoàng Cung Nữ Đế Boa Hancock", type: "palace", gx: 5.5, gy: 2.8, w: 2.8, d: 2.2, h: 3.6, color: "#fef2f2", roofColor: "#dc2626", village: "Amazon Lily", desc: "Cung điện trên đỉnh núi nơi Hancock mở lòng chia sẻ quá khứ nô lệ Thiên Long Nhân." },
      { id: "kuja_arena", name: "Đấu Trường Chiến Binh Kuja", type: "colosseum", gx: 6.0, gy: 6.2, w: 2.6, d: 2.4, h: 2.0, color: "#fed7aa", roofColor: "#b91c1c", village: "Thành Phố Kuja", desc: "Nơi Luffy lần đầu bộc phát Haki Bá Vương và bảo vệ lưng chị em Gorgon." },
      { id: "kuja_houses", name: "Làng Nữ Chiến Binh Kuja", type: "village_cluster", gx: 2.8, gy: 7.4, w: 1.8, d: 1.5, h: 1.4, color: "#fef3c7", roofColor: "#15803d", village: "Thành Phố Kuja", desc: "Những ngôi nhà mái cong nằm dọc sườn núi." }
    ],
    pirates: [
      { key: "hancock", name: "Boa Hancock", faction: "warlord", role: "Nữ Hoàng Hải Tặc · Thất Vũ Hải", bounty: "80M → 1.659B Belly", gx: 5.5, gy: 4.5, quote: "Dù ta có làm gì sai cũng sẽ được tha thứ, bởi vì ta quá xinh đẹp!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Đánh thức Haki Bá Vương", bounty: "300,000,000 Belly", gx: 6.0, gy: 7.6, quote: "Hãy đưa tôi đến Impel Down cứu anh trai Ace!" }
    ]
  },
  {
    id: "impel_down",
    order: 20,
    name: "Impel Down",
    nameVi: "Đại Ngục Dưới Đáy Biển Impel Down",
    sagaId: "summit_war",
    sea: "Calm Belt",
    chapters: "Chap 525–549",
    episodes: "Tập 422–452",
    ship: "Tàu Hải quân cướp được",
    worldPos: { x: 775, y: 228 },
    bountyUpdate: "Cuộc vượt ngục đầu tiên trong lịch sử Impel Down!",
    theme: {
      water: "#1e293b", waterLight: "#475569", land: "#3f3f46", landSide: "#18181b",
      sand: "#71717a", path: "#dc2626", sky: "#180909", weather: "spooky"
    },
    summary: "Luffy đột nhập 6 tầng địa ngục dưới đáy biển (Rừng Đỏ → Quái Thú → Đói Khát → Rực Lửa → Băng Giá → Vĩnh Hằng), sống sót qua độc dược của Magellan nhờ Emporio Ivankov tại Tầng 5.5 Newkama Land, lập liên minh không tưởng cùng Jinbe, Crocodile, Buggy, Mr. 3 và chứng kiến sự hy sinh huyền thoại của Bon Clay mở Cổng Công Lý.",
    villages: [
      { id: "newkama_land", name: "Tầng 5.5 – Vương Quốc Bí Mật Newkama Land", gx: 3.0, gy: 6.8, desc: "Thiên đường tiệc tùng bí mật của Ivankov ẩn giữa tầng địa ngục băng giá." },
      { id: "level6", name: "Tầng 6 – Địa Ngục Vĩnh Hằng", gx: 8.0, gy: 7.2, desc: "Nơi giam giữ Ace, Jinbe, Crocodile và các huyền thoại bị xóa khỏi lịch sử." }
    ],
    buildings: [
      { id: "impel_tower", name: "Tháp Đại Ngục Impel Down (6 Tầng)", type: "prison", gx: 5.5, gy: 3.6, w: 3.0, d: 2.6, h: 4.8, color: "#475569", roofColor: "#b91c1c", village: "Đại Ngục", desc: "Pháo đài ngục tù chìm sâu dưới Vành Đai Tĩnh Lặng đầy Hải Vương." },
      { id: "newkama_hall", name: "Newkama Land (Tầng 5.5)", type: "bar", gx: 2.8, gy: 7.0, w: 1.8, d: 1.6, h: 1.8, color: "#f472b6", roofColor: "#a855f7", village: "Tầng 5.5", desc: "Nơi Luffy trải qua 20 giờ địa ngục chống lại độc tố Magellan." },
      { id: "impel_gate", name: "Phòng Điều Khiển Cổng Công Lý", type: "gate", gx: 8.6, gy: 4.2, w: 2.0, d: 1.4, h: 3.2, color: "#94a3b8", roofColor: "#1d4ed8", village: "Cổng Công Lý", desc: "Nơi Mr. 2 Bon Clay giả dạng Magellan ở lại mở cổng cho 241 tù nhân thoát ra." }
    ],
    pirates: [
      { key: "jinbe", name: "Jinbe Hiệp Sĩ Biển Cả", faction: "strawhat", role: "Cựu Thất Vũ Hải · Tương lai lái tàu Mũ Rơm", bounty: "250M → 1.1B Belly", gx: 7.4, gy: 7.0, quote: "Ta sẵn sàng liều mạng để cứu Ace và bảo vệ cậu, Luffy!" },
      { key: "ivankov", name: "Emporio Ivankov", faction: "ally", role: "Chỉ huy Quân Cách Mạng (Horu Horu)", bounty: "Nữ hoàng Okama", gx: 3.6, gy: 6.2, quote: "Hee-Haw! Kỳ tích chỉ đến với kẻ không bao giờ bỏ cuộc!" },
      { key: "magellan", name: "Giám Ngục Magellan", faction: "villain", role: "Quản ngục tối cao (Doku Doku)", bounty: "Chính Phủ Thế Giới", gx: 5.6, gy: 5.2, quote: "Độc Long Hydra — không kẻ nào được thoát khỏi đây!" },
      { key: "mr2", name: "Bon Clay (Mr. 2)", faction: "ally", role: "Người hùng mở Cổng Công Lý", bounty: "Tình bạn bất diệt", gx: 8.6, gy: 6.2, quote: "Cậu nhất định phải cứu được anh trai mình nhé, Mũ Rơm-chan!" }
    ]
  },
  {
    id: "marineford",
    order: 21,
    name: "Marineford & Post-War",
    nameVi: "Tổng Bộ Hải Quân Marineford (Đại Chiến)",
    sagaId: "summit_war",
    sea: "Red Line / Paradise",
    chapters: "Chap 550–597",
    episodes: "Tập 457–516",
    ship: "Tàu ngầm Polar Tang (Law) → Đảo Rusukaina",
    worldPos: { x: 805, y: 175 },
    bountyUpdate: "Luffy 400M Belly · Thông điệp 3D2Y · Thời đại mới mở ra!",
    theme: {
      water: "#0c4a6e", waterLight: "#38bdf8", land: "#cbd5e1", landSide: "#475569",
      sand: "#e2e8f0", path: "#94a3b8", sky: "#1e1b4b", weather: "storm"
    },
    summary: "Trận đại chiến lớn nhất kỷ nguyên giữa Hạm đội Tứ Hoàng Râu Trắng và 100.000 tinh binh Hải quân + 3 Đô đốc + Thất Vũ Hải. Luffy rơi từ trên trời xuống giải cứu Ace, nhưng bi kịch ập đến khi Ace hy sinh bảo vệ Luffy khỏi Akainu. Râu Trắng đứng chết hiên ngang khẳng định 'ONE PIECE LÀ CÓ THẬT!', Râu Đen đoạt 2 Trái Ác Quỷ, Shanks Tóc Đỏ đến chấm dứt chiến tranh. Luffy rung chuông Ox Bell gửi thông điệp '3D2Y' bắt đầu 2 năm khổ luyện.",
    villages: [
      { id: "oris_plaza", name: "Quảng Trường Oris & Đài Hành Quyết", gx: 5.5, gy: 3.4, desc: "Tâm điểm cuộc tử chiến giữa các thế lực mạnh nhất đại dương." },
      { id: "crescent_bay", name: "Vịnh Trăng Khuyết Marineford", gx: 5.5, gy: 7.8, desc: "Nơi con tàu Moby Dick của Râu Trắng trồi lên từ đáy biển." }
    ],
    buildings: [
      { id: "marine_hq_mf", name: "Pháo Đài Tổng Bộ Hải Quân Marineford", type: "pagoda", gx: 5.5, gy: 2.2, w: 3.4, d: 2.4, h: 4.8, color: "#f8fafc", roofColor: "#1d4ed8", village: "Tổng Bộ Hải Quân", desc: "Tòa thành biểu tượng Công Lý bị Râu Trắng đánh nứt đôi bằng năng lực Gura Gura." },
      { id: "ace_scaffold", name: "Đài Hành Quyết Portgas D. Ace", type: "tower", gx: 5.5, gy: 4.4, w: 1.6, d: 1.4, h: 2.8, color: "#b91c1c", roofColor: "#fbbf24", village: "Quảng Trường Oris", desc: "Nơi Sengoku, Garp đứng gác và Luffy cùng Mr. 3 mở còng giải thoát Ace." },
      { id: "moby_dick", name: "Soái Hạm Moby Dick (Râu Trắng)", type: "ship", gx: 5.5, gy: 8.6, w: 3.2, d: 1.5, h: 2.4, color: "#f8fafc", roofColor: "#dc2626", village: "Vịnh Trăng Khuyết", desc: "Con tàu đầu cá voi huyền thoại của Tứ Hoàng Edward Newgate." },
      { id: "ox_bell", name: "Tháp Chuông Ox Bell (3D2Y)", type: "bell", gx: 8.6, gy: 4.8, w: 1.5, d: 1.5, h: 3.0, color: "#eab308", roofColor: "#92400e", village: "Quảng Trường Oris", desc: "Nơi Luffy quay lại rung 16 hồi chuông gửi mật mã '3D2Y' cho 8 đồng đội." }
    ],
    pirates: [
      { key: "whitebeard", name: "Râu Trắng (Edward Newgate)", faction: "yonko", role: "Người đàn ông mạnh nhất thế giới", bounty: "5,046,000,000 Belly", gx: 5.5, gy: 6.8, quote: "ONE PIECE... LÀ CÓ THẬT!!" },
      { key: "ace", name: "Portgas D. Ace", faction: "yonko", role: "Cảm ơn vì đã yêu thương anh!", bounty: "550,000,000 Belly", gx: 4.3, gy: 4.8, quote: "Cảm ơn tất cả mọi người... vì đã yêu thương một kẻ như anh!" },
      { key: "akainu", name: "Đô đốc Akainu (Sakazuki)", faction: "marine", role: "Thủy Sư Đô Đốc tương lai (Magu Magu)", bounty: "5B (Cross Guild)", gx: 6.8, gy: 5.4, quote: "Công lý tuyệt đối không dung thứ cho huyết thống ác quỷ!" },
      { key: "shanks", name: "Shanks Tóc Đỏ", faction: "yonko", role: "Chấm dứt Đại chiến Marineford", bounty: "4,048,900,000 Belly", gx: 2.6, gy: 6.6, quote: "Ta đến đây để chấm dứt cuộc chiến này!" },
      { key: "blackbeard", name: "Râu Đen (2 Trái Ác Quỷ)", faction: "yonko", role: "Yami Yami + Gura Gura", bounty: "Tứ Hoàng tương lai", gx: 8.2, gy: 7.4, quote: "Zehahaha! Từ hôm nay đây là thời đại của ta!" }
    ]
  },

  // ==================== 7. FISH-MAN ISLAND SAGA ====================
  {
    id: "return_sabaody",
    order: 22,
    name: "Return to Sabaody",
    nameVi: "Hội Ngộ Sabaody Sau 2 Năm (Timeskip)",
    sagaId: "fishman_island",
    sea: "Red Line / Paradise",
    chapters: "Chap 598–602",
    episodes: "Tập 517–522",
    ship: "Thousand Sunny (Lặn sâu)",
    worldPos: { x: 748, y: 152 },
    bountyUpdate: "9 thành viên Mũ Rơm hội ngộ hoàn hảo với Haki bậc thầy!",
    theme: {
      water: "#0ea5e9", waterLight: "#38bdf8", land: "#4ade80", landSide: "#15803d",
      sand: "#fef08a", path: "#d6b888", sky: "#0f2942", weather: "sunny"
    },
    summary: "Sau 2 năm khổ luyện khắp thế giới (Luffy với Rayleigh, Zoro với Mihawk, Nami ở Weatheria, Sanji ở Kamabakka...), cả 9 thành viên hội ngộ với diện mạo hoàn toàn lột xác. Luffy hạ Pacifista chỉ bằng MỘT đấm Haki ('Quá chậm!'), mở màn chuyến lặn xuống đáy biển 10.000m tiến sang Tân Thế Giới!",
    villages: [
      { id: "grove_42", name: "Khu 42 – Bến Xuất Phát Thousand Sunny", gx: 5.5, gy: 5.5, desc: "Nơi Thousand Sunny được Kuma bảo vệ suốt 2 năm, sẵn sàng lặn xuống Đảo Người Cá." }
    ],
    buildings: [
      { id: "grove_46", name: "Cây Đước Khu 46 (Hạ Pacifista 1 Đấm)", type: "tree", gx: 4.0, gy: 4.5, w: 2.2, d: 2.0, h: 4.0, color: "#78350f", roofColor: "#22c55e", village: "Khu 46", desc: "Nơi Luffy, Zoro, Sanji phô diễn sức mạnh sau 2 năm rèn luyện." },
      { id: "sunny_coated", name: "Thousand Sunny (Bọc Bong Bóng)", type: "ship", gx: 7.4, gy: 6.8, w: 2.6, d: 1.5, h: 2.4, color: "#fbbf24", roofColor: "#38bdf8", village: "Khu 42", desc: "Con tàu mơ ước được tráng nhựa Yarukiman sẵn sàng lặn xuống 10.000 mét." },
      { id: "sabaody_concert", name: "Sân Khấu Soul King Brook (Khu 33)", type: "dome", gx: 2.8, gy: 8.0, w: 2.0, d: 1.6, h: 2.0, color: "#a855f7", roofColor: "#facc15", village: "Khu 33", desc: "Buổi diễn chia tay thế giới âm nhạc của siêu sao Soul King." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (Post-Timeskip)", faction: "strawhat", role: "Thành thạo cả 3 loại Haki", bounty: "400,000,000 Belly", gx: 5.2, gy: 5.8, quote: "Quá chậm!! Mọi người, tiến tới Đảo Người Cá thôi!" },
      { key: "zoro", name: "Zoro (Post-Timeskip)", faction: "strawhat", role: "Chém đôi thuyền hải tặc nhầm tàu", bounty: "120,000,000 Belly", gx: 6.8, gy: 5.0, quote: "Tại tôi lên nhầm thuyền thôi..." },
      { key: "sanji", name: "Sanji (Post-Timeskip)", faction: "strawhat", role: "Sky Walk & Haki Quan Sát", bounty: "77,000,000 Belly", gx: 4.2, gy: 7.2, quote: "2 năm địa ngục đã qua rồi, Nami-swan!!" }
    ]
  },
  {
    id: "fishman_island",
    order: 23,
    name: "Fish-Man Island",
    nameVi: "Vương Quốc Ryugu · Đảo Người Cá",
    sagaId: "fishman_island",
    sea: "Under Red Line (10,000m)",
    chapters: "Chap 603–653",
    episodes: "Tập 523–574",
    ship: "Thousand Sunny",
    worldPos: { x: 830, y: 270 },
    bountyUpdate: "Tuyên chiến Tứ Hoàng Big Mom · Bí mật Vũ Khí Cổ Đại Poseidon",
    theme: {
      water: "#0f766e", waterLight: "#2dd4bf", land: "#5eead4", landSide: "#0d9488",
      sand: "#fbcfe8", path: "#f472b6", sky: "#042f2e", weather: "clouds"
    },
    summary: "Nằm dưới đáy biển sâu 10.000m dưới ánh sáng của Cây Dương Quang Eve. Băng Mũ Rơm kết bạn với Công chúa Nhân Ngư Shirahoshi (Vũ Khí Cổ Đại Poseidon), hạ gục 50.000 quân Hody Jones trong nháy mắt bằng Haki Bá Vương tại Quảng trường Gyoncorde, mời Jinbe gia nhập băng và tuyên bố biến Đảo Người Cá thành lãnh địa của Luffy trước mặt Tứ Hoàng Big Mom.",
    villages: [
      { id: "coral_hill", name: "Đồi San Hô & Vịnh Tiên Cá", gx: 2.8, gy: 7.4, desc: "Khu phố san hô rực rỡ sắc màu và quán cà phê của Madame Shyarly." },
      { id: "gyoncorde", name: "Quảng Trường Gyoncorde & Rừng Biển", gx: 7.8, gy: 6.4, desc: "Chiến trường 10 vs 100.000 và nơi đặt Poneglyph lời xin lỗi của Joy Boy." }
    ],
    buildings: [
      { id: "ryugu_palace", name: "Long Cung Ryugu (Vua Neptune)", type: "palace", gx: 6.0, gy: 2.8, w: 3.0, d: 2.4, h: 4.0, color: "#fda4af", roofColor: "#14b8a6", village: "Long Cung", desc: "Cung điện san hô khổng lồ với Tháp Vỏ Cứng bảo vệ Công chúa Shirahoshi." },
      { id: "noah_ark", name: "Con Tàu Lời Hứa Noah (Joy Boy)", type: "ship", gx: 11.2, gy: 2.9, w: 2.8, d: 1.5, h: 2.4, color: "#78350f", roofColor: "#f59e0b", village: "Khu Người Cá", desc: "Con tàu khổng lồ nửa kích thước hòn đảo mang lời hứa 800 năm của Joy Boy." },
      { id: "coral_village", name: "Phố Đồi San Hô & Vịnh Nhân Ngư", type: "village_cluster", gx: 2.8, gy: 7.2, w: 2.0, d: 1.6, h: 1.5, color: "#fbcfe8", roofColor: "#ec4899", village: "Đồi San Hô", desc: "Khu dân cư bong bóng san hô rực rỡ dưới đáy đại dương." },
      { id: "sea_forest", name: "Rừng Biển & Poneglyph Joy Boy", type: "tree", gx: 9.2, gy: 8.2, w: 2.2, d: 1.8, h: 3.2, color: "#0f766e", roofColor: "#38bdf8", village: "Rừng Biển", desc: "Nghĩa địa tàu đắm nơi Robin lần đầu đọc thấy cái tên huyền thoại 'Joy Boy'." },
      { id: "gyoncorde_plaza", name: "Quảng Trường Gyoncorde", type: "village_cluster", gx: 6.0, gy: 7.8, w: 2.0, d: 1.6, h: 1.2, color: "#fbcfe8", village: "Trung tâm đảo", desc: "Quảng trường trung tâm, nơi Otohime vận động hòa bình và băng Mũ Rơm giao chiến với Tân Băng Hải Tặc Người Cá.", map: "assets/submaps/fishman_gyoncorde.webp" },
      { id: "fishman_district", name: "Khu Phố Người Cá", type: "village_cluster", gx: 6.1, gy: 10.1, w: 2.0, d: 1.6, h: 1.3, color: "#0f766e", village: "Khu Người Cá", desc: "Khu dân cư cũ gắn với quá khứ của Fisher Tiger, Jinbe, Arlong và Hody Jones, gần nơi con tàu Noah neo đậu.", map: "assets/submaps/fishman_district.webp" },
      { id: "gyoverly_hills", name: "Gyoverly Hills · Khu dinh thự", type: "village_cluster", gx: 2.4, gy: 4.9, w: 1.6, d: 1.4, h: 1.5, color: "#fbcfe8", village: "Gyoverly Hills", desc: "Khu phố giàu có với dinh thự hình vỏ sò của Pappag và cửa hàng thời trang Criminal.", map: "assets/submaps/fishman_gyoverly_hills.webp", cast: ["pappag_c195_1109", "camie_c195_171", "luffy", "nami", "usopp", "brook", "neptune_c611_1046"] },
      { id: "johns_candies", name: "John’s Candies Shop", type: "shop", gx: 4.3, gy: 6.0, w: 1.1, d: 1, h: 1.3, color: "#f9a8d4", village: "Vương quốc Ryugu", desc: "Cửa hàng kẹo xuất hiện ở chương 621, nơi Otohime gặp Papaneel tại quảng trường phía trước. Vị trí chính xác trên đảo chưa được xác định.", map: "assets/submaps/fishman_johns_candies.webp", cast: [] },
      { id: "mermaid_cove", name: "Vịnh Nhân Ngư (Mermaid Cove)", type: "village_cluster", gx: 2.6, gy: 9.2, w: 1.8, d: 1.2, h: 1.1, color: "#67e8f9", village: "Đồi San Hô", desc: "Vịnh nơi các nàng tiên cá sinh sống và gặp băng Mũ Rơm khi họ vừa đến đảo.", map: "assets/submaps/fishman_mermaid_cove.webp", cast: ["camie_c195_171", "ishilly_c608_662", "pappag_c195_1109", "luffy", "sanji", "chopper", "usopp", "caribou_c600_181"] },
      { id: "fishman_candy_factory", name: "Thị Trấn & Nhà Máy Kẹo", type: "village_cluster", gx: 4.1, gy: 7.8, w: 1.4, d: 1.2, h: 1.5, color: "#fbcfe8", village: "Candy Factory Town", desc: "Khu sản xuất bánh kẹo phục vụ lãnh địa của Big Mom, nơi Luffy gặp sứ giả của bà.", map: "assets/submaps/fishman_candy_factory.webp", cast: ["luffy", "zoro", "sanji", "tamago_c651_1444", "pekoms_c651_1120", "neptune_c611_1046", "minister_of_the_left_c612_938"] }
    ],
    pirates: [
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Hạ 50.000 quân bằng Haki Bá Vương", bounty: "400,000,000 Belly", gx: 5.6, gy: 5.8, quote: "Đảo Người Cá sẽ trở thành lãnh địa của ta, Big Mom!" },
      { key: "shirahoshi", name: "Công chúa Shirahoshi", faction: "ally", role: "Vũ Khí Cổ Đại Poseidon", bounty: "Công chúa Nhân Ngư", gx: 4.4, gy: 4.2, quote: "Xin đừng sợ nữa, hãy ra rừng thật sự cùng chúng tôi!" },
      { key: "jinbe", name: "Jinbe", faction: "strawhat", role: "Truyền máu xóa bỏ hận thù hai chủng tộc", bounty: "438M → 1.1B Belly", gx: 6.6, gy: 6.8, quote: "Hãy đợi ta lo xong chuyện với Big Mom, ta sẽ gia nhập băng cậu!" },
      { key: "hody", name: "Hody Jones", faction: "villain", role: "Băng Người Cá Mới", bounty: "Boss Arc", gx: 8.2, gy: 5.6, quote: "Con người chẳng làm gì ta cả... chỉ là hận thù thôi!" }
    ]
  },

  // ==================== 8. DRESSROSA SAGA ====================
  {
    id: "punk_hazard",
    order: 24,
    name: "Punk Hazard",
    nameVi: "Đảo Băng Hỏa Punk Hazard",
    sagaId: "dressrosa",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 654–699",
    episodes: "Tập 579–625",
    ship: "Thousand Sunny",
    worldPos: { x: 868, y: 215 },
    bountyUpdate: "Lập Liên Minh Hải Tặc Luffy – Law lật đổ Tứ Hoàng Kaido!",
    theme: {
      water: "#0369a1", waterLight: "#38bdf8", land: "#f97316", landSide: "#0284c7",
      sand: "#e2e8f0", path: "#94a3b8", sky: "#1e293b", weather: "snow"
    },
    summary: "Hòn đảo đầu tiên tại Tân Thế Giới bị chia đôi thành nửa lửa cháy và nửa băng tuyết sau trận quyết đấu 10 ngày giữa Akainu và Aokiji. Luffy và Trafalgar Law thành lập Liên minh Hải tặc nhắm vào Tứ Hoàng Kaido, phá hủy nhà máy sản xuất SAD (Trái SMILE) của Caesar Clown và giải cứu Momonosuke cùng Kin'emon.",
    villages: [
      { id: "fire_lands", name: "Vùng Đất Lửa (Hồ Lửa Akainu)", gx: 2.8, gy: 6.8, desc: "Nửa đảo bốc cháy vĩnh cửu đầy rồng nhân tạo của Vegapunk." },
      { id: "ice_lab", name: "Vùng Băng Giá & Phòng Thí Nghiệm SAD", gx: 7.4, gy: 4.4, desc: "Khu tổ hợp nghiên cứu của Caesar Clown và Phó Đô đốc Vergo." }
    ],
    buildings: [
      { id: "caesar_lab", name: "Tổ Hợp Phòng Thí Nghiệm Caesar (SAD)", type: "lab", gx: 7.2, gy: 4.0, w: 3.0, d: 2.2, h: 3.2, color: "#e2e8f0", roofColor: "#7c3aed", village: "Vùng Băng", desc: "Nơi Trafalgar Law chém đôi cả ngọn núi lẫn nhà máy SAD bằng ROOM khổng lồ." },
      { id: "fire_volcano", name: "Vùng Đất Lửa & Rồng Nhân Tạo", type: "tower", gx: 2.6, gy: 6.2, w: 2.2, d: 2.0, h: 3.4, color: "#b91c1c", roofColor: "#f97316", village: "Vùng Lửa", desc: "Di chứng trận chiến 10 ngày của Akainu vs Aokiji." },
      { id: "biscuits_room", name: "Phòng Kẹo Trẻ Em (Biscuits Room)", type: "house", gx: 4.6, gy: 7.8, w: 1.8, d: 1.5, h: 1.6, color: "#fbcfe8", roofColor: "#ec4899", village: "Vùng Băng", desc: "Nơi Nami và Chopper quyết tâm giải cứu bọn trẻ bị thí nghiệm khổng lồ hóa." }
    ],
    pirates: [
      { key: "law", name: "Trafalgar Law", faction: "supernova", role: "Khởi xướng Liên Minh Mũ Rơm – Heart", bounty: "440M → 3B Belly", gx: 6.2, gy: 5.6, quote: "Bánh răng đã vỡ rồi! Không ai quay đầu lại được nữa!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Đồng ý liên minh đánh Tứ Hoàng", bounty: "400,000,000 Belly", gx: 4.6, gy: 6.0, quote: "Chỉ cần không phải Shanks trước là được, ta muốn hạ hết cả 4 Tứ Hoàng!" },
      { key: "caesar", name: "Caesar Clown", faction: "villain", role: "Nhà khoa học điên (Gasu Gasu)", bounty: "300,000,000 Belly", gx: 7.8, gy: 5.4, quote: "Shurorororo! Khí độc Shinokuni hoàn hảo!" },
      { key: "momonosuke", name: "Kozuki Momonosuke", faction: "ally", role: "Tướng quân tương lai Wano Quốc", bounty: "Đồng minh Wano", gx: 3.4, gy: 8.0, quote: "Tại hạ nhất định sẽ trở thành Shogun của Wano Quốc!" }
    ]
  },
  {
    id: "dressrosa",
    order: 25,
    name: "Dressrosa",
    nameVi: "Vương Quốc Dressrosa (Gear 4 & Đại Hạm Đội)",
    sagaId: "dressrosa",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 700–801",
    episodes: "Tập 629–746",
    ship: "Thousand Sunny → Đại Hạm Đội Mũ Rơm (5.640 người)",
    worldPos: { x: 902, y: 162 },
    bountyUpdate: "Luffy 500M Belly · Sabo còn sống · Thành lập Đại Hạm Đội Mũ Rơm!",
    theme: {
      water: "#0284c7", waterLight: "#38bdf8", land: "#fb7185", landSide: "#be123c",
      sand: "#fde68a", path: "#fed7aa", sky: "#1e1b4b", weather: "sunny"
    },
    summary: "Vương quốc tình yêu, đam mê và đồ chơi ẩn giấu bi kịch 10 năm dưới ách thống trị của Thất Vũ Hải Donquixote Doflamingo. Sabo bất ngờ tái xuất và kế thừa Trái Mera Mera no Mi của Ace! Usopp thức tỉnh Haki Quan Sát giải cứu cả nước ('God Usopp'), Luffy tung tuyệt chiêu Gear 4 Boundman đấm vỡ Lồng Chim, và 5.640 hải tặc kết nghĩa lập Đại Hạm Đội Mũ Rơm.",
    villages: [
      { id: "acacia", name: "Thành Phố Cảng Acacia & Đấu Trường Corrida", gx: 6.5, gy: 6.9, desc: "Thành phố rực rỡ kiểu Địa Trung Hải với Đấu Trường tranh Trái Mera Mera." },
      { id: "royal_plateau", name: "Cao Nguyên Hoàng Gia & Đồi Hoa Hướng Dương", gx: 3.3, gy: 3.0, desc: "Nơi đặt Hoàng cung Doflamingo và cánh đồng hoa ký ức của Kyros – Rebecca." },
      { id: "green_bit", name: "Vương Quốc Người Tí Hon Tontatta (Green Bit)", gx: 8.8, gy: 2.6, desc: "Khu rừng cổ đại dưới lòng đất của tộc người tí hon Tontatta." }
    ],
    buildings: [
      { id: "royal_palace_dr", name: "Hoàng Cung Cao Nguyên Vua (Doflamingo)", type: "palace", gx: 3.3, gy: 2.3, w: 2.8, d: 2.2, h: 4.4, color: "#fef2f2", roofColor: "#e11d48", village: "Cao Nguyên Hoàng Gia", desc: "Đỉnh chiến trường nơi Luffy Gear 4 tung cú King Kong Gun kết liễu Doflamingo." },
      { id: "corrida_colosseum", name: "Đấu Trường La Mã Corrida Colosseum", type: "colosseum", gx: 6.6, gy: 6.1, w: 2.8, d: 2.6, h: 2.4, color: "#fef3c7", roofColor: "#dc2626", village: "Acacia", desc: "Đấu trường nơi Lucy (Luffy & Sabo) tranh đoạt Trái Ác Quỷ Mera Mera no Mi." },
      { id: "smile_factory", name: "Nhà Máy SMILE & Tháp Đồ Chơi", type: "lab", gx: 7.4, gy: 4.2, w: 2.0, d: 1.8, h: 2.4, color: "#f472b6", roofColor: "#7e22ce", village: "Acacia", desc: "Nơi Franky đấu tay đôi nam nhi với Senor Pink và Usopp đánh ngất Sugar." },
      { id: "tontatta_village", name: "Làng Người Tí Hon Tontatta", type: "village_cluster", gx: 8.8, gy: 2.0, w: 1.8, d: 1.5, h: 1.3, color: "#86efac", roofColor: "#16a34a", village: "Green Bit", desc: "Ngôi làng nhỏ bé ẩn dưới rễ cây rừng Green Bit." },
      { id: "acacia_houses", name: "Phố Nhà Mái Đỏ Acacia", type: "village_cluster", gx: 3.8, gy: 7.6, w: 2.0, d: 1.5, h: 1.4, color: "#ffedd5", roofColor: "#ea580c", village: "Acacia", desc: "Khu dân cư màu pastel nơi Đô đốc Fujitora cúi đầu tạ lỗi trước Vua Riku." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (Gear 4 Boundman)", faction: "strawhat", role: "King Kong Gun hạ Doflamingo", bounty: "500,000,000 Belly", gx: 5.6, gy: 4.4, quote: "GEAR FOURTH — BOUNDMAN!!" },
      { key: "doflamingo", name: "Donquixote Doflamingo", faction: "warlord", role: "Thiên Dạ Xoa (Ito Ito Thức Tỉnh)", bounty: "340,000,000 Belly", gx: 7.0, gy: 3.8, quote: "Kẻ thắng mới là Công Lý!!" },
      { key: "sabo", name: "Sabo (Mera Mera no Mi)", faction: "ally", role: "Tổng Tham Mưu Trưởng Quân Cách Mạng", bounty: "602,000,000 Belly", gx: 3.4, gy: 7.8, quote: "Ý chí của Ace sẽ do anh kế thừa!" },
      { key: "fujitora", name: "Đô đốc Fujitora (Issho)", faction: "marine", role: "Đô đốc Hải quân (Zushi Zushi)", bounty: "Đô đốc", gx: 5.6, gy: 6.8, quote: "Ước gì ta chưa từng tự khoét mắt để nhìn thấy nụ cười của cậu, Mũ Rơm." },
      { key: "usopp", name: "God Usopp", faction: "strawhat", role: "Thức tỉnh Haki Quan Sát", bounty: "200M → 500M Belly", gx: 7.8, gy: 6.0, quote: "Tôi là vị thần dẫn lối các bạn!" }
    ]
  },

  // ==================== 9. WHOLE CAKE ISLAND SAGA ====================
  {
    id: "zou",
    order: 26,
    name: "Zou (Mokomo Dukedom)",
    nameVi: "Đảo Voi Khổng Lồ Zou (Road Poneglyph)",
    sagaId: "whole_cake",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 802–824",
    episodes: "Tập 751–779",
    ship: "Thousand Sunny",
    worldPos: { x: 865, y: 112 },
    bountyUpdate: "Bí mật 4 Road Poneglyph dẫn đến Laugh Tale · Liên Minh Ninja-Hải Tặc-Mink-Samurai",
    theme: {
      water: "#0369a1", waterLight: "#38bdf8", land: "#4ade80", landSide: "#166534",
      sand: "#d6b888", path: "#a16207", sky: "#0f2942", weather: "clouds"
    },
    summary: "Trên lưng chú voi cổ đại Zunesha bước đi 1.000 năm giữa biển mây là Vương quốc Công tước Mokomo của tộc Mink. Dù bị Jack Hạn Hán tra tấn tàn bạo, cả tộc Mink thà chết vẫn giữ bí mật: 'Raizo vẫn bình an vô sự!'. Nhóm Luffy tìm thấy Road Poneglyph Đỏ đầu tiên và chia đôi lực lượng: một nửa đi giải cứu Sanji tại Đảo Bánh, một nửa tiến vào Wano.",
    villages: [
      { id: "claw_city", name: "Thành Phố Vuốt Claw (Công Quốc Mokomo)", gx: 4.0, gy: 6.6, desc: "Thành phố cổ đại trên lưng voi Zunesha của tộc người thú Mink." },
      { id: "whale_forest", name: "Rừng Cây Cá Voi (Road Poneglyph)", gx: 7.4, gy: 3.8, desc: "Cây cổ thụ hình cá voi cất giữ phiến đá đỏ dẫn đường tới Laugh Tale." }
    ],
    buildings: [
      { id: "whale_tree", name: "Cây Cá Voi Cổ Đại (Road Poneglyph #1)", type: "tree", gx: 7.2, gy: 3.4, w: 2.8, d: 2.4, h: 4.5, color: "#1d4ed8", roofColor: "#22c55e", village: "Rừng Cá Voi", desc: "Bên trong thân cây ẩn giấu mật thất chứa Road Poneglyph Đỏ đầu tiên." },
      { id: "kurau_city", name: "Thành Phố Claw (Tộc Mink)", type: "village_cluster", gx: 3.6, gy: 6.6, w: 2.4, d: 1.8, h: 1.8, color: "#fef3c7", roofColor: "#0d9488", village: "Công Quốc Mokomo", desc: "Những ngôi nhà vòm trắng chịu cơn mưa phun trào Rain-Ruption mỗi ngày hai lần." },
      { id: "rightbelly_fort", name: "Pháo Đài Phải (Inuarashi & Nekomamushi)", type: "castle", gx: 7.8, gy: 7.6, w: 2.0, d: 1.8, h: 2.4, color: "#fed7aa", roofColor: "#b45309", village: "Zou", desc: "Nơi hai vị Vua Ngày & Đêm bắt tay hòa giải trước Momonosuke." }
    ],
    pirates: [
      { key: "carrot", name: "Carrot (Tộc Mink)", faction: "ally", role: "Nữ chiến binh Sulong · Vua tương lai Zou", bounty: "Đồng minh", gx: 4.2, gy: 5.4, quote: "Garchu!! Cho tớ đi phiêu lưu cùng nhé!" },
      { key: "nekomamushi", name: "Nekomamushi (Vua Đêm)", faction: "ally", role: "Cửu Hồng Bao · Thủ lĩnh Đêm", bounty: "Hộ vệ Rừng Cá Voi", gx: 6.4, gy: 4.8, quote: "Raizo vẫn bình an vô sự!!" },
      { key: "inuarashi", name: "Inuarashi (Vua Ngày)", faction: "ally", role: "Cửu Hồng Bao · Thủ lĩnh Ngày", bounty: "Đồng minh", gx: 7.6, gy: 6.4, quote: "Chúng ta đã là huynh đệ suốt hàng trăm năm!" },
      { key: "luffy", name: "Monkey D. Luffy", faction: "strawhat", role: "Nghe thấy tiếng nói của Zunesha", bounty: "500,000,000 Belly", gx: 5.2, gy: 7.4, quote: "Tôi sẽ tự tay đưa Sanji trở về!" }
    ]
  },
  {
    id: "whole_cake",
    order: 27,
    name: "Whole Cake Island",
    nameVi: "Đảo Bánh Ngọt Totto Land (Big Mom)",
    sagaId: "whole_cake",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 825–902",
    episodes: "Tập 783–877",
    ship: "Thousand Sunny",
    worldPos: { x: 938, y: 245 },
    bountyUpdate: "Luffy 1.5 TỶ Belly ('Ngũ Hoàng Biển Cả') · Jinbe chính thức gia nhập!",
    theme: {
      water: "#db2777", waterLight: "#f472b6", land: "#fbcfe8", landSide: "#be185d",
      sand: "#fef08a", path: "#f9a8d4", sky: "#3b0764", weather: "sunny"
    },
    summary: "Đột nhập lãnh địa 34 hòn đảo bánh kẹo Totto Land của Tứ Hoàng Big Mom để giải cứu Sanji khỏi đám cưới chính trị với gia tộc Germa 66. Brook xuất thần sao chép Road Poneglyph, Jinbe chính thức tuyên bố rời băng Big Mom gia nhập Mũ Rơm, và Luffy chiến đấu 11 tiếng trong Thế Giới Gương đánh thức Haki Quan Sát Nhìn Thấy Tương Lai (Gear 4 Snakeman) hạ gục Charlotte Katakuri.",
    villages: [
      { id: "sweet_city", name: "Thành Phố Ngọt Sweet City", gx: 4.6, gy: 7.4, desc: "Thành phố kẹo ngọt nơi mọi ngôi nhà làm bằng bánh kem và có linh hồn Homies." },
      { id: "cacao_island", name: "Đảo Cacao (Tiệm Sô-cô-la Pudding)", gx: 9.0, gy: 4.6, desc: "Nơi Sanji làm chiếc bánh cưới ngon nhất thế giới và chờ Luffy bước ra từ chiếc gương." },
      { id: "seduction_woods", name: "Rừng Quyến Rũ (Seducing Woods)", gx: 1.8, gy: 5.5, desc: "Khu rừng cây biết nói nơi Luffy giao chiến với Charlotte Cracker." }
    ],
    buildings: [
      { id: "whole_cake_chateau", name: "Lâu Đài Bánh Kem Whole Cake Chateau", type: "palace", gx: 5.0, gy: 3.3, w: 3.2, d: 2.6, h: 4.8, color: "#fdf2f8", roofColor: "#ec4899", village: "Đảo Bánh", desc: "Tòa lâu đài bánh gato khổng lồ nơi diễn ra Tiệc Trà Đẫm Máu và kho Poneglyph của Big Mom." },
      { id: "sweet_houses", name: "Làng Bánh Kẹo Sweet City", type: "village_cluster", gx: 4.6, gy: 6.8, w: 2.2, d: 1.6, h: 1.5, color: "#fce7f3", roofColor: "#f43f5e", village: "Sweet City", desc: "Những ngôi nhà bánh gừng, kẹo bông và dòng sông nước ép trái cây." },
      { id: "mirror_world", name: "Cổng Gương Thế Giới Gương (vs Katakuri)", type: "gate", gx: 1.8, gy: 4.9, w: 1.8, d: 1.4, h: 3.0, color: "#c084fc", roofColor: "#38bdf8", village: "Thế Giới Gương", desc: "Đấu trường nơi Luffy Gear 4 Snakeman vượt qua giới hạn trước Katakuri." },
      { id: "cacao_town", name: "Thị Trấn Sô-cô-la Cacao", type: "house", gx: 9.0, gy: 4.1, w: 1.8, d: 1.5, h: 1.6, color: "#78350f", roofColor: "#f59e0b", village: "Đảo Cacao", desc: "Quán cà phê Caramel của Pudding và nơi băng Mặt Trời bảo vệ Sunny rút lui." }
    ],
    pirates: [
      { key: "big_mom", name: "Tứ Hoàng Big Mom (Charlotte Linlin)", faction: "yonko", role: "Nữ Vương Totto Land (Soru Soru)", bounty: "4,388,000,000 Belly", gx: 5.5, gy: 3.4, quote: "WEDDING CAKEEE!! Mamamama!!" },
      { key: "katakuri", name: "Charlotte Katakuri", faction: "yonko", role: "Tư Lệnh Ngọt mạnh nhất (Mochi Mochi)", bounty: "1,057,000,000 Belly", gx: 7.8, gy: 5.0, quote: "Liệu một ngày nào đó cậu sẽ quay lại hạ gục Big Mom chứ?" },
      { key: "smoothie", name: "Charlotte Smoothie", faction: "yonko", role: "Tư Lệnh Ngọt (Shibo Shibo)", bounty: "932,000,000 Belly", gx: 4.2, gy: 3.0, quote: "Vắt kiệt mọi kẻ xâm nhập Lâu Đài Bánh!" },
      { key: "cracker", name: "Charlotte Cracker", faction: "yonko", role: "Tư Lệnh Ngọt (Bisu Bisu)", bounty: "860,000,000 Belly", gx: 2.4, gy: 4.5, quote: "Một vết xước nhỏ ta cũng không chịu nổi!" },
      { key: "perospero", name: "Charlotte Perospero", faction: "yonko", role: "Trưởng Nam · Bộ Trưởng Kẹo", bounty: "700,000,000 Belly", gx: 6.7, gy: 3.6, quote: "Perorin~ Biến tất cả thành kẹo nào!" },
      { key: "oven", name: "Charlotte Oven", faction: "yonko", role: "Bộ Trưởng Nhiệt (Netsu Netsu)", bounty: "300,000,000 Belly", gx: 8.4, gy: 7.0, quote: "Ta sẽ đun sôi cả vùng biển Đảo Cacao!" },
      { key: "daifuku", name: "Charlotte Daifuku", faction: "yonko", role: "Bộ Trưởng Đậu (Hoya Hoya)", bounty: "300,000,000 Belly", gx: 6.8, gy: 6.4, quote: "Thần Đèn — chém nát chúng đi!" },
      { key: "brulee", name: "Charlotte Brûlée", faction: "yonko", role: "Chủ Nhân Thế Giới Gương (Mira Mira)", bounty: "Gia tộc Charlotte", gx: 8.6, gy: 4.4, quote: "Wihihi! Anh Katakuri chưa bao giờ ngã lưng xuống đất!" },
      { key: "pudding", name: "Charlotte Pudding", faction: "ally", role: "Tiệm Sô-cô-la Cacao · Bộ Tộc 3 Mắt", bounty: "Totto Land", gx: 7.6, gy: 8.2, quote: "Cảm ơn anh vì đã nói đôi mắt này rất đẹp, Sanji..." },
      { key: "bege", name: "Capone 'Gang' Bege", faction: "supernova", role: "Thuyền Trưởng Băng Fire Tank (Shiro Shiro)", bounty: "350,000,000 Belly", gx: 3.2, gy: 6.0, quote: "Liên minh ám sát Tứ Hoàng Big Mom bắt đầu!" },
      { key: "reiju", name: "Vinsmoke Reiju (Poison Pink)", faction: "ally", role: "Công Chúa Germa 66 · Chị Gái Sanji", bounty: "Germa 66", gx: 4.5, gy: 5.4, quote: "Hãy sống tự do bên những người bạn thật sự nhé, Sanji!" },
      { key: "judge", name: "Vinsmoke Judge", faction: "villain", role: "Vua Vương Quốc Germa 66", bounty: "Germa 66", gx: 2.2, gy: 7.4, quote: "Khoa học Germa là vô địch!" },
      { key: "ichiji", name: "Vinsmoke Ichiji (Sparking Red)", faction: "villain", role: "Hoàng Tử Cả Germa 66", bounty: "Germa 66", gx: 3.4, gy: 8.2, quote: "Sparking Valkyrie!" },
      { key: "pedro", name: "Pedro (Báo Đen Tộc Mink)", faction: "ally", role: "Đội Trưởng Hộ Vệ · Người Mở Bình Minh", bounty: "382,000,000 Belly", gx: 5.4, gy: 8.0, quote: "Mỗi người đều có thời khắc tỏa sáng — hãy tiến lên, băng Mũ Rơm!" },
      { key: "sanji", name: "Vinsmoke Sanji", faction: "strawhat", role: "Khóc dưới mưa: Tôi muốn về Sunny!", bounty: "330M → 1.032B Belly", gx: 4.8, gy: 6.8, quote: "Tôi muốn quay về Thousand Sunny!!" },
      { key: "luffy", name: "Luffy (Gear 4 Snakeman)", faction: "strawhat", role: "Ngũ Hoàng Biển Cả", bounty: "1,500,000,000 Belly", gx: 6.2, gy: 5.8, quote: "Không có cậu, tôi không thể trở thành Vua Hải Tặc!" },
      { key: "brook", name: "Brook (MVP Đảo Bánh)", faction: "strawhat", role: "Đứng trước Tứ Hoàng sao chép Poneglyph", bounty: "83M → 383M Belly", gx: 3.6, gy: 4.2, quote: "Gọi một Tứ Hoàng là 'tiểu thư' thật tuyệt, Yohohoho!" },
      { key: "jinbe", name: "Jinbe (Rời Băng Big Mom)", faction: "strawhat", role: "Lái Tàu Chính Thức Băng Mũ Rơm", bounty: "438M → 1.1B Belly", gx: 5.8, gy: 4.6, quote: "Thành viên của Vua Hải Tặc tương lai sao phải sợ Tứ Hoàng!" }
    ]
  },
  {
    id: "levely",
    order: 28,
    name: "Levely (Mary Geoise)",
    nameVi: "Thánh Địa Mary Geoise (Hội Nghị Levely)",
    sagaId: "whole_cake",
    sea: "Đỉnh Red Line",
    chapters: "Chap 903–908",
    episodes: "Tập 878–889",
    ship: "Thang máy Bondola Red Port",
    worldPos: { x: 785, y: 120 },
    bountyUpdate: "Xóa bỏ chế độ Thất Vũ Hải · Lộ diện Vua Thế Giới IMU!",
    theme: {
      water: "#bae6fd", waterLight: "#e0f2fe", land: "#f8fafc", landSide: "#cbd5e1",
      sand: "#fef3c7", path: "#eab308", sky: "#1e1b4b", weather: "clouds"
    },
    summary: "50 quốc vương tề tựu tại Thánh Địa Mary Geoise trên đỉnh Red Line. Hội nghị quyết định bãi bỏ hoàn toàn hệ thống Thất Vũ Hải, Quân Cách Mạng của Sabo đột nhập giải cứu Kuma, và bí mật chấn động nhất thế giới lộ diện: Ngai Vàng Trống thực chất có một chủ nhân tối cao — IMU cùng chiếc Mũ Rơm khổng lồ đóng băng.",
    villages: [
      { id: "pangaea", name: "Lâu Đài Pangaea & Phòng Ngai Vàng Trống", gx: 5.5, gy: 3.6, desc: "Trung tâm quyền lực tối cao của Chính Phủ Thế Giới và Ngũ Lão Tinh." },
      { id: "domain_gods", name: "Thánh Khu Thiên Long Nhân", gx: 3.2, gy: 7.4, desc: "Nơi ở xa hoa của giới quý tộc thế giới và Kỵ Sĩ Thánh (God's Knights)." }
    ],
    buildings: [
      { id: "pangaea_castle", name: "Lâu Đài Pangaea (Ngai Vàng Trống & Imu)", type: "palace", gx: 5.5, gy: 2.8, w: 3.4, d: 2.6, h: 4.8, color: "#f8fafc", roofColor: "#eab308", village: "Mary Geoise", desc: "Lâu đài nguy nga nơi Ngũ Lão Tinh quỳ gối trước Imu và ẩn chứa Mũ Rơm khổng lồ." },
      { id: "room_of_flowers", name: "Vườn Hoa Cấm Của Imu", type: "dome", gx: 8.4, gy: 4.6, w: 1.8, d: 1.6, h: 2.2, color: "#86efac", roofColor: "#f472b6", village: "Lâu Đài Pangaea", desc: "Khu vườn bí mật nơi Imu cắt nát ảnh truy nã của Luffy, Râu Đen và Shirahoshi." },
      { id: "social_plaza", name: "Quảng Trường Giao Lưu 50 Quốc Vương", type: "village_cluster", gx: 3.4, gy: 7.2, w: 2.4, d: 1.8, h: 1.6, color: "#fef3c7", roofColor: "#3b82f6", village: "Thánh Khu", desc: "Nơi Vivi, Shirahoshi và Rebecca kết bạn vì cùng mang ơn Luffy." }
    ],
    pirates: [
      { key: "imu", name: "Imu (Vua Thế Giới)", faction: "holyknight", role: "Kẻ ngồi trên Ngai Vàng Trống", bounty: "Bí mật tối cao", gx: 5.5, gy: 4.4, quote: "Ánh sáng nào cần bị xóa khỏi lịch sử lần này?" },
      { key: "sabo", name: "Sabo (Hỏa Đế)", faction: "ally", role: "Đột nhập Mary Geoise cứu Kuma", bounty: "Quân Cách Mạng", gx: 3.8, gy: 6.4, quote: "Chúng ta tuyên chiến với Thiên Long Nhân!" },
      { key: "shanks", name: "Shanks (hoặc Shamrock?)", faction: "yonko", role: "Gặp Ngũ Lão Tinh nói về 'một hải tặc'", bounty: "Bí ẩn", gx: 7.6, gy: 6.2, quote: "Tôi muốn nói chuyện về một tên hải tặc..." }
    ]
  },

  // ==================== 10. WANO COUNTRY SAGA ====================
  {
    id: "wano",
    order: 29,
    name: "Wano Country & Onigashima",
    nameVi: "Wano Quốc & Đảo Quỷ Onigashima (Gear 5 Nika!)",
    sagaId: "wano",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 909–1057",
    episodes: "Tập 890–1085",
    ship: "Thousand Sunny",
    worldPos: { x: 912, y: 345 },
    bountyUpdate: "LUFFY 3 TỶ BELLY — CHÍNH THỨC LÊN NGÔI TỨ HOÀNG! (Gear 5 Thần Mặt Trời Nika)",
    theme: {
      water: "#1e3a8a", waterLight: "#38bdf8", land: "#fda4af", landSide: "#9f1239",
      sand: "#fef3c7", path: "#d97706", sky: "#2e1065", weather: "sakura"
    },
    summary: "Đất nước Samurai đóng cửa suốt 800 năm dưới ách thống trị của Tứ Hoàng Kaido và Shogun Orochi. Cả băng thâm nhập các vùng Kuri, Hoa Đô, Nhà tù Udon, Ringo trước khi 5.400 chiến binh tập kích Đảo Quỷ Onigashima trong đêm Lễ Hội Lửa. Zoro thức tỉnh Haki Bá Vương với kiếm Enma, Sanji đánh thức Ifrit Jambe, Law & Kid hạ gục Big Mom, và Luffy thức tỉnh Trái Hito Hito no Mi Model: NIKA — GEAR 5 đánh bay Kaido, mở ra kỷ nguyên Tứ Hoàng mới!",
    villages: [
      { id: "flower_capital", name: "Hoa Đô (Flower Capital)", gx: 5.3, gy: 3.6, desc: "Kinh đô rực rỡ hoa anh đào, nơi tổ chức Lễ Hội Lửa thả hàng nghìn đèn trời cầu nguyện." },
      { id: "kuri_okobore", name: "Vùng Kuri · Làng Okobore & Làng Amigasa", gx: 3.6, gy: 7.8, desc: "Nơi Luffy gặp cô bé O-Tama và hứa sẽ biến Wano thành nơi ai cũng được ăn no." },
      { id: "udon_prison", name: "Mỏ Tù Udon (Luyện Haki Ryuo)", gx: 1.6, gy: 4.1, desc: "Nơi Luffy học Haki Vũ Trang cao cấp Ryuo từ lão Hyogoro." },
      { id: "onigashima", name: "Đảo Quỷ Onigashima (Vòm Đầu Lâu Bay)", gx: 7.3, gy: 8.3, desc: "Pháo đài đầu lâu khổng lồ ngoài khơi — nơi Gear 5 Sun God Nika ra đời!" }
    ],
    buildings: [
      { id: "onigashima_skull", name: "Vòm Đầu Lâu Onigashima (Đỉnh Chiến Kaido)", type: "skull_dome", gx: 7.3, gy: 7.7, w: 3.0, d: 2.6, h: 4.8, color: "#e2e8f0", roofColor: "#7c3aed", village: "Onigashima", desc: "Trên đỉnh mái vòm, Trống Giải Phóng vang lên đánh thức Thần Mặt Trời Nika (Gear 5)!" },
      { id: "flower_castle", name: "Lâu Đài Shogun Hoa Đô (Lâu Đài Orochi)", type: "pagoda", gx: 5.6, gy: 3.0, w: 2.4, d: 2.2, h: 4.0, color: "#fef2f2", roofColor: "#e11d48", village: "Hoa Đô", desc: "Lâu đài 5 tầng uy nghiêm giữa kinh đô ngập tràn hoa anh đào." },
      { id: "okobore_village", name: "Làng Okobore & Làng Amigasa (Kuri)", type: "village_cluster", gx: 3.7, gy: 7.3, w: 2.0, d: 1.6, h: 1.3, color: "#fed7aa", roofColor: "#92400e", village: "Vùng Kuri", desc: "Ngôi làng nhỏ của O-Tama, O-Kiku và thợ rèn Hitetsu (Sukiyaki)." },
      { id: "udon_mine", name: "Nhà Tù Khai Thác Udon", type: "prison", gx: 1.6, gy: 3.6, w: 2.2, d: 1.8, h: 2.2, color: "#78350f", roofColor: "#ea580c", village: "Udon", desc: "Đấu trường Sumo địa ngục nơi Luffy luyện thành Haki Ryuo." },
      { id: "mt_fuji_wano", name: "Núi Phú Sĩ Wano & Cổng Torii", type: "shrine", gx: 4.1, gy: 1.3, w: 2.0, d: 1.8, h: 2.8, color: "#dc2626", roofColor: "#fda4af", village: "Trung Tâm Wano", desc: "Ngọn núi thiêng cất giấu Vũ Khí Cổ Đại Pluton dưới đáy hồ cổ." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (GEAR 5 · Thần Mặt Trời Nika)", faction: "strawhat", role: "TỨ HOÀNG MỚI · Joy Boy tái sinh", bounty: "3,000,000,000 Belly", gx: 7.4, gy: 4.2, quote: "Đây là đỉnh cao của ta!! GEAR FIFTH!!" },
      { key: "kaido", name: "Tứ Hoàng Kaido Bách Thú", faction: "yonko", role: "Sinh vật mạnh nhất thế giới (Uo Uo)", bounty: "4,611,100,000 Belly", gx: 8.8, gy: 3.4, quote: "Worororo! Chỉ có Haki mới vượt qua tất cả!" },
      { key: "oden", name: "Kozuki Oden (Huyền Thoại Wano)", faction: "ally", role: "Lãnh Chúa Kuri · Nhị Kiếm Phái Oden", bounty: "Cựu Băng Roger & Râu Trắng", gx: 3.6, gy: 3.2, quote: "Oden sẽ không phải là Oden nếu không được đun sôi!!" },
      { key: "king", name: "King Hỏa Hoạn (Tộc Lunaria)", faction: "yonko", role: "Tam Tai Mạnh Nhất Băng Bách Thú", bounty: "1,390,000,000 Belly", gx: 8.4, gy: 2.0, quote: "Kaido mới là người sẽ trở thành Vua Hải Tặc!" },
      { key: "queen", name: "Queen Bệnh Dịch (Cyborg)", faction: "yonko", role: "Tam Tai Băng Bách Thú · MADS", bounty: "1,320,000,000 Belly", gx: 7.8, gy: 6.4, quote: "Zoom Zoom Zoom! Công nghệ Germa cũng không bằng ta!" },
      { key: "jack", name: "Jack Hạn Hán (Ma Mút)", faction: "yonko", role: "Tam Tai Băng Bách Thú", bounty: "1,000,000,000 Belly", gx: 6.4, gy: 7.8, quote: "Hủy diệt toàn bộ những kẻ cản đường Băng Bách Thú!" },
      { key: "ulti", name: "Ulti (Tobi Roppo)", faction: "yonko", role: "Phi Lục Bào (Pachycephalosaurus)", bounty: "400,000,000 Belly", gx: 9.2, gy: 5.0, quote: "Pay-tan!! Đứa nào dám đụng tới em trai ta?!" },
      { key: "whos_who", name: "Who's-Who (Tobi Roppo)", faction: "yonko", role: "Cựu CP9 · Phi Lục Bào", bounty: "546,000,000 Belly", gx: 9.0, gy: 6.6, quote: "Ngươi có biết truyền thuyết về Thần Mặt Trời Nika không?" },
      { key: "black_maria", name: "Black Maria (Tobi Roppo)", faction: "yonko", role: "Phi Lục Bào · Lầu Xanh Onigashima", bounty: "480,000,000 Belly", gx: 6.8, gy: 2.4, quote: "Lưới nhện này không ai thoát được đâu!" },
      { key: "x_drake", name: "X Drake (SWORD · Siêu Tân Tinh)", faction: "marine", role: "Đội Trưởng Biệt Đội Mật SWORD", bounty: "222,000,000 Belly", gx: 5.6, gy: 3.4, quote: "Tôi là kẻ đơn độc, xin hãy để tôi chiến đấu cùng phe các anh!" },
      { key: "killer", name: "Killer (Võ Sĩ Đồ Sát)", faction: "supernova", role: "Phó Thuyền Trưởng Băng Kid", bounty: "200,000,000 Belly", gx: 7.4, gy: 5.4, quote: "Fafafafa! Thuyền trưởng của ta mới là Vua Hải Tặc!" },
      { key: "zoro", name: "Zoro (Vua Địa Ngục · Enma)", faction: "strawhat", role: "Đánh bại King Hỏa Hoạn", bounty: "1,111,000,000 Belly", gx: 6.4, gy: 3.8, quote: "Tam Kiếm Phái — Vua Địa Ngục!" },
      { key: "sanji", name: "Sanji (Ifrit Jambe)", faction: "strawhat", role: "Đánh bại Queen Bệnh Dịch", bounty: "1,032,000,000 Belly", gx: 5.4, gy: 5.6, quote: "Lửa xanh Ifrit Jambe — Boeuf Burst!!" },
      { key: "yamato", name: "Yamato (Hộ Vệ Wano Quốc)", faction: "ally", role: "Con Kaido · Bảo vệ Wano", bounty: "Đồng đội danh dự", gx: 4.8, gy: 2.4, quote: "Ta là Kozuki Oden! Ta sẽ bảo vệ Wano!" },
      { key: "momonosuke", name: "Shogun Kozuki Momonosuke", faction: "ally", role: "Tướng Quân Vĩ Đại Wano Quốc", bounty: "Shogun Wano", gx: 4.0, gy: 4.8, quote: "Tên ta là Kozuki Momonosuke — Shogun của Wano Quốc!" },
      { key: "hiyori", name: "Kozuki Hiyori (Komurasaki)", faction: "ally", role: "Công Chúa Wano · Trao kiếm Enma cho Zoro", bounty: "Gia tộc Kozuki", gx: 3.2, gy: 5.4, quote: "Bình minh của Wano cuối cùng cũng đã tới!" },
      { key: "kinemon", name: "Kin'emon Cáo Lửa", faction: "ally", role: "Thủ Lĩnh Cửu Hồng Bao", bounty: "Cửu Hồng Bao", gx: 2.6, gy: 6.6, quote: "Hãy gánh Wano Quốc trên lưng ngươi, Luffy-dono!" },
      { key: "okiku", name: "Kikunojo (O-Kiku Tuyết Tàn)", faction: "ally", role: "Kiếm Sĩ Cửu Hồng Bao · Làng Okobore", bounty: "Cửu Hồng Bao", gx: 2.0, gy: 7.4, quote: "Trái tim tại hạ là một người phụ nữ!" },
      { key: "otama", name: "O-Tama (Làng Amigasa)", faction: "ally", role: "Kibi Dango · Thu phục quân Gifters", bounty: "Kunoichi tương lai", gx: 2.6, gy: 8.6, quote: "Anh Luffy đã hứa Wano sẽ là nơi ai cũng được ăn no!" },
      { key: "orochi", name: "Kurozumi Orochi", faction: "villain", role: "Shogun Độc Tài (Hebi Hebi: Yamata no Orochi)", bounty: "Bạo chúa Wano", gx: 4.6, gy: 6.4, quote: "Wano này sẽ cháy rụi cùng ta!" },
      { key: "law", name: "Trafalgar Law", faction: "supernova", role: "Cùng Kid hạ Tứ Hoàng Big Mom", bounty: "3,000,000,000 Belly", gx: 6.4, gy: 6.4, quote: "K-ROOM: Puncture Wille!!" },
      { key: "kid", name: "Eustass Captain Kid", faction: "supernova", role: "Damned Punk hạ Big Mom", bounty: "3,000,000,000 Belly", gx: 5.6, gy: 7.4, quote: "DAMNED PUNK!!" }
    ]
  },

  // ==================== 11. FINAL SAGA (EGGHEAD -> ELBAPH) ====================
  {
    id: "egghead",
    order: 30,
    name: "Egghead Island",
    nameVi: "Đảo Tương Lai Egghead (Dr. Vegapunk & Ngũ Lão Tinh)",
    sagaId: "final_saga",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 1058–1125",
    episodes: "Tập 1086–1155+",
    ship: "Thousand Sunny & Tàu Khổng Lồ Great Eirik",
    worldPos: { x: 880, y: 428 },
    bountyUpdate: "Lộ diện 5 Ngũ Lão Tinh Yokai · Vegapunk tiết lộ Thế Giới Sắp Chìm!",
    theme: {
      water: "#0369a1", waterLight: "#22d3ee", land: "#38bdf8", landSide: "#0284c7",
      sand: "#e0f2fe", path: "#a855f7", sky: "#090d24", weather: "cyber"
    },
    summary: "Mở màn Final Saga! Băng Mũ Rơm đặt chân lên Đảo Tương Lai đi trước thời đại 500 năm của thiên tài Dr. Vegapunk và 6 vệ tinh. Cuộc bao vây lớn nhất lịch sử Hải quân (100 chiến hạm, Đô đốc Kizaru và cả 5 Ngũ Lão Tinh dạng Yokai!) nổ ra. Quá khứ đẫm nước mắt của Bartholomew Kuma và Jewelry Bonney được hé lộ, Vegapunk phát sóng toàn cầu sự thật thế giới đang chìm xuống biển, người máy cổ đại Emet giải phóng nút thắt Haki Bá Vương của Joy Boy giúp băng Mũ Rơm cùng Dorry & Brogy tiến thẳng tới Elbaf!",
    villages: [
      { id: "fabiriophase", name: "Tầng Mặt Đất Fabiriophase (Thành Phố Tương Lai)", gx: 3.6, gy: 7.4, desc: "Đô thị Hologram với máy nấu ăn tự động, quái thú biển cơ khí và nhà máy sản xuất Pacifista." },
      { id: "labophase", name: "Tầng Mây Labophase & Punk Records", gx: 6.0, gy: 3.0, desc: "Phòng thí nghiệm tối tân trên đảo mây cùng bộ não khổng lồ Punk Records của Vegapunk." }
    ],
    buildings: [
      { id: "punk_records", name: "Đỉnh Quả Trứng Punk Records (Bộ Não Vegapunk)", type: "dome", gx: 5.8, gy: 2.6, w: 3.0, d: 2.6, h: 4.8, color: "#f8fafc", roofColor: "#38bdf8", village: "Labophase", desc: "Công trình hình vỏ trứng khổng lồ chứa bộ não lưu trữ tri thức nhân loại và Lò Năng Lượng Mother Flame." },
      { id: "labophase_ring", name: "Vòng Tầng Mây Labophase (Frontier Dome)", type: "lab", gx: 8.2, gy: 4.8, w: 2.2, d: 1.8, h: 2.6, color: "#c084fc", roofColor: "#22d3ee", village: "Labophase", desc: "Hệ thống khiên laser bảo vệ khu nghiên cứu nơi Luffy tái đấu Rob Lucci (Awakened)." },
      { id: "fabirio_city", name: "Đô Thị Tương Lai Fabiriophase", type: "village_cluster", gx: 3.2, gy: 7.2, w: 2.2, d: 1.6, h: 1.8, color: "#e0f2fe", roofColor: "#ec4899", village: "Fabiriophase", desc: "Khu phố khoa học với những căn nhà bóng kính và hologram quái vật." },
      { id: "emet_giant", name: "Người Máy Cổ Đại Emet (Haki Joy Boy)", type: "tower", gx: 7.6, gy: 7.8, w: 1.8, d: 1.6, h: 3.6, color: "#64748b", roofColor: "#f59e0b", village: "Bờ Biển Egghead", desc: "Chiến binh sắt 900 năm tuổi giải phóng nút thắt Haki Bá Vương của Joy Boy quét sạch Ngũ Lão Tinh." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy Gear 5 (Egghead)", faction: "strawhat", role: "Đối đầu Đô đốc Kizaru & 5 Ngũ Lão Tinh", bounty: "3,000,000,000 Belly", gx: 5.6, gy: 5.0, quote: "Mục tiêu của ta là đưa ông già đầu táo thoát khỏi đảo này!" },
      { key: "vegapunk", name: "Dr. Vegapunk (Stella)", faction: "ally", role: "Nhà khoa học thiên tài nhất thế giới", bounty: "6 Vệ tinh", gx: 4.4, gy: 4.0, quote: "Thế giới này... sắp chìm hoàn toàn xuống đáy đại dương!!" },
      { key: "bonney", name: "Jewelry Bonney (Tương Lai Nika)", faction: "supernova", role: "Con gái Kuma · Toshi Toshi no Mi", bounty: "320,000,000 Belly", gx: 3.4, gy: 6.2, quote: "Distorted Future: Một tương lai nơi tớ tự do như Nika!" },
      { key: "saturn", name: "Thánh Jaygarcia Saturn (Ngũ Lão Tinh)", faction: "holyknight", role: "Thần Khoa Học Quốc Phòng (Gyuki)", bounty: "Chính Phủ Thế Giới", gx: 7.8, gy: 6.0, quote: "Côn trùng thì đừng mơ hiểu được ý chí của thần!" },
      { key: "dorry", name: "Dorry & Brogy (Băng Hải Tặc Khổng Lồ)", faction: "giant", role: "Đến đón Thần Mặt Trời về Elbaf!", bounty: "1.8B Belly mỗi người", gx: 8.6, gy: 8.4, quote: "Chúng ta đến đón ngươi tới Elbaf đây, Mũ Rơm!!" }
    ]
  },
  {
    id: "hachinosu_winner",
    order: 31,
    name: "Thế Giới Biến Động (Hachinosu & Winner)",
    nameVi: "Đảo Hải Tặc Hachinosu & Trận Chiến Các Tứ Hoàng",
    sagaId: "final_saga",
    sea: "New World (Tân Thế Giới)",
    chapters: "Chap 1063–1126",
    episodes: "Song song Egghead",
    ship: "Hạm đội các Tứ Hoàng & Cross Guild",
    worldPos: { x: 822, y: 398 },
    bountyUpdate: "Shanks hạ Kid (Kamusari) · Râu Đen hạ Law · Garp tấn công Hachinosu cứu Koby!",
    theme: {
      water: "#0f172a", waterLight: "#334155", land: "#475569", landSide: "#1e293b",
      sand: "#94a3b8", path: "#64748b", sky: "#090d16", weather: "storm"
    },
    summary: "Song song với biến cố Egghead, Tân Thế Giới rung chuyển dữ dội: Shanks Tóc Đỏ tung một đòn Kamusari hủy diệt hoàn toàn băng Eustass Kid ngay ngoài khơi Elbaf; Râu Đen đánh bại Trafalgar Law tại Đảo Winner; Anh hùng Garp dẫn đội SWORD thả Galaxy Impact xuống Đảo Hải Tặc Hachinosu cứu Koby (Honesty Impact!), còn Cross Guild (Buggy–Mihawk–Crocodile) treo thưởng truy sát Hải quân!",
    villages: [
      { id: "hachinosu_city", name: "Thành Phố Đầu Lâu Hachinosu (Tổ Ong)", gx: 5.5, gy: 4.5, desc: "Đảo Hải Tặc — sào huyệt cũ của Rocks D. Xebec, nay là tổng hành dinh của Tứ Hoàng Râu Đen." },
      { id: "karai_bari", name: "Cảng Cross Guild & Đảo Winner", gx: 8.4, gy: 7.4, desc: "Chiến trường biến động của các Tứ Hoàng tranh đoạt Road Poneglyph." }
    ],
    buildings: [
      { id: "hachinosu_skull", name: "Núi Đá Đầu Lâu Hachinosu (Avalo Pizarro)", type: "skull_dome", gx: 5.5, gy: 2.8, w: 3.2, d: 2.6, h: 4.6, color: "#64748b", roofColor: "#1e293b", village: "Hachinosu", desc: "Ngọn núi đá đầu lâu khổng lồ bị Garp đập tan quảng trường bằng Galaxy Impact." },
      { id: "pirate_slums", name: "Khu Phố Hải Tặc Tổ Ong", type: "village_cluster", gx: 3.2, gy: 7.2, w: 2.2, d: 1.6, h: 1.5, color: "#475569", roofColor: "#7c3aed", village: "Hachinosu", desc: "Nơi tụ tập hàng nghìn hải tặc dưới trướng 10 Thuyền trưởng Titanic của Râu Đen." },
      { id: "sword_ship", name: "Chiến Hạm Hải Quân SWORD (Garp & Koby)", type: "ship", gx: 8.2, gy: 7.6, w: 2.4, d: 1.3, h: 2.0, color: "#f8fafc", roofColor: "#2563eb", village: "Vịnh Hachinosu", desc: "Con tàu giải cứu con tin dưới sự yểm trợ của cú đấm Honesty Impact từ Koby." }
    ],
    pirates: [
      { key: "garp", name: "Monkey D. Garp (Galaxy Impact)", faction: "marine", role: "Anh hùng Hải quân · Mở đường cho tương lai", bounty: "3B (Cross Guild)", gx: 5.4, gy: 5.4, quote: "GALAXY IMPACT!! Koby là tương lai của Hải quân!" },
      { key: "koby", name: "Đại tá Koby (Honesty Impact)", faction: "marine", role: "Anh hùng Sự kiện Cảng Rocky · SWORD", bounty: "500M (Cross Guild)", gx: 7.4, gy: 6.4, quote: "HONESTY IMPACT!! Em sẽ không để mọi người chết đâu!" },
      { key: "kuzan", name: "Kuzan (Thuyền trưởng Đội 10 Râu Đen)", faction: "yonko", role: "Cựu Đô đốc đối đầu sư phụ Garp", bounty: "Băng Râu Đen", gx: 4.0, gy: 5.0, quote: "Sư phụ, thầy vẫn hay dạy phải sống theo cách mình muốn mà!" },
      { key: "blackbeard", name: "Tứ Hoàng Râu Đen (Teach)", faction: "yonko", role: "Chúa tể Hachinosu · Đánh bại Law", bounty: "3,996,000,000 Belly", gx: 6.8, gy: 3.8, quote: "Zehahaha! Đảo Hải Tặc sẽ trở thành một vương quốc!" }
    ]
  },
  {
    id: "elbaf",
    order: 32,
    name: "Elbaph (Elbaf — Warland)",
    nameVi: "Vương Quốc Người Khổng Lồ Elbaf (Chap Hiện Tại!)",
    sagaId: "final_saga",
    sea: "New World (Elbaph)",
    chapters: "Chap 1126–Hiện tại (2025–2026)",
    episodes: "Arc mới nhất Manga!",
    ship: "Great Eirik & Thousand Sunny",
    worldPos: { x: 948, y: 492 },
    bountyUpdate: "Lộ diện Hoàng tử Loki · Hội ngộ Jaguar D. Saul · Scopper Gaban · Kỵ Sĩ Thánh (Shamrock, Gunko, Sommers, Killingham)!",
    theme: {
      water: "#0c4a6e", waterLight: "#38bdf8", land: "#15803d", landSide: "#14532d",
      sand: "#fde68a", path: "#b45309", sky: "#172554", weather: "norse"
    },
    summary: "Elbaph (Warland), quê hương người khổng lồ và đích đến trong mơ của Usopp, được chia thành Minh Giới (Underworld), Dương Giới (Sun World) và Thiên Giới trên Bảo Thụ Adam. Minh Giới có nơi giam Loki và lâu đài chứa mô hình Land of Gods của Road. Dương Giới có Làng Phía Tây, lâu đài Aurust, Thư Viện Cú và Trường Hải Tượng. Sheep’s House thuộc hồi tưởng thời thơ ấu của Charlotte Linlin. Kỵ Sĩ Thánh xâm nhập Elbaph trong hành trình của băng Mũ Rơm.",
    villages: [
      { id: "underworld_elbaf", name: "Tầng 1: Minh Giới (Underworld — Nơi Xích Loki)", gx: 2.2, gy: 8.4, desc: "Vùng rễ cây tuyết phủ lạnh giá đầy mãnh thú khổng lồ, nơi Hoàng tử Loki bị trói bằng xích Đá Biển suốt 6 năm." },
      { id: "western_village", name: "Tầng 2: Làng Phía Tây & Làng Nấu Rượu (Sun World)", gx: 3.4, gy: 5.4, desc: "Các ngôi làng Viking rộng lớn trên tán cành Dương Giới, nơi Dorry, Brogy, Hajrudin và lão trưởng Jarul tổ chức đại tiệc." },
      { id: "owl_library_zone", name: "Thư Viện Cú & Trường Hải Tượng (Sun World)", gx: 7.3, gy: 5.1, desc: "Thư viện lưu giữ sách Ohara và trường học dành cho trẻ em người khổng lồ." },
      { id: "aurust_castle_zone", name: "Lâu Đài Aurust & Bảo Thụ Adam", gx: 8.8, gy: 3.6, desc: "Lâu đài hoàng gia của cố Vương Harald; bức bích họa cổ nằm trên vỏ Bảo Thụ Adam." }
    ],
    buildings: [
      { id: "yggdrasil_tree", name: "Bảo Thụ Adam · Ba Tầng Elbaph", type: "yggdrasil", gx: 5.9, gy: 1.9, w: 3.4, d: 3.0, h: 5.6, color: "#78350f", roofColor: "#16a34a", village: "Trung Tâm Elbaf", desc: "Cây khổng lồ thật nối các tầng của Elbaph. Franky và Ripley tìm hiểu bức bích họa cổ trên vỏ cây." },
      { id: "aurust_castle", name: "Lâu Đài Hoàng Gia Aurust (Vua Harald)", type: "castle", gx: 10.0, gy: 3.9, w: 2.4, d: 2.0, h: 3.6, color: "#cbd5e1", roofColor: "#b45309", village: "Dương Giới (Sun World)", desc: "Lâu đài cổ của Hoàng gia Elbaf với vòng tròn triệu hồi Abyss của Kỵ Sĩ Thánh." },
      { id: "owl_library", name: "Thư Viện Cú (Owl Library · Biblo)", type: "library", gx: 6.8, gy: 5.6, w: 2.0, d: 1.8, h: 2.6, color: "#fef3c7", roofColor: "#0284c7", village: "Dương Giới (Sun World)", desc: "Kho lưu trữ sách Ohara do Saul, Ange và Biblo chăm sóc." },
      { id: "walrus_school", name: "Trường Hải Tượng (Walrus School · Ripley)", type: "school", gx: 8.2, gy: 4.5, w: 2.0, d: 1.5, h: 1.8, color: "#ffedd5", roofColor: "#dc2626", village: "Dương Giới (Sun World)", desc: "Trường tiểu học do Saul thành lập theo đề nghị của Harald, nơi Ripley, Ange, Blade và hiệu trưởng Kiba dạy học." },
      { id: "western_village_b", name: "Làng Phía Tây & Làng Nấu Rượu (Nhà Viking)", type: "village_cluster", gx: 2.9, gy: 6.1, w: 2.4, d: 1.8, h: 1.8, color: "#fde68a", roofColor: "#9a3412", village: "Dương Giới (Sun World)", desc: "Khu làng có những ngôi nhà dài kiểu Bắc Âu, nơi các chiến binh Elbaph tổ chức tiệc chào mừng băng Mũ Rơm." },
      { id: "sheeps_house", name: "Sheep’s House · Trại trẻ của Carmel (Hồi tưởng)", type: "house", gx: 2.2, gy: 7.4, w: 1.4, d: 1.3, h: 1.4, color: "#fde68a", roofColor: "#926c3d", village: "Elbaph · Hồi tưởng 63 năm trước", desc: "Trại trẻ Carmel từng mở ở Elbaph, trước khi rời đảo sau biến cố Linlin. Vị trí và nội thất trên bản đồ là minh họa.", map: "assets/submaps/submap_sheeps_house_style.webp", cast: [] },
      { id: "land_of_gods", name: "Land of Gods · Vùng Đất Thần Linh của Road", type: "house", gx: 2.3, gy: 9.1, w: 1.6, d: 1.4, h: 1.7, color: "#fbbf24", roofColor: "#2563eb", village: "Minh Giới (Underworld)", desc: "Mô hình vương quốc bằng các khối ghép trong lâu đài của Road, nơi sáu thành viên Mũ Rơm bị nhốt lúc mới đến Elbaph." },
      { id: "loki_chains", name: "Rễ Cây Minh Giới (Xiềng Xích Hoàng Tử Loki)", type: "iceberg", gx: 6.7, gy: 9.0, w: 2.4, d: 1.8, h: 2.2, color: "#93c5fd", roofColor: "#4f46e5", village: "Minh Giới (Underworld)", desc: "Khoảng đất tuyết dưới Bảo Thụ Adam, nơi Loki từng bị xích và Luffy gặp hoàng tử." }
    ],
    subLocations: [
      { id: "land_of_gods_yggdrasil", name: "Yggdrasil · Cây trong mô hình Land of Gods", village: "Minh Giới · Land of Gods", desc: "Cây thật giữa vương quốc mô hình của Road, xung quanh là địa hình và công trình bằng khối ghép; mô phỏng Bảo Thụ Adam của Elbaph.", map: "assets/submaps/submap_land_of_gods_yggdrasil_style.webp", cast: ["luffy", "nami", "zoro", "usopp", "sanji"] }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (Trang Phục Viking Elbaf)", faction: "strawhat", role: "Thần Mặt Trời Nika · Tứ Hoàng", bounty: "3,000,000,000 Belly", gx: 4.4, gy: 6.4, quote: "Elbaf tuyệt vời quá!! Chuyến phiêu lưu mới bắt đầu rồi!" },
      { key: "loki", name: "Hoàng Tử Loki (Bị Nguyền Rủa)", faction: "giant", role: "Hoàng tử Elbaf · Sát hại Vua Harald?", bounty: "2,600,000,000 Belly (Đặc biệt)", gx: 2.8, gy: 7.8, quote: "Ta chính là Thần Mặt Trời sẽ hủy diệt thế giới này!" },
      { key: "saul", name: "Jaguar D. Saul", faction: "ally", role: "Hội ngộ Nico Robin tại Thư Viện Cú", bounty: "Cựu Phó Đô Đốc", gx: 8.2, gy: 7.4, quote: "Dereshishishi!! Cháu đã sống rất tốt rồi, Robin!!" },
      { key: "gaban", name: "Scopper Gaban (Cánh Tay Trái Roger)", faction: "ally", role: "Huyền thoại Băng Roger · Sống tại Elbaf", bounty: "Huyền thoại ngang Rayleigh", gx: 6.2, gy: 6.8, quote: "Thử xem ngươi có xứng đáng lấy chiếc chìa khóa này không, Mũ Rơm!" },
      { key: "shamrock", name: "Figarland Shamrock & Kỵ Sĩ Thánh", faction: "holyknight", role: "Chỉ huy Kỵ Sĩ Thánh (Gunko, Sommers, Killingham)", bounty: "Thánh Địa Mary Geoise", gx: 7.6, gy: 4.8, quote: "Elbaf sẽ phải quỳ gối dưới trướng Chính Phủ Thế Giới!" },
      { key: "usopp", name: "God Usopp (Giấc Mơ Elbaf Thành Hiện Thực)", faction: "strawhat", role: "Chiến binh dũng cảm của biển cả", bounty: "500,000,000 Belly", gx: 3.4, gy: 4.4, quote: "Cuối cùng... cuối cùng mình cũng đặt chân đến Elbaf rồi!!" }
    ]
  },

  // ==================== 12. POST-ELBAF IMAGINED FINAL HORIZON ====================
  {
    id: "lodestar",
    order: 33,
    name: "Lodestar Island (Giả Tưởng · Sau Elbaf)",
    nameVi: "🌟 Đảo Từ Trường Lodestar & Con Tàu Đen Hinokizu (Giả Tưởng)",
    sagaId: "final_horizon",
    sea: "Tận Cùng Tân Thế Giới (Áp Chót)",
    chapters: "Chap 1175–1215 (Kịch Bản Giả Tưởng)",
    episodes: "Arc Tiếp Theo Sau Elbaf",
    ship: "Thousand Sunny · Red Force · Tàu Đen Hinokizu",
    worldPos: { x: 964, y: 386 },
    bountyUpdate: "ĐẠI CHIẾN 4 TỨ HOÀNG! Giải mã Phiến Road Poneglyph Đỏ Thứ 4 · Lộ diện Người Đàn Ông Vết Bỏng Lửa!",
    theme: {
      water: "#0f2a4a", waterLight: "#38bdf8", land: "#334155", landSide: "#1e293b",
      sand: "#fcd34d", path: "#92400e", sky: "#0b132b", weather: "storm"
    },
    summary: "ARC KẾ TIẾP GIẢ TƯỞNG NGAY SAU ELBAF: Sau khi đẩy lùi Kỵ Sĩ Thánh khỏi Elbaf và nắm giữ chìa khóa bí mật từ Bức Bích Họa Harley, Băng Mũ Rơm (cùng Hoàng tử Loki tạm thời đồng hành) giương buồm tiến tới hòn đảo áp chót của Tân Thế Giới — Đảo Từ Trường Lodestar, nơi mọi kim Log Pose xoay cuồng. Tại Vực Xoáy Đen bên bờ tây, 'Người Đàn Ông Có Vết Bỏng Lửa' (Hinokizu) điều khiển con tàu đen tuyền bảo vệ Phiến Road Poneglyph Đỏ cuối cùng. Cả 4 Băng Tứ Hoàng (Luffy, Shanks, Râu Đen, Cross Guild của Buggy–Mihawk–Crocodile) cùng Tổng Tư Lệnh Kỵ Sĩ Thánh Figarland Shamrock và Quân Cách Mạng Monkey D. Dragon đồng loạt đụng độ trong trận đại chiến tranh đoạt tấm bản đồ cuối cùng tới Laugh Tale!",
    villages: [
      { id: "lodestar_harbor", name: "Pháo Đài Cảng Mũi Sao Phương Bắc", gx: 3.0, gy: 4.6, desc: "Thị trấn pháo đài cổ sáng đèn lồng trong sương mù — điểm đổ bộ của 4 Băng Tứ Hoàng và tàu Viking Elbaf." },
      { id: "black_whirlpool_zone", name: "Vực Xoáy Đen & Con Tàu Đen Hinokizu", gx: 1.8, gy: 7.4, desc: "Vòng xoáy nước khổng lồ nuốt chửng mọi chiến hạm tiến gần, nơi Hinokizu cất giữ Phiến Road Poneglyph thứ 4." },
      { id: "magnet_temple_zone", name: "Đỉnh Đền Từ Trường & Tháp Thiên Văn Cổ", gx: 5.6, gy: 3.4, desc: "Trung tâm hòn đảo nơi cực quang và tia sét từ trường làm đảo chiều mọi la bàn trên thế giới." },
      { id: "crystal_volcano_zone", name: "Thác Pha Lê & Bờ Biển Núi Lửa Nam", gx: 6.4, gy: 7.8, desc: "Chiến trường quyết đấu giữa Roronoa Zoro vs Dracule Mihawk (hoặc Cross Guild) và Băng Râu Đen." }
    ],
    buildings: [
      { id: "lodestar_magnet_temple", name: "Đền Từ Trường & Tháp Thiên Văn Lodestar", type: "tower", gx: 5.6, gy: 3.2, w: 3.0, d: 2.6, h: 4.8, color: "#fbbf24", roofColor: "#38bdf8", village: "Trung Tâm Lodestar", desc: "Tòa tháp thiên văn cổ bằng đồng & đá núi lửa — nơi Roger từng nhận ra sự tồn tại của Road Poneglyph 39 năm trước." },
      { id: "lodestar_blackship", name: "Chiến Hạm Đen Tuyền Của Hinokizu (Vực Xoáy)", type: "ship", gx: 1.8, gy: 7.4, w: 2.6, d: 1.8, h: 2.8, color: "#0f172a", roofColor: "#ef4444", village: "Vực Xoáy Đen", desc: "Con tàu đen huyền thoại ẩn mình giữa lốc xoáy đại dương, cất giữ Phiến Road Poneglyph Đỏ cuối cùng!" },
      { id: "lodestar_fortress", name: "Pháo Đài Sương Mù 4 Tứ Hoàng", type: "castle", gx: 2.8, gy: 4.4, w: 2.6, d: 2.2, h: 3.4, color: "#94a3b8", roofColor: "#f59e0b", village: "Cảng Mũi Sao", desc: "Thành cổ bao quanh vịnh nơi nổ ra màn chạm trán lịch sử giữa Băng Mũ Rơm, Băng Tóc Đỏ, Râu Đen và Cross Guild." },
      { id: "lodestar_north_port", name: "Bến Cảng Mũi Sao (Sunny & Red Force)", type: "dock", gx: 4.4, gy: 2.2, w: 2.0, d: 1.6, h: 2.0, color: "#b45309", roofColor: "#22c55e", village: "Bờ Bắc", desc: "Cảng nước sâu nơi Thousand Sunny và Red Force của Shanks lần đầu neo đậu song song sau 12 năm!" },
      { id: "lodestar_crystal_ruins", name: "Di Tích Tinh Thể Đá Cổ Đại", type: "shrine", gx: 6.4, gy: 7.6, w: 2.2, d: 1.8, h: 2.6, color: "#818cf8", roofColor: "#22d3ee", village: "Thác Pha Lê", desc: "Vùng đá pha lê cổ lưu giữ lời cảnh báo cuối cùng của Vương Quốc Cổ Đại trước khi sang Laugh Tale." }
    ],
    pirates: [
      { key: "luffy", name: "Luffy (Tứ Hoàng · Tiến Tới Lodestar)", faction: "strawhat", role: "Hội ngộ Shanks & tranh Road Poneglyph #4", bounty: "3,500,000,000 Belly", gx: 4.8, gy: 4.8, quote: "Shanks!! Cuối cùng tôi đã đủ tư cách trả lại chiếc mũ rơm này — nhưng hãy đấu một trận trước đã!!" },
      { key: "hinokizu_c1056_600", name: "Hinokizu (Người Đàn Ông Vết Bỏng Lửa)", faction: "ally", role: "Người Canh Giữ Road Poneglyph Thứ 4", bounty: "Huyền Thoại Tàu Đen", gx: 2.0, gy: 7.6, quote: "Chỉ kẻ mang tiếng trống giải phóng mới đủ tư cách mở cánh cửa cuối cùng tới Laugh Tale!" },
      { key: "shanks", name: "Tứ Hoàng Shanks Tóc Đỏ", faction: "yonko", role: "Cuộc tái ngộ định mệnh sau 12 năm", bounty: "4,048,900,000 Belly", gx: 4.2, gy: 3.0, quote: "Đến lúc đi lấy kho báu One Piece rồi, Luffy!" },
      { key: "blackbeard", name: "Tứ Hoàng Râu Đen (Teach · Tham Vọng Cuối)", faction: "yonko", role: "Phục kích đoạt Road Poneglyph cuối", bounty: "4,500,000,000 Belly", gx: 3.2, gy: 6.6, quote: "Zehahaha!! Cả 4 phiến đá đỏ và thế giới này đều thuộc về ta!!" },
      { key: "shamrock", name: "Figarland Shamrock (Tổng Tư Lệnh Kỵ Sĩ Thánh)", faction: "holyknight", role: "Đối đầu anh em song sinh Shanks!", bounty: "Kỵ Sĩ Thánh", gx: 7.4, gy: 4.2, quote: "Dòng máu Figarland không cho phép lũ hải tặc chạm tới sự thật!" },
      { key: "killingham", name: "Thánh Rimoshifu Killingham (Kỳ Lân Kirin)", faction: "holyknight", role: "Kỵ Sĩ Thánh Thức Tỉnh · Ác Mộng", bounty: "Kỵ Sĩ Thánh", gx: 8.2, gy: 5.2, quote: "Hãy chìm vào giấc ngủ và đối diện cơn ác mộng sâu nhất của ngươi!" },
      { key: "shepherd_sommers_c1140_1354", name: "Thánh Shepherd Sommers (Gai Hồng Iba Iba)", faction: "holyknight", role: "Kỵ Sĩ Thánh · Kiếm Gai Đen", bounty: "Kỵ Sĩ Thánh", gx: 8.4, gy: 6.4, quote: "Tình đồng đội càng sâu đậm, gai hồng càng siết chết các ngươi!" },
      { key: "gunko", name: "Manmayer Gunko (Mũi Tên Aro Aro)", faction: "holyknight", role: "Kỵ Sĩ Thánh · Quỹ Đạo Tuyệt Đối", bounty: "Kỵ Sĩ Thánh", gx: 7.2, gy: 5.6, quote: "Mọi hướng đi của ngươi đều đã bị mũi tên của ta định đoạt!" },
      { key: "mihawk", name: "Dracule Mihawk (Cross Guild)", faction: "warlord", role: "Đệ Nhất Kiếm Sĩ · Tái đấu Zoro!", bounty: "3,590,000,000 Belly", gx: 6.4, gy: 7.8, quote: "Hãy cho ta thấy thành quả 2 năm và Haki Bá Vương của ngươi, Roronoa!" },
      { key: "zoro", name: "Roronoa Zoro (Thách Đấu Đệ Nhất Kiếm Sĩ)", faction: "strawhat", role: "Chạm trán định mệnh với Hắc Kiếm Yoru", bounty: "1,500,000,000 Belly", gx: 5.8, gy: 7.4, quote: "Lời hứa với Kuina và Luffy — hôm nay tôi sẽ vượt qua ông, Mihawk!!" },
      { key: "buggy", name: "Tứ Hoàng Buggy (Cross Guild)", faction: "yonko", role: "Đứng giữa 4 Tứ Hoàng vẫn sống nhăn!", bounty: "3,189,000,000 Belly", gx: 3.4, gy: 5.0, quote: "Đi lấy One Piece nào mấy đứa!! (Trời ơi cứu tôi với!!)" },
      { key: "crocodile", name: "Sir Crocodile (Cross Guild)", faction: "warlord", role: "Quân Sư Cross Guild", bounty: "1,965,000,000 Belly", gx: 2.6, gy: 5.4, quote: "Tất cả chỉ là quân cờ trong kế hoạch Utopia mới!" },
      { key: "loki", name: "Hoàng Tử Loki (Chiến Thần Nidhöggr)", faction: "giant", role: "Đồng hành bất đắc dĩ cùng Luffy!", bounty: "2,600,000,000 Belly", gx: 6.8, gy: 3.2, quote: "Đừng ra lệnh cho ta, Mũ Rơm! Ta chỉ muốn đập nát bọn Kỵ Sĩ Thánh thôi!" },
      { key: "dragon", name: "Monkey D. Dragon (Tổng Tư Lệnh Cách Mạng)", faction: "ally", role: "Chính thức ra mặt bảo vệ bình minh", bounty: "Tội Phạm Bị Truy Nã Nhất", gx: 5.2, gy: 2.2, quote: "Ngọn gió cách mạng đã thổi tới tận cùng đại dương — tiến lên đi, Luffy!" }
    ]
  },
  {
    id: "laugh_tale",
    order: 34,
    name: "Laugh Tale (Giả Tưởng · Đại Kết Cục)",
    nameVi: "👑 Đảo Tận Cùng LAUGH TALE & Bình Minh Thế Giới (Giả Tưởng)",
    sagaId: "final_horizon",
    sea: "Tận Cùng Thế Giới · Giao Lộ All Blue",
    chapters: "Chap 1216–1260+ (Đại Kết Cục Giả Tưởng)",
    episodes: "Hồi Kết Huyền Thoại One Piece",
    ship: "Thousand Sunny (Tàu Của Vua Hải Tặc)",
    worldPos: { x: 982, y: 256 },
    bountyUpdate: "MONKEY D. LUFFY — VUA HẢI TẶC (5.6 TỶ BELLY)! Khám phá ONE PIECE, ALL BLUE & Đánh Bại Chúa Tể IMU!",
    theme: {
      water: "#0284c7", waterLight: "#fde047", land: "#fef3c7", landSide: "#d97706",
      sand: "#fef9c3", path: "#f59e0b", sky: "#1e3a8a", weather: "sakura"
    },
    summary: "ĐẠI KẾT CỤC GIẢ TƯỞNG CỦA ONE PIECE: Khi 4 tọa độ Road Poneglyph giao nhau, biển sương 800 năm tách mở hé lộ Đảo Tận Cùng LAUGH TALE rực rỡ ánh bình minh vĩnh cửu — di tích thủ đô Vương Quốc Cổ Đại. Nico Robin đọc trọn vẹn Tháp Đá Rio Poneglyph giải mã 100 năm Thế Kỷ Trống và tiếng cười của Joy Boy; Sanji vỡ òa nhìn 4 đại dương hòa làm một tạo nên ALL BLUE; Băng Mũ Rơm cùng toàn bộ Hạm Đội, Quân Cách Mạng, SWORD (Koby) và Vương Quốc Elbaf bước vào Đại Chiến Bình Minh cuối cùng chống lại Chúa Tể Ngai Vàng Trống IMU, Ngũ Lão Tinh (Garling) và Tứ Hoàng Râu Đen — mở ra kỷ nguyên Tự Do cho toàn thế giới!",
    villages: [
      { id: "plaza_of_laughter", name: "Quảng Trường Tiếng Cười (Kho Báu One Piece)", gx: 5.5, gy: 4.8, desc: "Trung tâm hòn đảo nơi Gol D. Roger từng bật cười sảng khoái trước di sản Joy Boy để lại 800 năm trước." },
      { id: "rio_poneglyph_zone", name: "Tháp Đá Rio Poneglyph (Sự Thật 800 Năm)", gx: 5.5, gy: 2.2, desc: "Bức tường lịch sử kết nối 9 phiến đá hé lộ toàn bộ Thế Kỷ Trống — giấc mơ trọn đời của Nico Robin!" },
      { id: "all_blue_lagoon", name: "Hồ Cầu Vồng & Giao Lộ All Blue", gx: 5.5, gy: 7.4, desc: "Vùng biển giao thoa kỳ diệu của cả 4 đại dương East–West–North–South Blue, hội tụ mọi loài cá trên thế giới!" },
      { id: "dawn_citadel_west", name: "Đấu Trường Cổ Đại & Đền Bình Minh", gx: 2.6, gy: 4.8, desc: "Chiến trường tối thượng nơi Luffy Vua Hải Tặc đối đầu Imu Chân Thân & Râu Đen Tối Thượng!" }
    ],
    buildings: [
      { id: "laughtale_onepiece_hall", name: "Sảnh Kho Báu ONE PIECE & Lời Nhắn Joy Boy", type: "palace", gx: 5.5, gy: 4.6, w: 3.4, d: 2.8, h: 4.8, color: "#fef9c3", roofColor: "#f59e0b", village: "Quảng Trường Tiếng Cười", desc: "Thánh đường trắng-vàng nơi cất giữ kho báu vĩ đại nhất lịch sử và bức thư khiến cả Băng Roger lẫn Băng Mũ Rơm bật cười vang trời!" },
      { id: "laughtale_rio_poneglyph", name: "Tháp Đá Rio Poneglyph (Thế Kỷ Trống)", type: "tower", gx: 5.5, gy: 2.0, w: 2.4, d: 2.2, h: 5.2, color: "#1e3a8a", roofColor: "#fde047", village: "Đỉnh Vương Quốc Cổ Đại", desc: "Tòa tháp đá đen xanh khổng lồ phát ánh sáng bình minh — ghi chép trọn vẹn sự thật 100 năm bị xóa sổ!" },
      { id: "laughtale_dawn_arena", name: "Đấu Trường Bình Minh (Luffy vs Imu & Râu Đen)", type: "colosseum", gx: 2.4, gy: 4.8, w: 2.4, d: 2.0, h: 3.0, color: "#fde68a", roofColor: "#dc2626", village: "Thành Cổ Tây", desc: "Nơi Haki Bá Vương Trống Giải Phóng của Vua Hải Tặc đụng độ bóng tối 800 năm của Chúa Tể Imu!" },
      { id: "laughtale_all_blue", name: "Cổng Khải Hoàn & Giao Lộ Biển All Blue", type: "gate", gx: 5.5, gy: 8.6, w: 3.0, d: 1.8, h: 3.2, color: "#e0f2fe", roofColor: "#0ea5e9", village: "Cảng Vua Hải Tặc", desc: "Cánh cổng vòm cổ đại chào đón Thousand Sunny tiến vào vùng biển huyền thoại All Blue!" },
      { id: "laughtale_sanctuary_east", name: "Đền Thờ Cầu Vồng & Tượng Thần Nika", type: "shrine", gx: 8.4, gy: 5.0, w: 2.2, d: 1.8, h: 2.8, color: "#fbcfe8", roofColor: "#ec4899", village: "Vườn Hoa Anh Đào Cổ", desc: "Khu vườn anh đào cổ đại lưu giữ di sản của tộc D., Người Cá, Người Khổng Lồ và Tộc Mink." }
    ],
    pirates: [
      { key: "luffy", name: "VUA HẢI TẶC Monkey D. Luffy (Bình Minh Nika)", faction: "strawhat", role: "Người Tự Do Nhất Biển Cả · Chủ Nhân One Piece!", bounty: "5,600,000,000 Belly", gx: 5.5, gy: 5.6, quote: "Shishishi!! Ta đã trở thành Vua Hải Tặc — giờ mở đại tiệc lớn nhất thế giới thôi nào!!" },
      { key: "joy_boy_c628_712", name: "Joy Boy (Huyền Thoại 800 Năm Trước)", faction: "ally", role: "Hải Tặc Đầu Tiên · Chủ Nhân Gốc One Piece", bounty: "Huyền Thoại Thế Kỷ Trống", gx: 5.5, gy: 3.2, quote: "Chào mừng người kế thừa tiếng trống giải phóng — cậu có bật cười giống ta không?" },
      { key: "imu", name: "Chúa Tể IMU (Chân Thân Hắc Ám Ngai Vàng)", faction: "holyknight", role: "Trùm Cuối 800 Năm · Vũ Khí Cổ Đại Uranus", bounty: "Vua Bóng Tối Thế Giới", gx: 2.6, gy: 4.4, quote: "Thế giới này không cần Bình Minh... Mọi ánh sáng sẽ tắt lịm vĩnh viễn!" },
      { key: "blackbeard", name: "Marshall D. Teach (Râu Đen Tối Thượng)", faction: "yonko", role: "Kỳ Phùng Địch Thủ Cuối Của Luffy", bounty: "5,000,000,000 Belly", gx: 3.4, gy: 6.0, quote: "Ước mơ của con người sẽ không bao giờ kết thúc!! Zehahaha!!" },
      { key: "figarland_garling_c1086_439", name: "Thánh Figarland Garling (Ngũ Lão Tinh Tối Cao)", faction: "holyknight", role: "Trưởng Lão Khoa Học & Quốc Phòng Mới", bounty: "Thánh Địa Mary Geoise", gx: 2.2, gy: 5.8, quote: "Kẻ nào dám chạm tới bí mật Thế Kỷ Trống đều phải bị xóa sổ!" },
      { key: "dragon", name: "Monkey D. Dragon (Thần Bão Cách Mạng)", faction: "ally", role: "Cùng con trai Luffy lật đổ Chính Phủ Thế Giới!", bounty: "Tội Phạm Số 1 Thế Giới", gx: 4.0, gy: 4.0, quote: "Ngày thế giới chờ đợi suốt 800 năm cuối cùng đã tới!" },
      { key: "robin", name: "Nico Robin (Giải Mã Rio Poneglyph!)", faction: "strawhat", role: "Hoàn thành giấc mơ Ohara & Jaguar D. Saul", bounty: "1,500,000,000 Belly", gx: 6.2, gy: 2.6, quote: "Mẹ ơi, Giáo sư Clover, Saul ơi... con đã đọc được sự thật 100 năm rồi!!" },
      { key: "zoro", name: "Roronoa Zoro (Đệ Nhất Kiếm Sĩ Thế Giới)", faction: "strawhat", role: "Cánh Tay Phải Vua Hải Tặc", bounty: "2,200,000,000 Belly", gx: 6.8, gy: 5.2, quote: "Danh tiếng của ta đã vang tới tận thiên đàng rồi đấy, Kuina!" },
      { key: "sanji", name: "Vinsmoke Sanji (Tìm Thấy All Blue!)", faction: "strawhat", role: "Cánh Tay Trái Vua Hải Tặc", bounty: "2,000,000,000 Belly", gx: 5.2, gy: 7.8, quote: "Ông già Zeff ơi!! Biển All Blue... nó thực sự tồn tại ngay trước mắt tôi!!" },
      { key: "nami", name: "Nami (Hoàn Thành Bản Đồ Thế Giới)", faction: "strawhat", role: "Hoa Tiêu Đưa Tàu Đến Đảo Cuối Cùng", bounty: "1,000,000,000 Belly", gx: 6.4, gy: 7.2, quote: "Nét vẽ cuối cùng trên Bản Đồ Toàn Thế Giới đã xong rồi!!" },
      { key: "sabo", name: "Sabo (Hỏa Đế Cách Mạng)", faction: "ally", role: "Sát cánh cùng Luffy & Dragon tại Trận Cuối", bounty: "Quân Cách Mạng", gx: 3.8, gy: 3.0, quote: "Ace, hãy nhìn chúng ta mở ra bình minh cho thế giới này nhé!" },
      { key: "koby", name: "Đô Đốc Tương Lai Koby (Hải Quân Chính Nghĩa)", faction: "marine", role: "Dẫn dắt thế hệ Hải Quân mới trung thực", bounty: "SWORD", gx: 7.8, gy: 6.8, quote: "Anh Luffy! Em sẽ xây dựng một Hải Quân bảo vệ người dân thật sự!" },
      { key: "akainu", name: "Thủy Sư Đô Đốc Sakazuki (Akainu)", faction: "marine", role: "Đứng trước lựa chọn Công Lý Tuyệt Đối vs Sự Thật", bounty: "5,000,000,000 (Cross Guild)", gx: 8.2, gy: 4.0, quote: "Bọn Ngũ Lão Tinh... các ngươi đã giấu Hải Quân chuyện gì?!" },
      { key: "vivi", name: "Nữ Hoàng Nefertari D. Vivi", faction: "ally", role: "Đoàn tụ Băng Mũ Rơm với dấu chữ X trên tay!", bounty: "Đồng Đội Mãi Mãi", gx: 7.2, gy: 7.6, quote: "Các cậu vẫn gọi tớ là đồng đội chứ?!" }
    ]
  }
];

// Totto Land's 34 outlying islands are catalogued in SBS / One Piece Magazine.
// https://onepiece-log.com/?no=1385
// The individual atlas landscapes are original illustrations of each island's specialty.
const TOTTO_ISLANDS = [
  ["candy","Kẹo","Candy","Perori","perospero","kẹo cứng",["big_mom","charlotte_compote_c860_218","pedro","jinbe"]],
  ["fruits","Trái Cây","Fruits","Ponchi","charlotte_compote_c860_218","trái cây",["perospero","big_mom"]],
  ["wheat","Lúa Mì","Wheat","Hakuriki","katakuri","bột mì",["brulee","daifuku","oven"]],
  ["munchie","Đậu","Munchie","Mamemame","daifuku","đậu",["katakuri","oven"]],
  ["bakery","Bánh Nướng","Bakery","Fukkura","oven","đồ nướng",["streusen_c858_1418","daifuku","katakuri"]],
  ["nuts","Hạt","Nuts","Peanuts","charlotte_amande_c827_201","hạt",["charlotte_mond_e_c854_252","charlotte_poire_c860_272"]],
  ["noko","Kem Tươi","Noko","White","charlotte_opera_c829_268","kem tươi",["charlotte_counter_c845_220","charlotte_mont_d_or_c829_253"]],
  ["biscuits","Bánh Quy","Biscuits","Cookie","cracker","bánh quy",["charlotte_custard_c862_222","charlotte_angel_c860_203","brulee"]],
  ["liqueur","Rượu","Liqueur","Gin","charlotte_zuccotto_c862_284","rượu",["charlotte_noisette_c862_263","charlotte_nusstorte_c854_266"]],
  ["milenge","Bánh Meringue","Milenge","Murenge","charlotte_broy_c864_209","meringue",["brulee","big_mom"]],
  ["package","Đóng Gói","Package","Shiwake","charlotte_nusstorte_c854_266","đóng gói",["charlotte_dosmarche_c861_227","charlotte_basskarte_c860_206"]],
  ["black","Trà","Black","Green","charlotte_dosmarche_c861_227","trà",["charlotte_nusstorte_c854_266","charlotte_basskarte_c860_206"]],
  ["pantry","Kho Bạc","Pantry","Oshimuna","charlotte_noisette_c862_263","tài chính",["perospero","charlotte_zuccotto_c862_284"]],
  ["loving","Tình Yêu","Loving","Love","charlotte_cornstarch_c865_219","tình yêu",["charlotte_moscato_c829_255","charlotte_mash_c865_249"]],
  ["ice_cream","Kem Lạnh","Ice Cream","Sherbet","charlotte_moscato_c829_255","kem lạnh",["charlotte_cornstarch_c865_219","charlotte_mash_c865_249"]],
  ["piepie","Bánh Pie","Piepie","Sakkuri","charlotte_compo_c864_217","bánh pie",["charlotte_laurin_c864_242","charlotte_mobile_c862_251"]],
  ["cheese","Phô Mai","Cheese","Cheese","charlotte_mont_d_or_c829_253","phô mai",["charlotte_opera_c829_268","brulee"]],
  ["kibo","Men Nở","Kibo","Kubo","charlotte_marnier_c861_247","men",["charlotte_mozart_c862_256","charlotte_broy_c864_209"]],
  ["topping","Topping","Topping","Deco","charlotte_tablet_c862_280","trang trí",["jinbe","carrot"]],
  ["juice","Nước Ép","100%","Kaju","smoothie","nước ép",["charlotte_citron_c861_216","charlotte_cinnamon_c860_215"]],
  ["kimi","Trứng","Kimi","Shiromi","charlotte_citron_c861_216","trứng",["smoothie","charlotte_cinnamon_c860_215"]],
  ["flavor","Hương Liệu","Flavor","Essence","charlotte_saint_marc_c862_277","hương liệu",["charlotte_tablet_c862_280","charlotte_dacquoise_c854_223"]],
  ["jam","Mứt","Jam","Nuru","charlotte_dacquoise_c854_223","mứt",["perospero","charlotte_galette_c829_233"]],
  ["margarine","Bơ","Margarine","Butter","charlotte_galette_c829_233","bơ",["charlotte_poire_c860_272","charlotte_dacquoise_c854_223"]],
  ["potato","Khoai Tây","Potato","Chip","charlotte_snack_c894_279","khoai tây",["charlotte_bavarois_c888_207","cracker","smoothie"]],
  ["unique","Thiết Kế","Unique","Fancy","charlotte_praline_c830_273","thiết kế",["charlotte_prim_c896_274","aladine_c620_19","jinbe"]],
  ["jelly","Thạch","Jelly","Pururun","charlotte_kanten_c862_239","thạch",["charlotte_kato_c854_241","charlotte_mont_d_or_c829_253"]],
  ["tanega","Hạt Giống","Tanega","Seed","charlotte_kato_c854_241","hạt giống",["charlotte_kanten_c862_239"]],
  ["sanshoku","Pha Trộn","Sanshoku","Mix","charlotte_chiboust_c894_213","pha trộn",["charlotte_mobile_c862_251","charlotte_compo_c864_217"]],
  ["fluffy","Bông Mềm","Fluffy","Fuwarin","charlotte_chiffon_c825_214","bánh chiffon",["bege","charlotte_lola_c476_244","pound_c831_1153"]],
  ["futoru","Nếm Món","Futoru","Kossori","charlotte_mobile_c862_251","nếm món",["charlotte_compo_c864_217","charlotte_laurin_c864_242"]],
  ["cutlery","Dao Nĩa","Cutlery","Table","charlotte_mascarpone_c845_248","dao nĩa",["charlotte_joscarpone_c845_238","charlotte_galette_c829_233"]],
  ["rokumitsu","Mật Ong","Rokumitsu","Nanamitsu","charlotte_flampe_c891_230","mật ong",["katakuri","charlotte_anana_c845_202","brulee"]],
];

{
  const arc = window.ONEPIECE_ARCS.find(a => a.id === "whole_cake");
  const islandPoints = {
    candy: [[55, 53], [28, 58], [72, 80]],
    fruits: [[58, 52], [22, 29], [76, 77]],
    wheat: [[56, 57], [25, 27], [73, 78]],
    munchie: [[62, 54], [27, 30], [78, 77]],
    bakery: [[49, 56], [61, 42], [73, 75]],
    nuts: [[70, 58], [28, 53], [27, 76]],
    noko: [[61, 51], [24, 35], [28, 77]],
    biscuits: [[64, 53], [37, 57], [23, 77]],
    liqueur: [[61, 50], [25, 37], [70, 78]],
    milenge: [[65, 51], [30, 58], [27, 77]],
    package: [[59, 51], [78, 61], [80, 78]],
    black: [[63, 51], [25, 35], [65, 78]],
    pantry: [[60, 52], [79, 37], [74, 77]],
    loving: [[52, 48], [27, 60], [73, 77]],
    cheese: [[62, 51], [28, 48], [25, 78]],
    ice_cream: [[57, 50], [22, 68], [77, 79]],
    piepie: [[54, 48], [24, 64], [71, 80]],
    kibo: [[64, 49], [30, 59], [76, 79]],
    topping: [[56, 51], [76, 62], [77, 79]],
    juice: [[60, 50], [29, 63], [76, 78]],
    margarine: [[62, 50], [20, 65], [73, 78]],
    potato: [[58, 50], [28, 63], [72, 80]],
    kimi: [[57, 51], [76, 55], [73, 81]],
    flavor: [[50, 49], [25, 58], [77, 79]],
    jam: [[62, 52], [26, 62], [77, 79]],
    unique: [[53, 50], [75, 65], [77, 81]],
    jelly: [[58, 49], [29, 64], [74, 81]],
    tanega: [[52, 47], [27, 61], [74, 80]],
    sanshoku: [[59, 50], [23, 63], [76, 79]],
    fluffy: [[56, 49], [26, 57], [75, 80]],
    rokumitsu: [[61, 48], [22, 57], [78, 80]],
    futoru: [[55, 51], [74, 66], [77, 79]],
    cutlery: [[53, 50], [25, 62], [76, 80]],
  };
  // Only reviewed illustrations are opened as maps. The catalogue also
  // contains the named islands whose landscape is still being illustrated.
  const reviewedMaps = new Set(["germa_kingdom","totto_candy","totto_fruits","totto_wheat","totto_munchie","totto_bakery","totto_nuts","totto_noko","totto_biscuits","totto_liqueur","totto_milenge","totto_package","totto_black","totto_seducing_woods","totto_loving","totto_cheese","totto_pantry","totto_kibo","totto_juice","totto_ice_cream","totto_piepie","totto_potato","totto_topping","totto_margarine","totto_kimi","totto_flavor","totto_jam","totto_unique","totto_jelly","totto_tanega","totto_sanshoku","totto_fluffy","totto_rokumitsu","totto_futoru","totto_cutlery"]);
  arc.summary = arc.summary.replace("34 hòn đảo bánh kẹo", "35 hòn đảo (Đảo Bánh chính và 34 đảo xung quanh)");
  const cacao = arc.buildings.find(b => b.id === "cacao_town");
  cacao.name = "Đảo Cacao · Chocolat Town (Thị trấn Sô-cô-la)";
  cacao.village = "Đảo Cacao · Chocolat Town";
  cacao.desc = "Đảo sô-cô-la của Totto Land. Chocolat Town có quán Café Caramel của Pudding; Lola từng giữ chức Bộ trưởng Sô-cô-la. Tại đây Sanji, Pudding và Chiffon làm bánh cưới, và băng Mặt Trời hỗ trợ Sunny thoát khỏi hạm đội Big Mom.";
  arc.archipelago = [
    { id: "whole_cake_chateau", name: "Whole Cake Island", town: "Sweet City · Thủ đô", minister: "big_mom", central: true },
    { id: "cacao_town", name: "Đảo Cacao (Sô-cô-la)", town: "Chocolat Town", minister: "pudding", ministerLabel: "Pudding · chủ Café Caramel" },
  ];
  arc.subLocations = TOTTO_ISLANDS.map(([id, vi, en, town, minister, food, others]) => {
    const placeId = "totto_" + id;
    const [townPoint, workPoint, portPoint] = islandPoints[id] || [[51, 52], [28, 36], [73, 76]];
    arc.archipelago.push({
      id: placeId,
      name: "Đảo " + vi + " · " + en,
      town: town + " Town",
      minister,
      specialty: food,
      cast: [minister, ...others],
      desc: "Thị trấn " + town + " Town sản xuất " + food + " trong lãnh địa Totto Land.",
      ...(id === "fluffy" ? { ministerLabel: "Chiffon · cựu bộ trưởng" } : {}),
    });
    return {
      id: placeId,
      name: "Đảo " + vi + " (" + en + " Island)",
      village: town + " Town · Totto Land",
      type: "village_cluster",
      minister,
      cast: [minister, ...others],
      map: "assets/submaps/submap_" + placeId + "_style.webp",
      mapZones: [[...townPoint, town + " Town"], [...workPoint, "Khu sản xuất " + food], [...portPoint, "Bến tàu và khu dân cư"]],
      desc: "Một trong 34 đảo trực thuộc Totto Land, chuyên về " + food + ". Thị trấn " + town + " Town. Bản đồ minh họa theo chủ đề; danh sách nhân vật gồm bộ trưởng, người thân và nhân vật liên quan trong arc.",
    };
  });
  arc.subLocations.push(
    {
      id: "germa_kingdom", name: "Vương Quốc Di Động Germa 66",
      village: "Hạm đội ốc sên · Germa Kingdom", type: "palace",
      cast: ["judge", "reiju", "ichiji", "vinsmoke_niji_c828_1549", "vinsmoke_yonji_c825_1552", "sanji", "cosette_c839_326", "germa_clone_soldier"],
      map: "assets/submaps/submap_germa_kingdom_style.webp",
      mapZones: [[65, 45, "Cung điện hoàng gia"], [27, 23, "Phòng thí nghiệm nhân bản"], [31, 64, "Bến hạm đội"]],
      mapPositions: [[65, 55, 0], [57, 58, 0], [74, 57, 0], [69, 60, 0], [60, 64, 0], [46, 49, 0], [42, 59, 2], [30, 60, 2]],
      desc: "Vương quốc di động của gia tộc Vinsmoke, cấu thành từ nhiều chiến hạm ốc sên liên kết. Quân đội Germa 66 được Vinsmoke Judge nhân bản và huấn luyện.",
    },
    {
      id: "totto_seducing_woods", name: "Rừng Quyến Rũ (Seducing Woods)",
      village: "Whole Cake Island", type: "forest",
      cast: ["luffy", "nami", "carrot", "chopper", "brulee", "cracker", "kingbaum_c836_777", "randolph_c827_1233"],
      map: "assets/submaps/submap_totto_seducing_woods_style.webp",
      mapZones: [[52, 72, "Bãi giao chiến Cracker"], [26, 54, "Rừng Homies"], [47, 38, "Lối mòn"]],
      mapPositions: [[47, 75, 0], [59, 72, 0], [31, 54, 1], [22, 57, 1], [43, 35, 2], [53, 62, 0], [36, 43, 2], [64, 59, 0]],
      desc: "Khu rừng Homies có cây biết nói, đường đi biến đổi và nhiều cạm bẫy. Luffy và Nami đối đầu với Cracker trong khu rừng này.",
    },
    {
      id: "totto_cacao_bakery", name: "Xưởng bánh cưới Chocolat Town",
      village: "Đảo Cacao", type: "house",
      cast: ["sanji", "pudding", "charlotte_chiffon_c825_214", "oven", "pound_c831_1153", "choco_police_c827_300"],
      map: "assets/submaps/submap_totto_cacao_bakery_style.webp",
      mapZones: [[50, 48, "Nhà máy sô-cô-la"], [27, 62, "Khu cửa hàng"], [70, 76, "Bến tàu"]],
      desc: "Khu làm bánh tại Chocolat Town, nơi Sanji, Pudding và Chiffon cùng làm chiếc bánh cưới để ngăn cơn cuồng ăn của Big Mom.",
    }
  );
  const islandLocations = new Map(arc.subLocations.map(b => [b.id, b]));
  for (const island of arc.archipelago) {
    const place = islandLocations.get(island.id);
    if (place) {
      island.cast = [...new Set(place.cast)];
      island.desc = place.desc;
    }
  }
  arc.archipelagoExtras = arc.subLocations.slice(-3).map(b => ({
    id: b.id, name: b.name, town: b.village, cast: b.cast, desc: b.desc,
  }));
  const mainPins = {
    totto_candy: { gx: 9.9, gy: 8.8, w: 1.3, d: 1.2, h: 1.4, color: "#f9a8d4", roofColor: "#f43f5e" },
    germa_kingdom: { gx: 8.3, gy: 9.9, w: 1.6, d: 1.2, h: 2.4, color: "#475569", roofColor: "#c2410c" },
    totto_seducing_woods: { gx: 1.55, gy: 6.5, w: 1.4, d: 1.2, h: 1.5, color: "#065f46", roofColor: "#a855f7" },
  };
  arc.subLocations = arc.subLocations.filter(b => {
    if (!reviewedMaps.has(b.id)) return false;
    if (!mainPins[b.id]) return true;
    arc.buildings.push(Object.assign(b, mainPins[b.id]));
    return false;
  });
}

// Wano's regional maps retain the main atlas and open at each regional pin.
{
  const arc = window.ONEPIECE_ARCS.find(a => a.id === "wano");
  const maps = {
    flower_castle: ["submap_flower_castle_orange", [[53, 34, "Lâu đài Shogun"], [32, 58, "Phố Ratetsu"], [77, 75, "Thị trấn Ebisu"]]],
    okobore_village: ["submap_okobore_village_orange", [[49, 51, "Làng Okobore"], [27, 26, "Làng Amigasa"], [73, 28, "Đường lên núi"]]],
    udon_mine: ["submap_udon_mine_orange", [[53, 52, "Võ đài Udon"], [25, 67, "Cổng nhà tù"], [75, 23, "Mỏ khai thác"]]],
    onigashima_skull: ["submap_onigashima_skull_orange", [[51, 42, "Vòm đầu lâu và Live Floor"], [72, 57, "Các dãy nhà Onigashima"], [46, 78, "Bến tàu"]]],
    mt_fuji_wano: ["submap_mt_fuji_wano_orange", [[80, 62, "Lối xuống Wano cổ"], [51, 41, "Cổng torii"], [27, 66, "Đường núi"]]],
  };
  for (const place of arc.buildings) {
    const spec = maps[place.id];
    if (!spec) continue;
    place.map = "assets/submaps/" + spec[0] + ".webp";
    place.mapZones = spec[1];
  }
  for (const [id, name, village, map, gx, gy, cast, zones, desc] of [
    ["wano_ringo", "Vùng Ringo", "Ringo · Vùng tuyết", "submap_wano_ringo_orange", 8.8, 4.1,
      ["shimotsuki_ushimaru_c953_1362", "kawamatsu_c920_752", "onimaru_c936_1091", "shimotsuki_ryuma_c1023_1361"],
      [[39, 53, "Võ đường Ringo"], [75, 28, "Nghĩa trang Ringo"], [57, 65, "Làng tuyết"]],
      "Vùng tuyết phía bắc Wano, với nghĩa trang Ringo và những ngôi làng của các kiếm sĩ."],
    ["wano_hakumai", "Vùng Hakumai · Cảng Habu", "Hakumai", "submap_wano_hakumai_orange", 9.1, 6.1,
      ["kawamatsu_c920_752", "izou_c553_671", "raizo_c817_1224", "kinemon"],
      [[48, 34, "Xưởng gỗ Oyakodon"], [73, 72, "Cảng Habu"], [28, 56, "Phố cảng"]],
      "Vùng Hakumai có rừng và các cảng biển, trong đó có cảng Habu và cảng Mogura."],
    ["wano_kibi", "Vùng Kibi", "Kibi · Nông thôn", "submap_wano_kibi_orange", 4.3, 8.0,
      ["denjiro_c919_364", "kinemon", "okiku", "momonosuke"],
      [[48, 57, "Nhà nông Kibi"], [26, 72, "Ruộng bậc thang"], [71, 36, "Đường qua sông"]],
      "Vùng Kibi với những thửa ruộng và làng nông nghiệp nối nhau bằng đường làng."],
  ]) {
    arc.buildings.push({ id, name, village, type: "village_cluster", gx, gy,
      w: 1.8, d: 1.4, h: 1.5, color: "#d6c3a0", roofColor: "#475569",
      map: "assets/submaps/" + map + ".webp", cast, mapZones: zones, desc });
  }
}

// Local destinations on Thriller Bark.
{
 const arc = window.ONEPIECE_ARCS.find(a => a.id === "thriller_bark");
 arc.buildings.find(p => p.id === "mast_castle").map = "assets/submaps/submap_mast_castle_tb.webp";
 arc.buildings.find(p => p.id === "perona_garden").map = "assets/submaps/submap_perona_garden_tb.webp";
 arc.buildings.find(p => p.id === "graveyard_huts").map = "assets/submaps/submap_graveyard_huts_tb.webp";
 Object.assign(arc.buildings.find(p => p.id === "mast_castle"), { name:"Mast Mansion · Dinh Thự Cột Buồm", desc:"Dinh thự của Moria tạo thành cột buồm chính, có đại sảnh, nhà nguyện và hầm đông lạnh Oars." });
 Object.assign(arc.buildings.find(p => p.id === "ryuma_tower"), { name:"Mái Dinh Thự · Nơi Ryuma đấu Zoro", map:"assets/submaps/submap_ryuma_tower_tb.webp", desc:"Khu mái và tháp Gothic của dinh thự Hogback, nơi Zoro giao đấu với zombie Ryuma." });
 arc.subLocations = [
  {
    "id": "dead_forest",
    "name": "Rừng Chết · Dead Forest",
    "village": "Rừng sương mù",
    "cast": [
      "luffy",
      "nami",
      "usopp",
      "chopper",
      "robin",
      "franky",
      "hildon_c444_596",
      "cerberus_c444_190"
    ],
    "map": "assets/submaps/submap_dead_forest_tb.webp",
    "desc": "Rừng cây chết và đường xe ngựa dẫn đến dinh thự Hogback."
  },
  {
    "id": "thriller_mansion",
    "name": "Dinh Thự Thriller Bark · Hogback",
    "village": "Dinh thự Hogback",
    "cast": [
      "hogback_c446_616",
      "victoria_cindry_c468_1544",
      "nami",
      "usopp",
      "chopper",
      "brook",
      "hildon_c444_596"
    ],
    "map": "assets/submaps/submap_thriller_mansion_tb.webp",
    "desc": "Dinh thự Gothic của Hogback, có phòng ăn, hành lang tranh và phòng nghiên cứu trên tầng cao."
  },
  {
    "id": "hogback_lab",
    "name": "Phòng Thí Nghiệm Hogback",
    "village": "Tầng trên · Dinh thự Hogback",
    "cast": [
      "hogback_c446_616",
      "victoria_cindry_c468_1544",
      "chopper",
      "robin",
      "brook"
    ],
    "map": "assets/submaps/submap_hogback_lab_tb.webp",
    "desc": "Nơi Hogback sửa chữa và chuẩn bị các cơ thể zombie; bố cục phòng minh họa."
  },
  {
    "id": "perona_room",
    "name": "Phòng Riêng Perona",
    "village": "Mast Mansion",
    "cast": [
      "perona",
      "kumashi_c449_820",
      "usopp",
      "nami"
    ],
    "map": "assets/submaps/submap_perona_room_tb.webp",
    "desc": "Phòng ngủ và nơi Perona điều khiển hồn ma, nối với hệ thống cầu thang Mast Mansion."
  },
  {
    "id": "tb_escape_ship",
    "name": "Tàu Đào Thoát · Escapee Ship",
    "village": "Ngoài Thriller Bark",
    "cast": [
      "moria",
      "hogback_c446_616",
      "absalom_c444_2"
    ],
    "map": "assets/submaps/submap_tb_escape_ship_tb.webp",
    "desc": "Tàu nhỏ buồm đen và đầu dơi chở Moria, Hogback và Absalom rời Thriller Bark sau trận chiến."
  },
  {
    "id": "tb_former_ship",
    "name": "Tàu Cũ · Former Ship (Hồi tưởng)",
    "village": "Hồi tưởng của Hogback",
    "cast": [
      "moria",
      "hogback_c446_616",
      "absalom_c444_2"
    ],
    "map": "assets/submaps/submap_tb_former_ship_tb.webp",
    "desc": "Tàu buồm thông thường xuất hiện trong hồi tưởng của Hogback. Bố cục và khoang tàu là minh họa vì tư liệu nguyên tác hạn chế."
  }
];
}
