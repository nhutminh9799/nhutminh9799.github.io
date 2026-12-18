/* ============================================================================
   ONE PIECE GRAND ATLAS — THOUSAND SUNNY SHIP INTERIOR & ROOMS BLUEPRINT
   All 12 Canonical Decks, Rooms, Mechanisms & Crew Functions
   Built by Franky & Galley-La from Treasure Tree Adam Wood
   ============================================================================ */

window.THOUSAND_SUNNY_DATA = {
  specs: {
    name: "Thousand Sunny (Nghìn Mặt Trời)",
    shipwright: "Franky (Cùng Iceburg & Đốc công Galley-La)",
    material: "Gỗ Bảo Thụ Adam (Treasure Tree Adam) — Bất hoại như tàu Vua Hải Tặc Oro Jackson",
    type: "Brigantine Sloop 2 Cột Buồm · Dài 39m · Cao 56m",
    propulsion: "Buồm + Bánh Guồng Kênh 0 + Phản Lực Cola Coup de Burst (Bay xa 1km!)",
    armament: "16 Đại Pháo Mạn Tàu + Đại Pháo Khí Nén Gaon Cannon (Miệng Sư Tử · 5 Thùng Cola)"
  },
  rooms: [
    {
      id: "lawn_deck",
      num: "01",
      name: "Boong Cỏ Xanh & Đầu Sư Tử Gaon Cannon",
      nameEn: "Lawn Deck & Lion Figurehead",
      deck: "Boong Chính (Main Deck)",
      zone: "Mũi & Trung tâm tàu",
      bp: { x: 46, y: 50 },
      color: "#22c55e",
      image: "assets/sunny/sunny_lawn_deck.png",
      owners: ["luffy", "nami", "usopp", "chopper"],
      summary: "Trái tim tràn đầy sức sống của Thousand Sunny: cả mặt boong rộng lớn được trồng cỏ xanh thật êm ái như công viên nổi giữa đại dương, có xích đu, cầu trượt, bể cá mini và đầu Sư Tử Mặt Trời phía mũi tàu — chỗ ngồi yêu thích nhất của thuyền trưởng Luffy.",
      functions: [
        "Đầu Sư Tử Gaon Cannon: Mở miệng sư tử bắn pháo khí nén siêu hủy diệt (tiêu thụ 3 thùng Cola để bắn + 2 thùng giữ thăng bằng ngược phía đuôi).",
        "Bờm Sư Tử Xoay (Chicken Voyage): Bờm sư tử quay tít như cánh quạt kéo lùi tàu thoát nguy hiểm tức thì.",
        "Sân chơi & Khu sinh hoạt chung: Cỏ mọc tự nhiên với cầu trượt, xích đu cho Luffy–Usopp–Chopper giải trí và tổ chức tiệc nướng ban đêm.",
        "Bể cá nối thẳng xuống Thủy Cung Bar: Cá tươi Luffy câu được thả ngay vào cửa sập trên boong để bơi thẳng xuống bể kính tầng dưới!"
      ],
      highlight: "Chỗ ngồi 'Độc Quyền Thuyền Trưởng' ngay trên đầu Sư Tử Mặt Trời của Monkey D. Luffy!"
    },
    {
      id: "galley",
      num: "02",
      name: "Nhà Bếp 5 Sao & Phòng Ăn Của Sanji",
      nameEn: "Galley & Dining Room",
      deck: "Tầng 2 Đuôi Tàu (Upper Stern)",
      zone: "Khu bếp & Hội họp",
      bp: { x: 74, y: 49 },
      color: "#f59e0b",
      image: "assets/sunny/sunny_galley.png",
      owners: ["sanji", "luffy", "jinbe"],
      summary: "Căn bếp chuẩn nhà hàng biển Baratie được Franky thiết kế riêng theo yêu cầu khắt khe của Sanji, nối liền phòng ăn ấm cúng có bàn gỗ cong dài và cửa sổ tròn ngắm biển — nơi cả băng tụ họp ăn uống và bàn chiến lược trước mỗi hòn đảo.",
      functions: [
        "Tủ Lạnh Khóa Mật Mã 4 Số (7326): Thiết kế chống trộm tuyệt đối (chỉ Sanji, Nami và Robin biết mật khẩu!) kèm bẫy chuột thép để ngăn Luffy ăn sạch lương thực 1 tuần chỉ trong 1 đêm!",
        "Bếp công nghiệp cỡ lớn & Lò nướng đá: Cho phép Sanji nấu đủ khẩu phần khổng lồ cho cả 10 thành viên (trong đó Luffy ăn bằng 8 người!).",
        "Thang Tời Thức Ăn (Dumbwaiter): Nối thẳng từ nhà bếp xuống Thủy Cung Bar tầng dưới để chuyển đồ uống & hải sản tức thì.",
        "Ốc Sên Truyền Tin & Bảng Thực Đơn: Trung tâm hội họp dùng bữa mỗi ngày của Băng Mũ Rơm."
      ],
      highlight: "Mật mã tủ lạnh 7-3-2-6 (Na-Mi-Sa-N) mà Luffy luôn tìm mọi cách phá khóa bất thành!"
    },
    {
      id: "aquarium_bar",
      num: "03",
      name: "Thủy Cung Bar Dưới Lòng Tàu (Aquarium Bar)",
      nameEn: "Aquarium Bar & Lounge",
      deck: "Tầng 1 Thân Tàu (Lower Stern)",
      zone: "Quán bar đại dương 360°",
      bp: { x: 73, y: 65 },
      color: "#06b6d4",
      image: "assets/sunny/sunny_aquarium_bar.png",
      owners: ["sanji", "brook", "jinbe", "robin"],
      summary: "Căn phòng lộng lẫy và thư giãn nhất trên Thousand Sunny! Toàn bộ tường cong bao quanh phòng là bể thủy cung kính cường lực khổng lồ chứa đầy cá đại dương và cả cá mập nhỏ bơi lượn ngay sau lưng ghế sofa da đỏ sang trọng.",
      functions: [
        "Bể Cá Sống Tươi Nguyên Liệu: Cá câu trên boong rơi thẳng xuống đây vừa làm cảnh ngắm tuyệt đẹp vừa là kho hải sản tươi sống 24/7 cho Sanji.",
        "Quầy Bar Pha Chế & Ghế Sofa Cong: Nơi Sanji pha cocktail cho Nami & Robin, còn Brook gảy đàn violin tạo không gian nhạc sống.",
        "Khu Tiếp Khách VIP: Nơi đón tiếp các đồng minh thân thiết như Vivi, Law, Kin'emon, Carrot, Yamato mỗi khi lên tàu."
      ],
      highlight: "Bể kính cường lực dày chịu áp suất lớn — kể cả khi lặn sâu 10.000m xuống Đảo Người Cá vẫn ngắm được quái vật biển ngoài khơi!"
    },
    {
      id: "mens_quarters",
      num: "04",
      name: "Phòng Ngủ Nam (Men's Quarters)",
      nameEn: "Men's Quarters",
      deck: "Tầng 1 Mũi Tàu (Lower Bow)",
      zone: "Khu nghỉ ngơi nam giới",
      bp: { x: 26, y: 59 },
      color: "#3b82f6",
      image: "assets/sunny/sunny_mens_quarters.png",
      owners: ["luffy", "zoro", "usopp", "chopper", "brook"],
      summary: "Khoang ngủ đậm chất tàu hải tặc cổ điển nằm ở phía trước mũi tàu với 2 tầng giường gỗ đóng sát vách cong, võng treo giữa phòng, tủ đồ cá nhân, bàn họp nhỏ và chuông báo thức khẩn cấp nối thẳng lên Đài Quan Sát.",
      functions: [
        "6 Giường Tầng Gỗ + Võng Treo: Chỗ ngủ quen thuộc của Luffy, Zoro, Usopp, Sanji, Chopper và Brook (Luffy rất thích nằm võng hoặc ngủ lăn lóc trên sàn!).",
        "Hệ Thống Chuông Báo Động Từ Cột Buồm: Khi người gác trên Crow's Nest phát hiện tàu Hải Quân hay đảo mới, chuông rung đánh thức cả phòng ngay lập tức.",
        "Bảng Treo Áp Phích Truy Nã: Dán trọn bộ lệnh truy nã tăng dần của cả băng từ 30 triệu đến 3 tỷ Belly (chỉ trừ tấm vẽ xấu của Sanji bị giấu đi!)."
      ],
      highlight: "Cửa vào ngay dưới mũi tàu nên mọi cuộc đột kích hay biến cố đều có thể chạy thẳng lên Boong Cỏ trong 2 giây!"
    },
    {
      id: "womens_quarters",
      num: "05",
      name: "Phòng Ngủ Nữ & Vườn Quýt Bell-mère",
      nameEn: "Women's Quarters & Tangerine Grove",
      deck: "Tầng 2 Mũi Tàu (Upper Bow)",
      zone: "Khu riêng Nami & Robin",
      bp: { x: 29, y: 47 },
      color: "#ec4899",
      image: "assets/sunny/sunny_womens_quarters.png",
      owners: ["nami", "robin"],
      summary: "Căn phòng thanh lịch, sáng sủa và sạch sẽ nhất tàu dành riêng cho Nami và Nico Robin, trang trí tông hồng-kem với giường đôi êm ái, bàn trang điểm, tủ quần áo cổ điển, két sắt kho báu và lối đi thẳng ra ban công trồng 3 cây quýt kỷ vật của mẹ Bell-mère.",
      functions: [
        "Khu Nghỉ Ngơi Tuyệt Đối Riêng Tư: Franky lắp khóa chống đột nhập chuyên dụng (Sanji bị cấm bén mảng!).",
        "Két Sắt & Rương Kho Báu Của Nami: Cất giữ toàn bộ ngân quỹ Belly, vàng bạc và bản vẽ hải đồ quý giá của Băng Mũ Rơm.",
        "Vườn Quýt Bell-mère & Vườn Hoa Của Robin: 3 cây quýt từ Làng Cocoyasi được chuyển nguyên vẹn từ Going Merry sang, cung cấp vitamin C chống bệnh scorbut trên biển."
      ],
      highlight: "3 cây quýt quý giá của Bell-mère là sợi dây kỷ niệm thiêng liêng nối liền Going Merry và Thousand Sunny!"
    },
    {
      id: "library",
      num: "06",
      name: "Thư Viện Tròn & Đài Vẽ Hải Đồ",
      nameEn: "Library & Navigation Room",
      deck: "Tầng 3 Đỉnh Khoang (Top Deck)",
      zone: "Tri thức & Định vị",
      bp: { x: 66, y: 36 },
      color: "#a855f7",
      image: "assets/sunny/sunny_library.png",
      owners: ["robin", "nami"],
      summary: "Phòng thư viện hình tròn tuyệt đẹp nằm ngay bên dưới phòng tắm tầng thượng, được bao quanh bởi giá sách khổng lồ chứa hàng nghìn cuốn sách của cả băng (trừ Luffy không có cuốn nào!), đồng thời là trung tâm vẽ Bản Đồ Thế Giới của Nami.",
      functions: [
        "Tủ Sách Lịch Sử & Khảo Cổ Của Robin: Lưu giữ các tài liệu cổ, ghi chép giải mã Poneglyph và kiến thức lịch sử từ Ohara & Elbaf.",
        "Bàn Vẽ Hải Đồ & La Bàn Log Pose Của Nami: Nơi Nami theo dõi thời tiết Tân Thế Giới, đo dòng hải lưu và hoàn thiện giấc mơ vẽ bản đồ toàn thế giới.",
        "Ghế Dài Vòng Cung Quanh Phòng: Không gian đọc sách yên tĩnh bậc nhất với ánh sáng ngập tràn qua dãy cửa sổ tròn."
      ],
      highlight: "Mọi thành viên đều có kệ sách riêng (y học của Chopper, ẩm thực của Sanji, cơ khí của Franky...) — duy chỉ có Luffy là 0 cuốn!"
    },
    {
      id: "crows_nest",
      num: "07",
      name: "Đài Quan Sát 360° & Phòng Tập Tạ Của Zoro",
      nameEn: "Crow's Nest Observatory & Gym",
      deck: "Đỉnh Cột Buồm Chính (Cao 50m)",
      zone: "Quan sát & Rèn thể lực",
      bp: { x: 50, y: 15 },
      color: "#10b981",
      image: "assets/sunny/sunny_crows_nest.png",
      owners: ["zoro", "usopp"],
      summary: "Tháp canh vòm kính toàn cảnh 360° đặt trên đỉnh cột buồm chính cao chót vót — nơi ngắm trọn đường chân trời Tân Thế Giới, đồng thời là phòng tập thể lực địa ngục chất đầy tạ sắt nặng hàng tấn của Roronoa Zoro.",
      functions: [
        "Vòm Kính Quan Sát 360° & Kính Viễn Vọng Đồng: Phát hiện sớm bão tố, đảo mới, Hải Vương và hạm đội Hải Quân từ khoảng cách hàng chục hải lý.",
        "Ống Loa Liên Lạc Nội Bộ: Nối thẳng xuống Phòng Ngủ Nam và Bánh Lái giúp báo động tức thì không cần leo xuống.",
        "Phòng Tập Tạ Siêu Nặng Của Zoro: Chứa những quả tạ sắt khổng lồ nặng từ vài trăm kg đến 4 tấn để Zoro rèn cơ bắp mỗi ngày (và ngủ trưa!)."
      ],
      highlight: "Để lên được đây phải trèo cột buồm hoặc dùng thang dây ròng rọc — địa bàn quen thuộc nhất của Kiếm sĩ Zoro!"
    },
    {
      id: "sickbay",
      num: "08",
      name: "Phòng Y Tế & Điều Chế Thuốc Của Chopper",
      nameEn: "Sickbay / Infirmary",
      deck: "Tầng 2 Thân Tàu (Mid-Stern)",
      zone: "Chăm sóc & Cứu thương",
      bp: { x: 64, y: 50 },
      color: "#f43f5e",
      image: "assets/sunny/sunny_sickbay.png",
      owners: ["chopper"],
      summary: "Phòng khám y khoa hiện đại, sạch tinh tươm được thiết kế vừa vặn theo tầm vóc của Bác sĩ Tony Tony Chopper — nơi cấp cứu mọi chấn thương sau những trận tử chiến sinh tử và nghiên cứu các công thức thuốc chữa bách bệnh.",
      functions: [
        "Khu Cấp Cứu & Phẫu Thuật Nhanh: Giường bệnh cố định chống rung lắc khi tàu gặp sóng lớn, băng gạc và dụng cụ phẫu thuật tiêu chuẩn cao.",
        "Tủ Thảo Dược & Bàn Điều Chế Rumble Ball: Lưu trữ hàng trăm loại dược liệu quý thu thập từ Drum, Đảo Chim Torino, Zou, Wano và Egghead.",
        "Ghế Xoay Bác Sĩ Yêu Thích: Chiếc ghế da xoay mà Chopper rất khoái ngồi quay tít mỗi khi nghỉ ngơi!"
      ],
      highlight: "Chính tại đây Chopper đã cải tiến công thức Rumble Ball và điều chế kháng thể chống dịch bệnh Băng Quỷ ở Wano!"
    },
    {
      id: "usopp_workshop",
      num: "09",
      name: "Xưởng Chế Tạo Vũ Khí & Vườn Pop Green (Usopp)",
      nameEn: "Usopp's Factory & Lab",
      deck: "Tầng 1 Giữa Tàu (Lower Mid)",
      zone: "Sáng chế vũ khí & Đạn dược",
      bp: { x: 42, y: 65 },
      color: "#eab308",
      image: "assets/sunny/sunny_usopp_workshop.png",
      owners: ["usopp", "nami"],
      summary: "Căn phòng sáng tạo rộn ràng mùi thuốc súng và cây cỏ nằm cạnh Xưởng Đóng Tàu của Franky — nơi Xạ thủ Usopp chế tạo hàng trăm loại đạn đặc biệt, nâng cấp Súng Cao Su Đen Kabuto và độ lại Gậy Thời Tiết Sorcery Clima-Tact cho Nami.",
      functions: [
        "Bàn Chế Tạo Đạn & Thiết Bị Dial: Lắp ghép Impact Dial, Breath Dial từ Skypiea vào các loại vũ khí độc dị.",
        "Khu Ươm Hạt Giống Pop Green: Chăm sóc các loài thực vật ăn thịt & bẫy siêu tốc từ Quần Đảo Boin (Sargasso, Impact Wolf, Rafflesia...).",
        "Góc Sáng Chế Chung Với Franky: Cửa thông thẳng sang xưởng Franky để bộ đôi kỹ sư cùng độ đồ công nghệ cao!"
      ],
      highlight: "Nơi ra đời cây Gậy Thời Tiết Sorcery Clima-Tact (hiện nay có cả Homie sấm sét Zeus cư trú bên trong!)."
    },
    {
      id: "franky_factory",
      num: "10",
      name: "Xưởng Đóng Tàu & Kho Vũ Khí Của Franky",
      nameEn: "Franky's Weapon Development Room",
      deck: "Tầng 1 Giữa Tàu (Main Hangar)",
      zone: "Cơ khí & Bảo trì tàu",
      bp: { x: 54, y: 67 },
      color: "#0ea5e9",
      image: "assets/sunny/sunny_franky_factory.png",
      owners: ["franky"],
      summary: "Nhà xưởng cơ khí rộng lớn và tối tân nhất trong bụng Thousand Sunny — đại bản doanh chế tác của Thợ Đóng Tàu Siêu Nhân Franky, trang bị cần cẩu trần, lò rèn, máy hàn laser và kho gỗ Bảo Thụ Adam dự phòng để sửa chữa tàu bất cứ lúc nào.",
      functions: [
        "Xưởng Chế Tạo & Bảo Trì General Franky (BF-38): Nơi Franky tự nâng cấp cơ thể cyborg BF-37 bằng công nghệ học được từ phòng thí nghiệm Vegapunk tại Đảo Karakuri.",
        "Kho Dự Trữ Gỗ Bảo Thụ Adam & Thép Wapometal: Đảm bảo sửa chữa mọi hư hại trên thân tàu ngay giữa đại dương Tân Thế Giới.",
        "Hệ Thống Nạp Năng Lượng Cola Trung Tâm: Điều phối thùng Cola tới cả động cơ Coup de Burst lẫn khẩu Gaon Cannon phía mũi tàu!"
      ],
      highlight: "Nơi khai sinh siêu robot hợp thể Iron Pirate General Franky khiến Luffy, Usopp và Chopper phát cuồng mắt lấp lánh sao!"
    },
    {
      id: "soldier_dock",
      num: "11",
      name: "Hệ Thống Ụ Tàu Bí Mật Soldier Dock (Kênh 0 → 4)",
      nameEn: "Soldier Dock System (Channels 0–4)",
      deck: "Đáy Thân Tàu (Hull Core)",
      zone: "Khoang xoay 5 phương tiện chiến đấu",
      bp: { x: 50, y: 79 },
      color: "#f97316",
      image: "assets/sunny/sunny_soldier_dock.png",
      owners: ["franky", "usopp", "chopper", "nami", "jinbe"],
      summary: "Kiệt tác kỹ thuật gây choáng ngợp nhất của Franky! Một khoang xoay cơ khí khổng lồ nằm sâu trong bụng tàu chia thành 5 Kênh (Channel 0 đến 4) chứa các phương tiện tác chiến đặc chủng phóng thẳng ra biển qua cửa sập hai bên mạn tàu!",
      functions: [
        "Kênh 0 — Cặp Bánh Guồng Cola: Bung 2 bánh guồng khổng lồ hai bên thân tàu giúp vượt qua vùng biển lặng gió (Calm Belt) hoặc ngược dòng xoáy!",
        "Kênh 1 — Ngựa Trắng Shiro Mokuba I: Chiếc Waver phản lực độ đầu ngựa trắng siêu tốc dành riêng cho Hoa tiêu Nami lướt sóng.",
        "Kênh 2 — Mini Merry II: Chiếc tàu chạy hơi nước 4 chỗ mang hình đầu cừu Going Merry huyền thoại dùng để đổ bộ vào đảo & mua sắm!",
        "Kênh 3 — Tàu Ngầm Cá Mập Shark Submerge III: Tàu lặn trinh sát đáy biển sâu tới 5.000m (có Ốc Sên Truyền Tin liên lạc trực tiếp về tàu mẹ).",
        "Kênh 4 — Xe Máy Tê Giác Kurosai FR-U IV & Xe Tăng Brachio Tank V: Hai cỗ máy bọc thép có thể HỢP THỂ (Docking!) thành đại robot khổng lồ General Franky!"
      ],
      highlight: "Chỉ cần gạt cần chọn số 0–4 trên boong tàu, cả khoang xoay khổng lồ tự động xoay đúng phương tiện ra cửa phóng!"
    },
    {
      id: "bath_engine",
      num: "12",
      name: "Phòng Tắm Suối Nóng & Động Cơ Coup de Burst",
      nameEn: "Grand Bathhouse & Cola Engine Room",
      deck: "Tầng Thượng Đuôi Tàu & Khoang Đuôi",
      zone: "Thư giãn & Phản lực bay 1km",
      bp: { x: 82, y: 38 },
      color: "#38bdf8",
      image: "assets/sunny/sunny_bath_engine.png",
      owners: ["franky", "jinbe", "luffy", "nami"],
      summary: "Sự kết hợp hoàn hảo giữa thiên đường thư giãn (Phòng tắm bồn gỗ bách kiểu Nhật sang trọng ngắm toàn cảnh đại dương trên tầng cao nhất) và trái tim sức mạnh kinh hoàng phía đuôi tàu: Hệ thống Động cơ Phản lực Cola Coup de Burst!",
      functions: [
        "Phòng Tắm Suối Nóng Ngắm Biển (Tầng 3 Đuôi Tàu): Bồn tắm nước nóng lớn chứa được cả nhóm cùng lúc, cửa kính lớn ngắm mây trời Tân Thế Giới.",
        "Phòng Máy Cola Coup de Burst (Đuôi Tàu): Nạp 3 thùng Cola áp suất cao để phóng luồng khí nén khổng lồ đẩy cả con tàu dài 39m BAY VỌT LÊN TRỜI XA 1 KILÔMÉT thoát khỏi vòng vây Buster Call hay hạm đội Tứ Hoàng!",
        "Phòng Bánh Lái Của Jinbe: Khu vực điều khiển bánh lái cao cấp nơi 'Hiệp Sĩ Biển Cả' Jinbe lướt Thousand Sunny xuyên qua cả ống sóng thần Green Room của Big Mom!"
      ],
      highlight: "Coup de Burst là 'tuyệt chiêu chạy thoát thần thánh' từng cứu Băng Mũ Rơm khỏi Garp, Kizaru, Big Mom và cả Ngũ Lão Tinh tại Egghead!"
    }
  ]
};
