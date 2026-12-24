/* ============================================================================
   ONE PIECE GRAND ATLAS — LANDMARK & INDOOR INTERIOR DATABASE
   Landmark maps and optional separate perspective illustrations.
   ============================================================================ */

window.ONEPIECE_INDOORS = (function () {
  // Exact per-building bespoke indoor profiles (iconics across every saga)
  const BY_BUILDING_ID = {
    buggy_tent: {
      image: "assets/indoors/orange_circus.webp",
      indoorTitle: "Lều xiếc Hải Tặc Buggy",
      atmosphere: "Orange Town · Sân diễn dưới lều sọc đỏ trắng",
      summary: "Sân khấu tròn, khán đài gỗ, đạo cụ và lối hậu trường của lều xiếc Buggy.",
      rooms: ["Sân diễn trung tâm", "Khán đài gỗ", "Kho đạo cụ và hậu trường"],
      zones: [[5, 6], [8, 3.5], [7.8, 7.5]],
      artifacts: ["Đạo cụ xiếc", "Đại bác Buggy"],
      events: "Buggy dùng sân diễn làm nơi đối đầu với Luffy và người dân Orange Town.",
    },
    cocoa_weed: {
      indoorTitle: "Đường tuyết từ Cocoa Weed tới Gyasta",
      atmosphere: "Đảo Drum · Vương quốc Sakura",
      summary: "Dalton, Vivi và Usopp tới Cocoa Weed tìm bác sĩ cho Nami. Kureha vừa rời quán ăn để lên đường tới Gyasta.",
      rooms: [
        "Quán Stool: Kureha và Chopper chữa bệnh cho Tamachibi tại Cocoa Weed.",
        "Cầu đá: Con đường nối hai thị trấn băng qua suối tuyết.",
        "Gyasta: Thị trấn nằm ngay dưới những sườn núi trượt tuyết.",
      ],
      zones: [[6.7,9],[4.6,6.9],[6.9,3]],
      positions: [[4.6,6.9,1],[6.5,3.1,2],[7.8,3.4,2],[7.3,8.9,0],[5.9,8.4,0],[3.1,7.4,1]],
      artifacts: ["Túi thuốc của Kureha", "Xe trượt tuyết"],
      events: "Tin Wapol trở về khiến Dalton phải quay lại Bighorn.",
    },
    ordeal_balls: {
      image: "assets/indoors/ordeal_balls.webp",
      indoorTitle: "Rừng Lạc Lối",
      atmosphere: "Upper Yard · Thử thách Bóng",
      summary: "Luffy, Sanji và Usopp đi thuyền Karasumaru vào rừng. Satori dùng Mantra để đọc chuyển động của họ.",
      rooms: [
        "Sông mây: Con thuyền trôi theo dòng mây vào rừng.",
        "Bãi bóng: Những quả cầu mây giống hệt nhau có thể giấu rắn hoặc phát nổ.",
        "Lối ra: Giữa rừng cây chằng chịt là đường dẫn ra khỏi thử thách.",
      ],
      zones: [[1,4.9],[5.7,5.6],[8.9,4.1]],
      positions: [[6.3,4.5,1],[4.8,6.2,1],[7.3,6.4,1],[1,4.9,0]],
      artifacts: ["Impact Dial", "Thuyền Karasumaru", "Bóng mây bất ngờ"],
      events: "Usopp đuổi theo thuyền trong khi Luffy và Sanji phối hợp đối phó với Satori.",
    },
    ordeal_string: {
      indoorTitle: "Mạng dây mây của Shura", atmosphere: "Upper Yard · Thử thách Dây",
      summary: "Shura cưỡi chim Fuza, dùng dây mây vô hình giữ chân đối thủ rồi tấn công bằng thương lửa.",
      rooms: ["Vách rừng: Đường vào khe núi.", "Mạng mây: Những sợi dây mảnh căng giữa các cây.", "Bệ đá: Vị trí quan sát phía bên kia vực."],
      zones: [[2,5.9],[5.5,5.1],[9,5.6]], artifacts: ["Thương lửa", "Dây mây"],
      events: "Gan Fall và Pierre tới cứu Chopper khi Shura tấn công tàu Going Merry.",
    },
    ordeal_swamp: {
      indoorTitle: "Đầm mây của Gedatsu", atmosphere: "Upper Yard · Thử thách Đầm Lầy",
      summary: "Những vùng mây trông như mặt đất có thể nhấn chìm người đặt chân lên chúng.",
      rooms: ["Đầm mây: Mây lún dưới chân người đi.", "Đá bước: Lối đi hẹp giữa các đầm.", "Rễ cây: Nền đất cao ở bìa rừng."],
      zones: [[2.9,5.4],[5.6,7.7],[7.8,3.2]], artifacts: ["Jet Dial", "Mây đầm lầy"],
      events: "Chopper đối đầu Gedatsu trong cuộc sinh tồn ở Upper Yard.",
    },
    ordeal_iron: {
      indoorTitle: "Đấu trường của Ohm", atmosphere: "Upper Yard · Thử thách Sắt",
      summary: "Ohm cùng chó Holy trấn giữ khu phế tích. Mây sắt có thể biến thành lưỡi kiếm hay hàng rào.",
      rooms: ["Vành đai: Lồng thép gai bao quanh di tích.", "Đấu trường: Khoảng sân giữa các cột đá.", "Đền cổ: Bậc thang lên tầng cao của di tích."],
      zones: [[2.5,4.4],[5.6,6.1],[6.6,3.8]], artifacts: ["Kiếm mây sắt", "Hàng rào thép gai"],
      events: "Zoro phải tìm cách vượt qua tầm đánh của thanh kiếm biến hình của Ohm.",
    },
    // --- ROMANCE DAWN ---
    partys_bar: {
      costumes: {
        luffy: "assets/fullbody/child_luffy.png",
        shanks: "assets/fullbody/young_shanks.png",
      },
      // Positions in the cutaway, following the cast order in cast.js.
      laterPositions: [[3.3, 5.7, 0], [4.8, 6.1, 0], [6.4, 7.6, 1]],
      positions: [
        [3.3, 5.5, 0], [4.6, 6.1, 0], [5.9, 5.5, 1], [8.9, 7.4, 1],
        [7.5, 5.2, 1], [6.6, 7.7, 1], [5.1, 8.9, 1], [2.1, 7.6, 0],
        [4.2, 3.0, 2], [5.7, 2.8, 3], [7.2, 2.6, 3], [8.5, 3.0, 3],
      ],
      image: "assets/indoors/partys_bar.webp",
      indoorTitle: "Không Gian Bên Trong Quán Rượu Partys Bar",
      atmosphere: "Ấm cúng · Mùi gỗ sồi, rượu rum & tiếng cười hải tặc",
      summary: "Quán rượu gỗ mộc mạc nhưng ấm áp nhất Làng Foosha do chị Makino làm chủ — nơi Băng Tóc Đỏ đóng quân suốt một năm và cũng là căn phòng định mệnh nơi cậu bé Luffy 7 tuổi ăn nhầm Trái Gomu Gomu no Mi (Hito Hito no Mi, Model: Nika) trong chiếc rương gỗ đặt ngay trên quầy bar.",
      rooms: [
        "Quầy bar gỗ dài chữ L: Kệ trưng bày hàng chục chai rượu East Blue, bình sữa tươi cho Luffy và sổ ghi nợ 'Kho Báu Tương Lai' của cậu bé.",
        "Khu bàn ghế gỗ sồi trung tâm: Nơi Shanks, Benn Beckman, Lucky Roux và Yasopp từng ngồi nâng ly cùng dân làng Foosha và chạm trán sơn tặc Higuma.",
        "Góc tủ rương chiến lợi phẩm: Vị trí từng đặt chiếc rương chứa Trái Ác Quỷ màu tím xoắn ốc mà Shanks cướp từ tàu CP9 (Who's-Who).",
        "Gác xép sinh hoạt tầng 2: Phòng ở gọn gàng của Makino với cửa sổ gỗ nhìn thẳng ra Cối Xay Gió và vịnh biển Dawn Island."
      ],
      artifacts: [
        "Chiếc rương gỗ trống từng chứa Trái Gomu Gomu no Mi",
        "Hóa đơn ghi nợ bằng... lời hứa trở thành Vua Hải Tặc của Luffy",
        "Bức ảnh truy nã đầu tiên của Luffy (30 triệu Belly) dán trang trọng sau quầy"
      ],
      events: "Luffy tự rạch vết sẹo dưới mắt trái để chứng minh lòng dũng cảm, ăn Trái Ác Quỷ huyền thoại và nghe Shanks kể chuyện Đại Hải Trình."
    },
    windmill_foosha: {
      indoorTitle: "Bên Trong Tháp Cối Xay Gió Làng Foosha",
      atmosphere: "Gió biển lồng lộng · Mùi bột mì & bánh răng gỗ cổ",
      summary: "Biểu tượng cao nhất của Làng Foosha. Bên trong tháp là hệ thống trục bánh răng gỗ khổng lồ quay nhịp nhàng nhờ gió biển East Blue, đồng thời là đài quan sát cao nhất nơi Luffy thuở nhỏ thường trèo lên ngóng tàu hải tặc ngoài khơi.",
      rooms: [
        "Tầng trệt nghiền bột: Cối đá tròn khổng lồ, bao tải lúa mì xếp dọc tường đá và mùi thơm rơm khô đồng quê.",
        "Tầng trục truyền động gỗ: Hệ thống bánh răng, dây chão và trục xoay nối thẳng ra bốn cánh quạt vải bạt trắng bên ngoài.",
        "Ban công đỉnh tháp: Cửa chớp gỗ mở ra toàn cảnh Làng Foosha, Núi Colubo và mũi đá nơi Shanks trao lại chiếc Mũ Rơm."
      ],
      artifacts: ["Hệ thống bánh răng gỗ sồi 50 năm tuổi", "Kính viễn vọng đồng cũ của dân làng gác bờ biển"],
      events: "Điểm ngắm hoàng hôn quen thuộc của Luffy và nơi dân làng chạy lên reo hò mỗi khi báo hải âu đưa tin về chiến công mới của Băng Mũ Rơm."
    },
    dadan_hut: {
      indoorTitle: "Bên Trong Căn Cứ Sơn Tặc Gia Đình Dadan (Núi Colubo)",
      atmosphere: "Ồn ào · Khói bếp thịt thú rừng & đậm tình huynh đệ ASL",
      summary: "Ngôi nhà gỗ rộng lớn nằm sâu giữa rừng già Núi Colubo do bà trùm sơn tặc Curly Dadan cai quản. Dù mang tiếng ổ sơn tặc, đây thực chất là mái ấm tuổi thơ rộn rã tiếng cãi vã và tiếng cười của ba anh em kết nghĩa Ace – Sabo – Luffy.",
      rooms: [
        "Phòng sinh hoạt chung & Bếp lửa lớn: Chiếc bàn dài nơi Ace, Sabo và Luffy tranh nhau từng miếng thịt lợn rừng, cá sấu khổng lồ săn được ngoài rừng.",
        "Phòng ngủ tập thể tầng trên: Ba chiếc đệm kề sát nhau đầy vết sứt mẻ do ba cậu nhóc luyện tập đấu vật mỗi tối.",
        "Kho cất vũ khí & Chiến lợi phẩm: Chất đầy ống sắt của Sabo, gậy gỗ của Ace và các tấm áp phích truy nã Garp ném lại."
      ],
      artifacts: ["Ba chén rượu sake kết nghĩa anh em ASL (cất giữ tại gốc cây gần nhà)", "Tờ báo đưa tin Luffy sống sót sau Marineford thấm đẫm nước mắt của Dadan"],
      events: "Phó Đô Đốc Garp gửi gắm Ace và Luffy tại đây; ba anh em lớn lên, rèn luyện sinh tồn trước khi lần lượt dong buồm ra khơi."
    },
    marine_base_153: {
      indoorTitle: "Bên Trong Căn Cứ Hải Quân Chi Nhánh 153 (Shells Town)",
      atmosphere: "Nghiêm nghị · Tường đá trắng & cờ Hải Quân",
      summary: "Pháo đài Hải Quân nằm trên ngọn đồi cao nhất Shells Town, từng bị Đại Tá Morgan Tay Rìu cai trị bằng thiết quân luật trước khi bị Luffy và Zoro lật đổ.",
      rooms: [
        "Văn phòng Chỉ huy tầng thượng: Đặt bàn làm việc bằng đá cẩm thạch và lối thẳng ra sân thượng dựng bức tượng khổng lồ của Morgan.",
        "Phòng giam & Kho vũ khí: Nơi cất giữ ba thanh kiếm (trong đó có Wado Ichimonji) của Roronoa Zoro trước khi Luffy lấy lại.",
        "Doanh trại thủy binh: Sảnh điểm danh nơi Koby lần đầu khoác lên bộ quân phục Hải Quân và nhận cái chào quân lễ danh dự."
      ],
      artifacts: ["Cọc gỗ hành quyết ngoài sân cỏ nơi Zoro chịu đói 9 ngày", "Quân hàm lính mới đầu tiên của Koby"],
      events: "Luffy giải cứu Zoro, đánh bại Đại Tá Morgan, chính thức chiêu mộ kiếm sĩ đầu tiên của Băng Mũ Rơm và mở ra giấc mơ Đô Đốc của Koby."
    },

    // --- BARATIE ---
    baratie_ship: {
      image: "assets/indoors/baratie_hall.webp",
      indoorTitle: "Bên Trong Nhà Hàng Biển Baratie (Đại Sảnh & Căn Bếp Chiến Trường)",
      atmosphere: "Náo nhiệt · Hương thơm ẩm thực biển thượng hạng & mùi thuốc súng",
      summary: "Nhà hàng nổi khổng lồ hình cá khổng lồ neo giữa biển East Blue do 'Chân Đỏ' Zeff sáng lập. Không gian bên trong lộng lẫy như nhà hàng 5 sao nhưng các đầu bếp lại là những gã giang hồ sẵn sàng tung cước dạy dỗ thực khách quỵt tiền.",
      rooms: [
        "Đại sảnh ăn uống tròn tầng 1: Sàn gỗ bóng loáng, đèn chùm pha lê biển, bàn phủ khăn trắng thanh lịch và cửa kính tròn ngắm sóng đại dương.",
        "Căn bếp mở rực lửa: Hàng chục chảo gang, lò nướng hải sản khổng lồ và đảo bếp nơi Sanji rèn luyện nghệ thuật nấu nướng đỉnh cao để tìm All Blue.",
        "Tầng hầm cơ khí 'Vây Chiến Đấu': Khoang kỹ thuật bật ra hai sàn đấu nổi bằng gỗ bên mạn tàu dùng để tiếp đón các băng hải tặc gây rối.",
        "Kho thực phẩm lạnh & Phòng Chủ tiệm Zeff: Nơi cất giữ công thức ẩm thực biển quý hiếm và chiếc nhật ký hành trình Grand Line của Zeff."
      ],
      artifacts: ["Tấm đĩa hải sản miễn phí Sanji nấu cho Gin lúc đói lả", "Thực đơn hải sản huyền thoại của Baratie"],
      events: "Zoro quyết đấu định mệnh với Đệ Nhất Kiếm Sĩ Dracule Mihawk; Luffy hạ Don Krieg; Sanji quỳ lạy cảm tạ ân tình nuôi dưỡng của Zeff để lên đường tìm All Blue."
    },

    // --- ARLONG PARK ---
    arlong_tower: {
      image: "assets/indoors/arlong_map_room.webp",
      indoorTitle: "Tháp Arlong Park và sân hồ",
      atmosphere: "Đảo Conomi · Bờ biển làng Cocoyasi",
      summary: "Đầu cá mập há miệng nhô lên trên mái ngói đỏ của tòa tháp. Ba vòm nước ở chân tháp dẫn ra dãy hồ giữa hai nhà thủy tạ. Trên tầng cao nhất, Arlong ép Nami vẽ hải đồ.",
      rooms: [
        "Tháp chính: Mở mặt cắt năm tầng và tìm phòng hải đồ của Nami.",
        "Sân hồ: Các lối đi bắc qua mặt nước giữa hai nhà thủy tạ.",
        "Cổng biển: Lối dẫn từ biển vào khu hồ của băng Arlong."
      ],
      zones: [[7.2, 3.25], [4.9, 6.35], [1.95, 8.35]],
      positions: [
        [7.6, 5.85, 0], [3.45, 6.15, 1], [6.1, 7.8, 1],
        [2.3, 5.9, 2], [6.05, 5, 0], [4.9, 6, 1],
        [1.2, 9, 2], [8.5, 5, 0], [3.25, 8.25, 1],
      ],
      artifacts: ["Cây bút vẽ nhuốm máu của Nami", "Tủ gỗ chứa hàng nghìn hải đồ bị Luffy dùng 'Gomu Gomu no Ono' đập tan nát để giải phóng Nami"],
      events: "Luffy đập vỡ toàn bộ căn phòng bản đồ cùng tòa tháp Arlong Park bằng cú đá rìu từ trời giáng, hét vang: 'Nami, cậu là đồng đội của tớ!'."
    },

    // --- DRUM ISLAND ---
    drum_castle: {
      image: "assets/indoors/drum_clinic.webp",
      indoorTitle: "Lâu đài Drum trên đỉnh núi tuyết",
      atmosphere: "Ấm áp giữa bão tuyết · Mùi thảo dược & ánh lửa lò sưởi",
      summary: "Tòa lâu đài đá cổ nằm chót vót trên đỉnh núi Drum Rockies cao 5.000m. Sau khi Wapol bỏ chạy, Bác sĩ Kureha biến nơi đây thành trung tâm nghiên cứu y học và phòng điều trị ấm áp, đồng thời là nơi Tony Tony Chopper học trọn bộ y thuật cứu người.",
      rooms: ["Cổng thành", "Sân trong", "Tháp lâu đài"],
      zones: [[4.6,6.7],[5.5,4.4],[6.4,2.8]],
      artifacts: ["Lá cờ hải tặc đầu lâu hoa anh đào của Bác sĩ Hiriluk", "Công thức bột hoa anh đào 30 năm nghiên cứu"],
      events: "Luffy leo tay trần lên vách núi băng 5.000m cõng Nami và Sanji, bảo vệ lá cờ của Hiriluk và chiêu mộ bác sĩ tuần lộc Chopper."
    },

    // --- ALABASTA ---
    alubarna_palace: {
      image: "assets/indoors/alubarna_tomb.webp",
      indoorTitle: "Bên Trong Hoàng Cung Alubarna & Lăng Mộ Hoàng Gia (Hầm Poneglyph)",
      atmosphere: "Uy nghiêm cổ kính · Ánh nắng sa mạc & bí mật 800 năm dưới lòng đất",
      summary: "Hoàng cung tráng lệ mang kiến trúc Ả Rập trắng-vàng mái vòm ngọc lam của gia tộc Nefertari nằm trên cao nguyên kinh đô Alubarna. Ẩn sâu bên dưới sàn đá là Lăng Mộ Hoàng Gia cất giữ phiến Poneglyph khắc bí mật về Vũ Khí Cổ Đại Pluton.",
      rooms: [
        "Đại Sảnh Ngai Vàng Alubarna: Các cột đá sa thạch chạm khắc hoa văn hoàng gia, mái vòm ngọc lam đón nắng sa mạc và thảm nhung đỏ dẫn tới ngai vàng Vua Cobra.",
        "Phòng Tiệc & Sân Đài Phun Nước Hoàng Gia: Nơi Băng Mũ Rơm được khoản đãi bữa đại tiệc lịch sử sau khi giải phóng Alabasta khỏi hạn hán.",
        "Hầm Mộ Hoàng Gia Bí Mật (Tomb of the Kings): Lối cầu thang đá xoắn ốc dẫn xuống căn phòng ngầm thắp đuốc, chính giữa đặt khối đá vuông Poneglyph màu xanh đen khắc vị trí Vũ Khí Cổ Đại Pluton."
      ],
      artifacts: ["Phiến Poneglyph Alabasta khắc vị trí Vũ Khí Cổ Đại Pluton", "Lá thư cổ 800 năm của Nữ Hoàng Nefertari D. Lili"],
      events: "Trận quyết chiến sinh tử giữa Luffy và Thất Vũ Hải Crocodile làm sụp đổ tầng hầm lăng mộ; Nico Robin đọc Poneglyph và quyết định gia nhập Băng Mũ Rơm."
    },
    rain_dinners: {
      image: "assets/indoors/rain_dinners_scene.webp",
      indoorTitle: "Bên Trong Sòng Bạc Rain Dinners (Kim Tự Tháp Cá Sấu & Tầng Hầm VIP)",
      atmosphere: "Xa hoa lộng lẫy tầng trên · Lạnh lẽo chết chóc dưới hầm cá sấu chuối tầng dưới",
      summary: "Đại bản doanh sòng bạc kim tự tháp cá sấu vàng khổng lồ của Thất Vũ Hải Sir Crocodile tại Rainbase. Phía sau sảnh đánh bạc lấp lánh vàng bạc là cánh cửa sập bí mật dẫn thẳng xuống phòng VIP ngầm với hồ cá sấu khổng lồ Bananawani và chiếc lồng Đá Biển không thể phá vỡ.",
      rooms: [
        "Đại Sảnh Casino Tầng Trên: Bàn Roulette, bàn bài Poker, tượng cá sấu vàng ròng, đèn chùm pha lê và lối cửa sập bí mật dẫn xuống phòng VIP.",
        "Phòng Làm Việc VIP Của Mr. 0 (Crocodile): Bàn gỗ bọc da sang trọng nơi Crocodile điều hành kế hoạch Utopia của Baroque Works và tiếp chuyện Miss All Sunday (Robin).",
        "Hầm Giam Lồng Đá Biển (Seastone Cage): Chiếc lồng sắt Đá Biển khổng lồ đặt giữa bệ đá — nơi Luffy, Zoro, Nami, Usopp và Đại Tá Smoker từng bị nhốt chờ nước tràn vào.",
        "Hồ Cá Sấu Khổng Lồ Bananawani: Bể kính ngầm nuôi bầy cá sấu khổng lồ có sừng chuối ăn thịt cả Vua Biển; một con đã nuốt mất chìa khóa lồng trước khi bị Sanji (Mr. Prince) đá gục."
      ],
      artifacts: ["Chìa khóa thật của Lồng Đá Biển nằm trong bụng cá sấu Bananawani", "Hồ sơ mật Chiến Dịch Utopia & bột tạo mưa Dance Powder"],
      events: "Sanji cải trang 'Mr. Prince' đánh lừa Crocodile, giải cứu toàn bộ nhóm Luffy và Smoker khỏi hầm nước ngập cá sấu Bananawani."
    },
    clock_tower: {
      image: "assets/indoors/alubarna_clocktower_scene.webp",
      indoorTitle: "Bên Trong Tháp Đồng Hồ Quảng Trường Alubarna",
      atmosphere: "Căng thẳng nghẹt thở · Tiếng bánh răng đồng hồ & đồng hồ đếm ngược quả bom",
      summary: "Tòa tháp đồng hồ bằng đá sa thạch cao nhất quảng trường trung tâm kinh đô Alubarna — nơi Mr. 7 và Miss Father's Day ẩn nấp cùng khẩu đại bác chứa quả bom hẹn giờ đủ sức san phẳng cả quân Hoàng Gia lẫn Quân Nổi Dậy.",
      rooms: [
        "Tầng Trệt Cổng Vào & Phòng Canh: Cửa vòm đá sa thạch dẫn thẳng vào cầu thang xoắn ốc hẹp leo lên đỉnh tháp.",
        "Khoang Bánh Răng Đồng Hồ Khổng Lồ: Hàng loạt bánh răng đồng thau khổng lồ quay đều đặn cùng quả lắc vang vọng khắp quảng trường.",
        "Đài Chuông Đỉnh Tháp & Khẩu Đại Bác Bom Hẹn Giờ: Gian gác mái vòm thoáng gió nhìn ra toàn bộ quảng trường Alubarna, nơi Vivi phát hiện bom hẹn giờ vẫn tiếp tục đếm ngược."
      ],
      artifacts: ["Quả bom hủy diệt bán kính 5 km của Baroque Works", "Khẩu pháo đồng phóng bom đặt trên bệ đỉnh tháp"],
      events: "Cả Băng Mũ Rơm tung Vivi lên đỉnh tháp phá pháo, và Hộ Vệ Thần Chim Ưng Pell đã gắp quả bom bay vút lên tầng mây cao, hy sinh thân mình cứu sống hàng vạn người dân Alabasta."
    },
    yuba_oasis: {
      image: "assets/indoors/yuba_oasis_scene.webp",
      indoorTitle: "Bên Trong Ốc Đảo Yuba & Giếng Đào Giữa Bão Cát Của Ông Toto",
      atmosphere: "Khô cằn gió cát · Ấm áp nghị lực kiên cường của người dân Alabasta",
      summary: "Từng là ốc đảo trù phú nhất phía Tây Alabasta trước khi bị bão cát liên miên do âm mưu Dance Powder của Crocodile vùi lấp. Chỉ còn lại lão ông Toto ngày đêm đào giếng tìm lại mạch nước ngầm cho quê hương.",
      rooms: [
        "Quán Trọ Đất Nung Yuba: Ngôi nhà vách đất ấm áp đầy bình gốm chứa nước, chiếu dệt và giường nghỉ nơi nhóm Luffy trú chân qua đêm bão cát.",
        "Sân Đào Giếng Nước Ngầm Của Ông Toto: Chiếc hố cát sâu hoắm với giàn giáo gỗ, xô gỗ và xẻng nơi Luffy phụ ông Toto đào suốt đêm tìm thấy nước ngọt.",
        "Khu Chợ Mái Bạt Cũ & Vườn Chà Là: Những gốc cây chà là kiên cường và lều vải từng là trạm dừng chân của các đoàn thương buôn sa mạc."
      ],
      artifacts: ["Bình nước Yuba quý giá ông Toto tự tay trao cho Luffy trước khi lên đường", "Chiếc xẻng gỗ mòn vẹt vì nhiều năm đào giếng giữa bão cát"],
      events: "Ông Toto trao bình nước Yuba cho Luffy — chính bình nước đó đã giúp Luffy nghĩ ra chiến thuật 'Water Luffy' đánh trúng thân thể cát Logia của Crocodile!"
    },
    nanohana_port: {
      image: "assets/indoors/nanohana_bazaar_scene.webp",
      indoorTitle: "Bên Trong Phố Cảng Nanohana · Quán Ăn Sa Mạc & Chợ Hương Liệu",
      atmosphere: "Náo nhiệt thơm nồng · Mùi nước hoa, gia vị sa mạc & khói lửa quán ăn",
      summary: "Thành phố cảng phồn hoa nổi tiếng với nước hoa và gia vị ở cửa sông Sandora — nơi Băng Mũ Rơm đặt chân đầu tiên lên Alabasta và cũng là nơi diễn ra cuộc hội ngộ kinh điển giữa Luffy, anh trai Portgas D. Ace và Đại Tá Smoker.",
      rooms: [
        "Quán Ăn 'Spice Bean' Bên Đường Cảng: Quầy ăn gỗ đầy ắp đĩa thịt sa mạc nơi Ace ngủ gục giữa bàn, Luffy đâm sầm vào Smoker bay xuyên 5 bức tường.",
        "Khu Chợ Nước Hoa & Gia Vị Nanohana: Các sạp mái che sặc sỡ bày bán hàng trăm lọ nước hoa quý, thảo dược và vải choàng sa mạc Alabasta.",
        "Cầu Cảng Gỗ Sông Sandora: Bến thuyền tấp nập tàu buôn và nơi Ace dùng Hỏa Quyền 'Hiken' đốt cháy cả hạm đội tàu truy đuổi của Baroque Works."
      ],
      artifacts: ["Tờ giấy sinh mệnh (Vivre Card) đầu tiên Ace trao cho Luffy", "Chiếc vòng tay & lọ nước hoa đặc sản cảng Nanohana"],
      events: "Luffy hội ngộ anh trai Portgas D. Ace giữa quán ăn Nanohana, Ace trao cho Luffy mảnh Vivre Card đầu tiên và chặn đứng Hải Quân giúp em trai tiến sâu vào sa mạc."
    },

    // --- SKYPIEA ---
    shandora_ruins: {
      artifacts: ["Văn tự dẫn đường đến tháp chuông"],
      events: "Robin tìm thấy phần chính của Shandora dưới lớp mây đảo ở chân Giant Jack.",
    },
    golden_belfry: {
      artifacts: ["Chuông Vàng", "Phiến Poneglyph về Poseidon", "Lời nhắn của Gol D. Roger"],
      events: "Sau trận chiến, Robin đọc văn tự cổ và lời nhắn khắc cạnh phiến đá.",
    },

    // --- WATER 7 ---
    dock_one: {
      image: "assets/indoors/water7_dock1.webp",
      indoorTitle: "Bên Trong Xưởng Đóng Tàu Dock 1 — Công Ty Galley-La",
      atmosphere: "Năng động rộn ràng · Mùi gỗ quý, tiếng búa cưa & hơi nước kênh đào",
      summary: "Xưởng đóng tàu vĩ đại nhất thế giới tại Thủ Đô Nước Water 7. Không gian mái vòm thép-gỗ khổng lồ chứa cùng lúc nhiều con tàu chiến khổng lồ trên hệ thống ụ tàu kênh đào hiện đại.",
      rooms: [
        "Ụ Đóng Tàu Chính Dock 1: Kênh nước xanh ngọc dẫn thẳng vào bên trong nhà xưởng, hai bên là giàn giáo gỗ cao vút và cần cẩu khổng lồ.",
        "Xưởng Chạm Khắc & Bản Vẽ Kỹ Thuật: Nơi các Đốc công hàng đầu (Paulie, Tilestone, Lulu, Kaku, Rob Lucci) đọc bản thiết kế và chế tác mũi tàu.",
        "Văn phòng Thị trưởng Iceburg (nối liền khu quản trị): Phòng làm việc kiểu Venice sang trọng — nơi từng giấu bản thiết kế Vũ Khí Cổ Đại Pluton."
      ],
      artifacts: ["Gỗ Bảo Thụ Adam dùng để đóng Thousand Sunny", "Bản thiết kế gốc Vũ Khí Cổ Đại Pluton (đã bị Franky đốt tại Enies Lobby)"],
      events: "Trận đột kích bất ngờ của gián điệp CP9 ẩn náu 5 năm; sau đó Franky cùng Iceburg ngày đêm hoàn thiện siêu chiến hạm Thousand Sunny ngay tại bến xưởng."
    },

    // --- ENIES LOBBY ---
    tower_justice: {
      image: "assets/indoors/enies_tower_law.webp",
      indoorTitle: "Bên Trong Tháp Tư Pháp (Tower of Law) — Căn Cứ Bí Mật CP9",
      atmosphere: "Lạnh lẽo uy nghiêm · Cẩm thạch trắng, thảm đỏ & tiếng sóng gầm",
      summary: "Tòa pháo đài đồ sộ nằm ngay phía sau Tòa Án Enies Lobby, là đại bản doanh của cơ quan tình báo tuyệt mật CP9 với hàng loạt căn phòng đối đầu sinh tử trước lối dẫn ra Cầu Do Dự.",
      rooms: [
        "Phòng Tổng Tư Lệnh Spandam: Trải thảm đỏ uy quyền, đặt tượng công lý, bảng lệnh Buster Call và chiếc Đen Đen Mushi Vàng nguy hiểm.",
        "Các Phòng Chiến Đấu Tầng 1–3: Nhà bếp nơi Sanji đấu Jabra, phòng tắm hơi của Kalifa, phòng làm việc sụp đổ dưới đường kiếm Asura của Zoro trước Kaku.",
        "Đường Hầm Dưới Đáy Biển: Hành lang kính-đá ngầm chạy dưới đáy vực xoáy nước nối thẳng sang Trụ Cột Cầu Do Dự — nơi Luffy tung Jet Gatling hạ Rob Lucci."
      ],
      artifacts: ["Chùm chìa khóa còng Đá Biển của Nico Robin", "Ốc Sên Truyền Tin Vàng kích hoạt Buster Call"],
      events: "Băng Mũ Rơm đứng ngang hàng trên nóc Tòa Án tuyên chiến với Chính Phủ Thế Giới; Robin bật khóc hét lên: 'Tôi muốn sống!'."
    },
    courthouse: {
      indoorTitle: "Bên Trong Tòa Án Tối Cao Enies Lobby",
      atmosphere: "Trang nghiêm đáng sợ · Búa phán quyết & tiếng hô 'Có Tội!'",
      summary: "Phòng xử án khổng lồ với hàng trăm ghế bồi thẩm đoàn (vốn là các tử tù) và ghế Chánh án 3 đầu Baskerville, nơi chưa từng tuyên một bản án vô tội nào trong 800 năm.",
      rooms: [
        "Khán phòng xét xử chính: Sàn đá caro đen trắng, bục chánh án khổng lồ và cửa sổ nhìn thẳng ra vực thác không đáy.",
        "Mái vòm Tòa Án: Nơi Sogeking (Usopp) dùng súng cao su Kabuto bắn cháy lá cờ Chính Phủ Thế Giới từ khoảng cách hàng trăm mét."
      ],
      artifacts: ["Chiếc búa xét xử khổng lồ của tòa án Chính Phủ", "Đòn bẩy hạ Cầu Kéo sang Tháp Tư Pháp"],
      events: "Franky và Gia tộc Franky cùng hai người khổng lồ Oimo – Kashii san phẳng tuyến phòng thủ để mở đường cho Luffy tiến vào Tháp Tư Pháp."
    },

    // --- THRILLER BARK ---
    mast_castle: {
      image: "assets/indoors/thriller_hall.webp",
      indoorTitle: "Bên Trong Lâu Đài Cột Buồm Gothic (Thriller Bark Mansion)",
      atmosphere: "Rùng rợn huyền bí · Nến tím lập lòe, mạng nhện & tiếng cười 'Kishishishi'",
      summary: "Tòa lâu đài Gothic khổng lồ dựng ngay trên cột buồm chính của con tàu-hòn đảo lớn nhất thế giới Thriller Bark. Bên trong đầy rẫy những bức tranh biết cử động, hành lang tối tăm và phòng thí nghiệm zombie của Tiến sĩ Hogback.",
      rooms: [
        "Đại Sảnh Khiêu Vũ Gothic: Cầu thang xoắn trải thảm nhung đỏ, đèn chùm pha lê bụi bặm, cửa sổ kính màu ánh trăng và hàng chục zombie quý tộc.",
        "Phòng Thí Nghiệm Phẫu Thuật Dr. Hogback: Căn phòng đầy bàn mổ, ống hóa chất phát sáng nơi Gecko Moria nhét chiếc bóng bị đánh cắp vào xác các huyền thoại.",
        "Hầm Đóng Băng Khổng Lồ (Oars' Freezer): Kho lạnh khổng lồ chứa xác Quỷ Khổng Lồ Oars — Zombie số 900 mang chiếc bóng của Luffy."
      ],
      artifacts: ["Thanh Đại Bảo Kiếm Thu Thủy (Shusui) từ xác Samurai Ryuma", "Chiếc hộp chứa bóng của hơn 100 chiến binh (Nightmare Luffy)"],
      events: "Băng Mũ Rơm hợp sức đánh bại Oars & Gecko Moria; Zoro gánh trọn toàn bộ nỗi đau của Luffy trước Bartholomew Kuma ('Chẳng có chuyện gì xảy ra cả!'); Brook gia nhập băng."
    },

    // --- SABAODY ---
    shakkys_bar: {
      image: "assets/indoors/shakkys_bar.webp",
      indoorTitle: "Bên Trong Quán Rượu Shakky's Rip-Off Bar (Khu Đước Số 13)",
      atmosphere: "Sành điệu trầm ấm · Tiếng nhạc jazz nhẹ & bong bóng nhựa cây bay ngoài cửa",
      summary: "Quán bar ẩn mình yên tĩnh trên sườn đồi rễ cây đước Khu 13 do cựu Nữ hoàng băng Kuja Shakuyaku mở, đồng thời là nơi ở quen thuộc của 'Vua Bóng Tối' Silvers Rayleigh — Thuyền phó Băng Vua Hải Tặc.",
      rooms: [
        "Quầy Bar Gỗ Cổ Điển: Ghế bọc da cao, tủ rượu quý sưu tầm từ khắp Tân Thế Giới và hóa đơn tính tiền 'cắt cổ' cho kẻ dám gây sự.",
        "Góc Bàn Đọc Báo Của Rayleigh: Nơi thuyền phó Băng Roger nhâm nhi rượu mạnh, đọc tin về 11 Siêu Tân Tinh và trò chuyện cùng Luffy về Gol D. Roger.",
        "Cửa sổ lớn nhìn ra Rừng Đước: Thấy rõ hàng ngàn bong bóng khổng lồ bay lên từ rễ cây Yarukiman."
      ],
      artifacts: ["Tấm thẻ Vivre Card của Silvers Rayleigh chia cho từng thành viên Băng Mũ Rơm", "Bộ dụng cụ bọc bong bóng tàu lặn xuống Đảo Người Cá"],
      events: "Rayleigh hé lộ bí mật về Gol D. Roger, Thế Kỷ Trống và One Piece — nhưng Luffy từ chối nghe đáp án vì muốn tự mình phiêu lưu."
    },

    // --- IMPEL DOWN ---
    newkama_hall: {
      image: "assets/indoors/newkama_land.webp",
      indoorTitle: "Bên Trong Tầng 5.5 Bí Mật — Thiên Đường Newkama Land",
      atmosphere: "Rực rỡ sôi động · Đèn sân khấu lấp lánh giữa lòng địa ngục đá",
      summary: "Khu vườn bí mật nằm kẹt giữa Tầng 5 (Địa Ngục Băng Giá) và Tầng 6 (Địa Ngục Vĩnh Hằng) do một tù nhân có năng lực đào hầm tạo ra và Nữ Hoàng Emporio Ivankov biến thành đại sảnh tiệc tùng bất tận ngoài tầm kiểm soát của cai ngục.",
      rooms: [
        "Đại Sảnh Sân Khấu & Tiệc Tùng: Bàn tiệc dài đầy rượu ngon và thịt nướng, ánh đèn màu lấp lánh cùng màn hình giám sát trộm toàn bộ camera của Impel Down.",
        "Phòng Điều Trị Hormone của Ivankov: Căn phòng y tế đặc biệt nơi Luffy trải qua hơn 20 giờ đấu tranh sinh tử chống lại kịch độc Hydra của Magellan bằng Hormone Chữa Lành.",
        "Đường Ống Bí Mật Thông Tầng 6: Lối đi bí mật dẫn Luffy, Ivankov và Inazuma xuống thẳng ngục sâu giải cứu Jinbe và Crocodile."
      ],
      artifacts: ["Hệ thống màn hình theo dõi trực tiếp mọi tầng Impel Down", "Tờ báo cập nhật giờ hành quyết Portgas D. Ace"],
      events: "Bon Clay cõng Luffy hấp hối vượt qua bão tuyết Tầng 5 đến đây; Ivankov cứu sống Luffy và lập nên Liên Minh Vượt Ngục Lịch Sử."
    },

    // --- MARINEFORD ---
    marine_hq_mf: {
      image: "assets/indoors/marineford_warroom.webp",
      indoorTitle: "Bên Trong Pháo Đài Tổng Bộ Hải Quân Marineford (Đại Sảnh Công Lý)",
      atmosphere: "Uy nghiêm tối thượng · Bức thư pháp 'CHÍNH NGHĨA' & bản đồ chiến lược",
      summary: "Trái tim quyền lực của Hải Quân trước Timeskip, thiết kế theo kiến trúc thành quách Nhật Bản hùng vĩ. Bên trong chứa phòng họp chiến lược của Thủy Sư Đô Đốc Sengoku, 3 Đô Đốc và nơi tập hợp Thất Vũ Hải trước trận Thượng Đỉnh.",
      rooms: [
        "Đại Sảnh Tác Chiến (Great War Room): Treo bức thư pháp khổng lồ '正義' (Chính Nghĩa), giữa phòng là bàn sa bàn bản đồ Vịnh Lưỡi Liềm Marineford dùng để dàn trận chống Râu Trắng.",
        "Phòng Làm Việc Thủy Sư Đô Đốc: Nơi Sengoku ra mệnh lệnh chiến dịch và trao đổi trực tiếp với Ngũ Lão Tinh qua Ốc Sên Truyền Tin.",
        "Hành Lang Thông Ra Đài Hành Quyết: Lối dẫn trực tiếp từ tháp chính ra bục gỗ cao nơi Portgas D. Ace bị giam giữ trước 100.000 tinh binh Hải Quân."
      ],
      artifacts: ["Sa bàn tác chiến Trận Chiến Thượng Đỉnh Marineford", "Lá cờ Hải Quân và bức đại tự Chính Nghĩa"],
      events: "Nơi vạch ra kế hoạch bao vây Băng Tứ Hoàng Râu Trắng; bị cú đấm Gura Gura no Mi của Râu Trắng đánh nứt đôi trong trận chiến thay đổi kỷ nguyên."
    },

    // --- FISH-MAN ISLAND ---
    ryugu_palace: {
      image: "assets/indoors/fishman_ryugu_hall_v2.webp",
      indoorTitle: "Bên Trong Long Cung Ryugu & Tháp Vỏ Cứng Công Chúa Shirahoshi",
      atmosphere: "Lung linh huyền ảo · Ánh sáng dưới đáy biển 10.000m & san hô phát sáng",
      summary: "Cung điện dưới đáy đại dương bọc trong bong bóng khí khổng lồ của Vua Neptune. Nội thất được xây hoàn toàn từ san hô hồng ngọc, ngọc trai khổng lồ và các dòng nước lưu thông nối liền từng căn phòng lộng lẫy.",
      rooms: [
        "Đại Sảnh Ngai Vàng San Hô: Mái vòm trong suốt nhìn thấy đàn cá voi và rạn san hô phát quang bên ngoài, chính giữa đặt chiếc ngai sò khổng lồ của Vua Neptune.",
        "Tháp Vỏ Cứng (Hard-Shell Tower): Căn phòng khổng lồ phủ vải lụa và cửa thép dày nơi Công chúa Nhân ngư Shirahoshi (Vũ Khí Cổ Đại Poseidon) ẩn náu suốt 10 năm tránh lời nguyền Vander Decken.",
        "Hầm Kho Báu Hoàng Gia & Rương Tamatebako: Nơi lưu giữ kho vàng khổng lồ cùng chiếc rương truyền thuyết chứa thuốc tăng lực Energy Steroid (và quả bom do Bộ trưởng gài)."
      ],
      artifacts: ["Chiếc rương báu Tamatebako", "Đinh ba hoàng gia Neptune & Lời thề hòa bình của Hoàng hậu Otohime"],
      events: "Luffy đánh thức lòng dũng cảm của Shirahoshi, ngăn chặn cuộc đảo chính của Hody Jones và tuyên bố biến Đảo Người Cá thành lãnh thổ dưới sự bảo hộ của mình."
    },

    // --- PUNK HAZARD ---
    caesar_lab: {
      image: "assets/indoors/punk_sad_lab.webp",
      indoorTitle: "Bên Trong Tổ Hợp Phòng Thí Nghiệm Caesar Clown (Nhà Máy SAD)",
      atmosphere: "Hóa học lạnh lẽo · Ánh đèn xanh lục neon, ống khí độc & bồn SAD",
      summary: "Khu phức hợp nghiên cứu khổng lồ từng thuộc về Tiến sĩ Vegapunk nay bị nhà khoa học điên Caesar Clown chiếm dụng để chế tạo khí độc Shinokuni và dung dịch SAD sản xuất Trái Ác Quỷ Nhân Tạo SMILE cho Doflamingo và Kaido.",
      rooms: [
        "Tòa Nhà R — Phòng Sản Xuất SAD: Căn phòng khổng lồ chứa bồn thủy tinh khổng lồ đầy dung dịch phát sáng màu lục-vàng và hàng trăm ống dẫn áp suất cao — nơi Trafalgar Law chém đứt đôi cả ngọn núi.",
        "Phòng Kẹo Trẻ Em (Biscuits Room): Căn phòng vẽ tranh cổ tích nhưng thực chất là nơi giam giữ những đứa trẻ bị ép ăn kẹo chứa chất gây nghiện NHC10 để thí nghiệm hóa khổng lồ.",
        "Phòng Điều Khiển Khí Độc & Màn Hình Phát Sóng Thế Giới Ngầm: Nơi Caesar trình diễn vũ khí hủy diệt trước các trùm Thế Giới Ngầm."
      ],
      artifacts: ["Bể chứa dung dịch SAD tối mật", "Trái Ác Quỷ Nhân Tạo đầu tiên của Vegapunk (trái Rồng Hồng mà Momonosuke ăn nhầm)"],
      events: "Liên minh Hải tặc Luffy – Law chính thức ra đời để hạ bệ Tứ Hoàng Kaido; Chopper và Nami giải cứu toàn bộ trẻ em khỏi thí nghiệm tàn độc."
    },

    // --- DRESSROSA ---
    corrida_colosseum: {
      image: "assets/indoors/corrida_colosseum.webp",
      indoorTitle: "Bên Trong Đấu Trường La Mã Corrida Colosseum (Hành Lang Võ Sĩ)",
      atmosphere: "Hừng hực khí thế · Tiếng hò reo 50.000 khán giả & mùi thép kiếm",
      summary: "Đấu trường cổ đại vĩ đại lấy cảm hứng từ Đấu trường La Mã — nơi Doflamingo tổ chức giải đấu sinh tử với phần thưởng gây chấn động thế giới: Trái Ác Quỷ Hệ Logia Mera Mera no Mi của Portgas D. Ace.",
      rooms: [
        "Sảnh Chờ & Phòng Trang Bị Võ Sĩ: Hàng chục giá vũ khí, giáp trụ La Mã, tường đá vòm mở thẳng ra sân đấu ngập nắng và hồ Cá Chọi hung dữ.",
        "Sảnh Tượng Đồng Đấu Sĩ Huyền Thoại Kyros: Hành lang trang trọng đặt bức tượng vị võ sĩ bất bại 3.000 trận — người cha bị biến thành Lính Chì Một Chân của Rebecca.",
        "Đường Hầm Bí Mật Dẫn Xuống Cảng Giao Dịch Ngầm: Cửa sập bên dưới sàn đấu nơi các võ sĩ bại trận bị biến thành đồ chơi lao động khổ sai."
      ],
      artifacts: ["Chiếc rương trưng bày Trái Mera Mera no Mi rực lửa", "Bức tượng đồng Kyros bất bại"],
      events: "Luffy giả danh 'Lucy' đại náo bảng C; Sabo bất ngờ xuất hiện trong nước mắt đoàn tụ, thay Luffy vào chung kết ăn Trái Mera Mera no Mi và tung Long Trảo Quyền đánh sập sàn đấu."
    },

    // --- WHOLE CAKE ISLAND ---
    whole_cake_chateau: {
      image: "assets/indoors/whole_cake_ballroom.webp",
      indoorTitle: "Bên Trong Lâu Đài Bánh Kem Whole Cake Chateau",
      atmosphere: "Ngọt ngào ma mị · Kem tươi khổng lồ, đèn pha lê & gương thần kỳ",
      summary: "Tòa lâu đài bánh gato cao ngất trời làm từ bánh ngọt, sô-cô-la và kẹo cứng của Tứ Hoàng Big Mom. Bên trong là mê cung của những căn phòng hoàng gia hoa lệ, thư viện sinh vật sống và kho báu cất giữ Road Poneglyph.",
      rooms: [
        "Đại Sảnh Tiệc Trà & Sân Thượng Đám Cưới: Bàn tiệc dài bất tận phủ bánh ngọt, trà quý và chiếc bánh cưới cao 10 tầng — nơi diễn ra âm mưu ám sát Big Mom của liên minh Luffy – Bege – Germa 66.",
        "Phòng Kho Báu Hoàng Gia (Treasure Room): Căn phòng bọc thép canh gác cực nghiêm chứa 3 phiến Poneglyph (gồm 1 Road Poneglyph Đỏ cực hiếm) mà Brook liều mạng chép bản in giấy giấu trong hộp sọ.",
        "Thư Viện Tù Nhân Sách (Prisoner Library): Căn phòng trưng bày các cuốn sách khổng lồ của Mont-d'Or nhốt sống sinh vật kỳ lạ khắp thế giới.",
        "Hành Lang Gương Kết Nối Thế Giới Gương (Mirro-World): Hàng trăm tấm gương lớn là cánh cửa dẫn vào lãnh địa của Brûlée và trận quyết đấu kinh điển Luffy vs Katakuri."
      ],
      artifacts: ["Phiến Road Poneglyph Đỏ (1 trong 4 tấm chỉ đường tới Laugh Tale)", "Bức ảnh Mẹ Carmel mà Big Mom nâng niu tuyệt đối"],
      events: "Brook một mình đối đầu Big Mom để cướp bản sao Road Poneglyph; Luffy đột phá Haki Quan Sát Nhìn Thấu Tương Lai trong cuộc chiến với Katakuri."
    },

    // --- MARY GEOISE (LEVELY) ---
    pangaea_castle: {
      image: "assets/indoors/mary_geoise_throne.webp",
      indoorTitle: "Bên Trong Lâu Đài Pangaea — Đại Sảnh Ngai Vàng Trống",
      atmosphere: "Thánh thiện rợn người · Cẩm thạch trắng tinh khiết & bí mật thống trị thế giới",
      summary: "Trái tim quyền lực tối cao của Chính Phủ Thế Giới trên đỉnh Red Line. Tại trung tâm lâu đài là Đại Sảnh Ngai Vàng Trống — biểu tượng giả tạo của sự bình đẳng giữa 20 vương quốc, nhưng thực tế lại có một vị vua bí ẩn ngự trị: Imu.",
      rooms: [
        "Đại Sảnh Ngai Vàng Trống (Empty Throne Hall): Cầu thang đá phủ thảm đỏ dẫn lên chiếc ngai vàng chạm trổ tinh xảo, bao quanh bởi 20 thanh kiếm cắm xuống bậc thềm tượng trưng lời thề 800 năm trước.",
        "Phòng Quyền Lực Ngũ Lão Tinh (Room of Authority): Căn phòng tiếp kiến sang trọng nơi 5 Trưởng Lão bàn mưu tính kế và biến hình thành yêu thú khổng lồ khi Sabo đột nhập.",
        "Hầm Băng Bí Mật Tầng Sâu: Căn phòng đông lạnh tối mật nơi Imu cất giữ một chiếc Mũ Rơm Khổng Lồ đầy bí ẩn."
      ],
      artifacts: ["Ngai Vàng Trống & 20 thanh kiếm sáng lập", "Chiếc Mũ Rơm Khổng Lồ trong hầm lạnh"],
      events: "Vua Cobra chất vấn về chữ D. và Nữ Hoàng Lili rồi hy sinh; Sabo chứng kiến sự tồn tại của Imu và thoát thân trong gang tấc."
    },
    room_of_flowers: {
      indoorTitle: "Bên Trong Vườn Hoa Cấm Của Imu (Room of Flowers)",
      atmosphere: "Tĩnh lặng siêu thực · Hoa bướm nở rộ trong tòa lâu đài kín bưng",
      summary: "Khu vườn trong nhà tuyệt mật ẩn sâu trong Lâu Đài Pangaea, nơi Imu bước đi giữa những khóm hoa rực rỡ và cánh bướm trong khi tay cầm ảnh truy nã bị cắt nát của Luffy, Râu Đen, Shirahoshi và Công chúa Vivi.",
      rooms: [
        "Sảnh Vườn Mái Vòm Ánh Sáng: Không gian đầy cây cỏ hiếm, dòng suối nhỏ và lối đi lát đá trắng tuyệt đối cấm mọi người kể cả Thiên Long Nhân bén mảng."
      ],
      artifacts: ["Các tấm áp phích truy nã Luffy & Râu Đen bị đâm kiếm", "Đoàn bướm quanh bóng dáng bí ẩn của Imu"],
      events: "Imu chọn mục tiêu thanh trừng tiếp theo của lịch sử và hạ lệnh sử dụng Mother Flame xóa sổ Vương quốc Lulusia."
    },

    // --- WANO COUNTRY & ONIGASHIMA ---
    flower_castle: {
      image: "assets/indoors/wano_flower_castle.webp",
      indoorTitle: "Bên Trong Lâu Đài Shogun Hoa Đô (Lâu Đài Kozuki / Hoa Đô)",
      atmosphere: "Cổ điển tráng lệ · Cửa trượt dát vàng, chiếu tatami & hương hoa anh đào",
      summary: "Biểu tượng quyền uy của Wano Quốc tọa lạc giữa Hoa Đô rực rỡ sắc anh đào. Bên trong là hệ thống đại sảnh phong cách Edo dát vàng lộng lẫy và đường hầm bí mật dẫn xuống đáy núi Phú Sĩ Wano cổ đại.",
      rooms: [
        "Đại Sảnh Tiếp Kiến Shogun: Sàn trải chiếu tatami mịn, cửa trượt fusuma vẽ hổ-rồng-anh đào bằng vàng lá và bệ ngồi chính của Tướng Quân Kozuki Momonosuke.",
        "Phòng Tiệc Geisha & Sân Khấu Shamisen: Nơi Hiyori (Komurasaki) từng gảy bản nhạc 'Ánh Trăng Công Chúa' che giấu thân phận suốt 20 năm.",
        "Hầm Bí Mật Dưới Đáy Lâu Đài (Wano Old Town): Đường hầm dẫn xuống thành phố Wano cổ bị nhấn chìm dưới nước mưa — nơi cất giấu Road Poneglyph Đỏ và Vũ Khí Cổ Đại Pluton đang ngủ yên."
      ],
      artifacts: ["Phiến Road Poneglyph Đỏ dưới lòng đất Wano", "Tượng búp bê Kokeshi & Lối phong ấn chiến hạm cổ Pluton"],
      events: "Sau 20 năm đen tối dưới ách Orochi & Kaido, Kozuki Momonosuke bước lên làm Tướng Quân vĩ đại nhất lịch sử Wano; Nico Robin và Kozuki Sukiyaki xuống đáy lâu đài khám phá sự thật về Pluton."
    },
    onigashima_skull: {
      image: "assets/indoors/onigashima_live_floor.webp",
      indoorTitle: "Bên Trong Vòm Đầu Lâu Onigashima — Sân Khấu Sống (Live Floor)",
      atmosphere: "Rực lửa chiến trận · Đèn lồng đỏ khổng lồ, trống trận & sấm sét Haki",
      summary: "Không gian bên trong hộp sọ đá khổng lồ của hòn đảo Onigashima — căn cứ địa của Băng Bách Thú Kaido với cấu trúc 5 tầng gỗ khổng lồ ôm quanh đại sảnh tiệc tùng khổng lồ mang tên Live Floor.",
      rooms: [
        "Sân Khấu Sống (Live Floor): Đại sảnh trung tâm cao hàng trăm mét với vô số thùng rượu sake khổng lồ, ban công gỗ nhiều tầng và sàn đấu nơi 5.400 Samurai đối đầu 30.000 quân Bách Thú.",
        "Kho Vũ Khí & Phòng Tầng 1–5 (Lộ trình lên Đỉnh Đầu Lâu): Chuỗi hành lang chiến đấu của Tobi Roppo, Black Maria, Who's-Who, Sasaki, Queen và King.",
        "Mái Vòm Đỉnh Đầu Lâu (Skull Dome Roof): Sân khấu mở dưới ánh trăng tròn Sulong — nơi 5 Siêu Tân Tinh quyết đấu 2 Tứ Hoàng và Luffy thức tỉnh GEAR 5 THẦN MẶT TRỜI NIKA!"
      ],
      artifacts: ["Tiếng trống giải phóng 'Doom Dut Da Da' vang dội xuyên mái vòm", "Thanh kiếm Enma của Zoro bộc phát Haki Bá Vương"],
      events: "Trận Tập Kích Đêm Lễ Hội Lửa lịch sử hạ bệ hai Tứ Hoàng Kaido và Big Mom, giải phóng Wano Quốc sau 20 năm."
    },

    // --- EGGHEAD ISLAND ---
    punk_records: {
      indoorTitle: "Bên Trong Punk Records & Phòng Thí Nghiệm Labophase (Egghead)",
      atmosphere: "Tương lai 500 năm · Ánh sáng hologram xanh lam & công nghệ cổ đại",
      summary: "Đỉnh quả trứng khổng lồ chứa bộ não vĩ đại nhất nhân loại của Tiến sĩ Vegapunk, kết nối trực tiếp với toàn bộ 6 phân thân Satellite và mạng lưới dữ liệu toàn cầu. Bên trong là phòng thí nghiệm tối tân đi trước thế giới 500 năm.",
      rooms: [
        "Khoang Trung Tâm Punk Records: Quả cầu dữ liệu khổng lồ chứa não bộ Vegapunk lưu trữ tri thức toàn bộ sách Ohara và bản ghi thông điệp phát sóng toàn thế giới.",
        "Phòng Nghiên Cứu Labophase & Lò Phản Ứng Mother Flame: Căn phòng kính trắng phát sáng chứa bể năng lượng Mother Flame và các buồng nuôi dưỡng Seraphim.",
        "Phòng Ký Ức Của Kuma (Paw Room): Căn phòng đặt quả cầu bong bóng khổng lồ chứa trọn ký ức đau thương cả cuộc đời Bartholomew Kuma mà Jewelry Bonney chạm vào."
      ],
      artifacts: ["Lò năng lượng Mother Flame", "Bản ghi phát sóng sự thật Thế Kỷ Trống & nước biển dâng 200m của Tiến sĩ Vegapunk"],
      events: "Vegapunk phát sóng sự thật chấn động toàn thế giới; 5 Ngũ Lão Tinh cùng giáng lâm Egghead; Người Máy Cổ Đại Emet giải phóng nút thắt Haki Bá Vương 800 năm của Joy Boy."
    },
    labophase_ring: {
      image: "assets/indoors/egghead_labophase.webp",
      indoorTitle: "Bên Trong Khu Nghiên Cứu Trên Mây Labophase & Frontier Dome",
      atmosphere: "Công nghệ tối tân · Màn chắn laser & hành lang kính trắng tinh",
      summary: "Tổ hợp phòng nghiên cứu bao quanh phần trên của đảo mây Egghead, được bảo vệ bởi khiên laser Frontier Dome 100% và nối liền các phòng chế tạo của 6 Vegapunk Satellite.",
      rooms: [
        "Trung Tâm Kiểm Soát Frontier Dome: Bảng điều khiển toàn cảnh đảo Egghead, màn hình radar theo dõi hạm đội Buster Call 100 chiến hạm.",
        "Xưởng Chế Tạo Vegaforce-01 & Máy Tạo Thức Ăn Tự Động: Nơi mọi món ăn xuất hiện chỉ trong 1 giây bằng ánh sáng tổng hợp.",
        "Phòng Điều Khiển Seraphim: Khu lưu trữ lệnh cấp quyền điều khiển S-Hawk, S-Snake, S-Bear và S-Shark."
      ],
      artifacts: ["Hệ thống khiên laser Frontier Dome", "Găng tay Ánh Sáng giúp chạm vào hologram"],
      events: "Cuộc rượt đuổi nghẹt thở tìm kẻ phản bội York, trận tái đấu Gear 5 Luffy vs Rob Lucci & Đô Đốc Kizaru."
    },

    // --- ELBAF (ELBAPH — WARLAND, CHAPTER HIỆN TẠI!) ---
    aurust_castle: {
      image: "assets/indoors/elbaf_aurust_hall.webp",
      indoorTitle: "Bên Trong Lâu Đài Hoàng Gia Aurust & Bức Bích Họa Cổ Harley (Elbaf)",
      atmosphere: "Hùng vĩ thần thoại · Gỗ cổ đại Viking, lửa đuốc & ánh sáng tiên tri 3 Thế Giới",
      summary: "Lâu đài hoàng gia khổng lồ của Vua Harald tọa lạc tại Tầng Mặt Trời (Sun World) trên thân Cây Thế Giới Yggdrasil. Nơi đây lưu giữ dấu tích bi kịch năm xưa của Vua Harald và những bí mật cổ xưa nhất về Ba Thế Giới trong văn bản thiêng Harley.",
      rooms: [
        "Đại Sảnh Ngai Vàng Viking Aurust: Cột gỗ Bảo Thụ Adam cao hàng chục mét chạm khắc hoa văn Bắc Âu, cờ chiến Elbaf, bàn đá khổng lồ và vết tích trận chiến định mệnh của Vua Harald.",
        "Phòng Triển Lãm Bức Bích Họa Cổ Harley: Bức tranh khắc đá khổng lồ vẽ từ Thế Kỷ Trống mô tả Thần Mặt Trời Nika cầm khiên-giáo dẫn đầu các chủng tộc (Người Khổng Lồ, Người Cá, Tộc Mink, Samurai, Emeth) đại chiến Hắc Ám.",
        "Sảnh Vòng Triệu Hồi Ma Pháp (Abyss Circle): Nơi các Kỵ Sĩ Thánh (Shamrock Figarland & Gunko) bất ngờ xuất hiện thông qua vòng tròn ma thuật."
      ],
      artifacts: ["Bức Bích Họa Cổ Đại Harley (3 Thế Giới)", "Thanh kiếm cổ & Ngai Vàng của Vua Harald"],
      events: "Vòng ma thuật Abyss kích hoạt ngay trong lâu đài; Kỵ Sĩ Thánh xâm nhập Elbaf nhằm thu phục Hoàng tử Loki và khuất phục Vương Quốc Người Khổng Lồ."
    },
    owl_library: {
      image: "assets/indoors/elbaf_owl_library.webp",
      indoorTitle: "Thư viện Cú",
      atmosphere: "Huyền diệu ấm áp · Mùi giấy cổ, đèn đồng vàng & phép thuật phóng đại sách",
      summary: "Thư viện kỳ diệu nằm ẩn trong nhánh cây khổng lồ của Yggdrasil tại Elbaf, do Chú Cú Khổng Lồ Biblo (ăn Trái Iku Iku no Mi giúp phóng to mọi vật vô tri) canh giữ. Đây là nơi lưu giữ toàn bộ kho tàng sách lịch sử Ohara mà Jaguar D. Saul và đội quân Elbaf đã trục vớt 22 năm trước!",
      rooms: ["Sảnh thư viện", "Xe chở sách", "Cầu đá"],
      zones: [[4.2,5.7],[3.8,8.4],[9.6,7.9]],
      artifacts: ["Kho tàng sách cứu từ hồ Ohara 22 năm trước", "Cuốn thánh thư cổ 'Harley' ghi chép về 3 Thế Giới"],
      events: "Cuộc hội ngộ đẫm nước mắt giữa Nico Robin và Jaguar D. Saul; Franky và Ripley cùng Băng Mũ Rơm khám phá di sản tri thức vĩ đại của Ohara."
    },
    loki_chains: {
      image: "assets/indoors/elbaf_underworld_cavern.webp",
      indoorTitle: "Bên Trong Hang Động Băng Minh Giới (Underworld) & Xiềng Xích Hoàng Tử Loki",
      atmosphere: "Lạnh thấu xương · Băng tuyết vĩnh cửu, ánh cực quang & xích Đá Biển khổng lồ",
      summary: "Tầng thấp nhất và nguy hiểm nhất của Elbaf — vùng đất băng giá tối tăm bao quanh bộ rễ khổng lồ của Cây Thế Giới Yggdrasil. Giữa lòng hang băng sương mù, 'Hoàng Tử Bị Nguyền Rủa' Loki bị trói chặt suốt 6 năm bằng xiềng xích Đá Biển khổng lồ sau khi bị Tứ Hoàng Shanks đánh bại.",
      rooms: [
        "Đấu Trường Rễ Cây Băng Giá: Không gian băng tuyết rộng mênh mông đầy sói khổng lồ và quái thú cổ đại làm bạn đồng hành cùng Loki.",
        "Cột Trói Đá Biển Cây Bảo Thụ Adam: Gốc rễ khổng lồ quấn hàng chục vòng xích Đá Biển đen tuyền khóa chặt sức mạnh Trái Ác Quỷ Huyền Thoại của Loki.",
        "Bệ Để Chiến Búa Thần Ragnir: Nơi đặt cây búa chiến khổng lồ mang sức mạnh sấm sét của Hoàng tử Loki."
      ],
      artifacts: ["Xiềng xích Đá Biển khổng lồ", "Chiến Búa Thần Ragnir gọi sét trời"],
      events: "Luffy tình cờ gặp gỡ Loki, nghe lời đề nghị trao đổi thông tin về Shanks; Scopper Gaban xuất hiện thử thách Luffy để trao chìa khóa mở xiềng xích Loki."
    },
    western_village_b: {
      image: "assets/indoors/elbaf_viking_hall.webp",
      indoorTitle: "Bên Trong Nhà Dài Viking & Quán Rượu Mật Ong Làng Phía Tây (Elbaf)",
      atmosphere: "Rộn rã hào sảng · Lửa trại rừng rực, rượu mật ong khổng lồ & tiệc thịt nướng",
      summary: "Ngôi làng ấm cúng và náo nhiệt nhất Tầng Mặt Trời Elbaf, nơi Dorry, Brogy, Hajrudin và các chiến binh Người Khổng Lồ mở đại tiệc đón chào 'Thần Mặt Trời' Luffy cùng Băng Mũ Rơm bằng những cốc rượu mật ong cao hơn cả người thường!",
      rooms: [
        "Đại Sảnh Tiệc Longhouse Viking: Mái vòm gỗ chạm hình đầu rồng Bắc Âu, lò sưởi trung tâm nướng nguyên con thú rừng khổng lồ và dãy bàn tiệc dài vô tận.",
        "Hầm Ủ Rượu Mật Ong Elbaf (Brewery): Chứa những thùng gỗ sồi cao như tòa nhà 3 tầng ủ thứ rượu ngon nhất Tân Thế Giới.",
        "Sảnh Treo Khiên & Rìu Chiến Huyền Thoại: Trưng bày khiên gỗ khổng lồ, mũ sừng Viking và câu chuyện 100 năm quyết đấu của hai thuyền trưởng Dorry & Brogy."
      ],
      artifacts: ["Những cốc rượu mật ong khổng lồ Elbaf", "Trang phục áo choàng & mũ giáp Viking mới của Băng Mũ Rơm"],
      events: "Băng Mũ Rơm tái ngộ trọn vẹn 10 thành viên trong trang phục Viking Elbaf, nâng ly ăn mừng cùng toàn thể Vương Quốc Người Khổng Lồ và gặp gỡ 'Cánh Tay Trái Vua Hải Tặc' Scopper Gaban!"
    },
    yggdrasil_tree: {
      indoorTitle: "Bên Trong Thân Cây Thế Giới Yggdrasil (Bảo Thụ Adam 3 Tầng)",
      atmosphere: "Thần bí vĩ đại · Rừng mây tầng trời & gỗ bất diệt nghìn năm",
      summary: "Cây Bảo Thụ Adam khổng lồ nhất thế giới chia vương quốc Elbaf thành 3 tầng không gian riêng biệt: Minh Giới (Underworld) dưới rễ băng, Dương Giới (Sun World) giữa thân cây có làng mạc – lâu đài – thư viện, và Thiên Giới (Heaven World) trên đỉnh mây.",
      rooms: [
        "Tầng 1 — Minh Giới (Underworld): Hang động băng giá của các quái thú cổ đại và nơi giam giữ Hoàng tử Loki.",
        "Tầng 2 — Dương Giới (Sun World): Nơi tọa lạc Làng Phía Tây, Thư Viện Cú, Trường Học Hải Mã và Lâu Đài Aurust.",
        "Tầng 3 — Thiên Giới (Heaven World): Vùng mây thánh nơi lưu giữ những truyền thuyết cổ xưa nhất về Thần Mặt Trời Nika."
      ],
      artifacts: ["Gỗ Bảo Thụ Adam bất hoại (loại gỗ đóng tàu Oro Jackson & Thousand Sunny)", "Cầu vồng ánh sáng nối các tầng cây"],
      events: "Băng Mũ Rơm chính thức đặt chân đến hòn đảo ước mơ suốt 25 năm của Usopp và khám phá mắt xích cuối cùng của lịch sử Thế Kỷ Trống."
    },
    walrus_school: {
      indoorTitle: "Trường Hải Mã",
      atmosphere: "Tươi sáng trong trẻo · Bàn ghế gỗ khổng lồ & bảng viết lịch sử",
      summary: "Ngôi trường tiên tiến do Vua Harald sáng lập nhằm giáo dục thế hệ trẻ Người Khổng Lồ sống hòa bình thay vì chỉ biết chiến tranh. Cô giáo sinh học Ripley và Thầy Hiệu trưởng Kiba giảng dạy tại đây.",
      rooms: ["Nhà học", "Sân chơi", "Cổng Hải Mã"],
      zones: [[1.9,3.8],[3.2,7],[8,5.3]],
      artifacts: ["Tập sách giáo khoa hòa bình do Vua Harald biên soạn", "Bản vẽ bản đồ 3 tầng Yggdrasil"],
      events: "Kỵ Sĩ Thánh gây hỗn loạn và bắt cóc học sinh Trường Hải Mã nhằm ép các chiến binh Elbaf đầu hàng, mở màn đại chiến Elbaf."
    },

    // --- ARC #33 (GIẢ TƯỞNG SAU ELBAF): LODESTAR ISLAND ---
    lodestar_magnet_temple: {
      image: "assets/indoors/lodestar_magnet_temple.webp",
      indoorTitle: "Bên Trong Đền Từ Trường & Tháp Thiên Văn Cổ Lodestar",
      atmosphere: "Huyền bí điện từ · Vòng thiên cầu đồng bay lơ lửng & tia cực quang",
      summary: "Tòa tháp thiên văn vĩ đại xây từ thời Vương Quốc Cổ Đại tại trung tâm Đảo Từ Trường Lodestar. Bên trong chứa hệ thống vòng đồng thiên cầu tự xoay nhờ cực từ mạnh nhất hành tinh — nơi 39 năm trước Vua Hải Tặc Gol D. Roger nhận ra kim Log Pose dừng hẳn để chỉ dẫn đi tìm 4 Phiến Road Poneglyph!",
      rooms: [
        "Đại Sảnh Thiên Cầu Từ Trường: Các vòng đồng khổng lồ lơ lửng giữa không trung tóe tia sét cực quang vàng-xanh chỉ ra 4 phương hướng của Tân Thế Giới.",
        "Bản Đồ Sàn Khảm Sao Cổ Đại: Nền đá khảm bản đồ 4 đại dương trước khi Red Line bị dựng lên.",
        "Đài Quan Sát Đỉnh Tháp: Nơi Monkey D. Dragon và Shanks dõi theo chuyển động của toàn bộ 4 hạm đội Tứ Hoàng tiến vào vịnh."
      ],
      artifacts: ["Lời khắc cổ của Vương Quốc Cổ Đại giải thích cơ chế 4 Road Poneglyph", "Mảnh nhật ký còn sót lại của Gol D. Roger"],
      events: "Băng Mũ Rơm hội ngộ Băng Tóc Đỏ của Shanks và đối đầu tổng lực với Tổng Tư Lệnh Kỵ Sĩ Thánh Figarland Shamrock cùng Băng Râu Đen!"
    },
    lodestar_blackship: {
      image: "assets/indoors/lodestar_blackship.webp",
      indoorTitle: "Bên Trong Khoang Thuyền Trưởng Con Tàu Đen Của Hinokizu",
      atmosphere: "Tăm tối huyền bí · Gỗ cháy xém, ánh đèn cam-xanh & tiếng xoáy nước gầm",
      summary: "Khoang bí mật bên trong chiến hạm đen tuyền huyền thoại của 'Người Đàn Ông Có Vết Bỏng Lửa' (Hinokizu) — con tàu chưa từng để bất kỳ kẻ thù nào tiếp cận nhờ vòng xoáy biển khổng lồ bao quanh.",
      rooms: [
        "Khoang Bàn Hải Đồ Cháy Xém: Bàn gỗ đen đặt trang trọng Phiến Road Poneglyph Đỏ Thứ 4 (phiến từng biến mất khỏi Rừng Biển Đảo Người Cá hàng chục năm trước!).",
        "Hầm Đá Biển & Hệ Thống Tạo Xoáy Nước: Cơ chế cổ đại kết hợp năng lực bí ẩn tạo nên vực xoáy đại dương nhấn chìm mọi chiến hạm Chính Phủ Thế Giới.",
        "Cửa Sổ Đuôi Tàu Nhìn Ra Vực Xoáy: Chứng kiến ngọn lửa và cột nước đen xoay cuồng bảo vệ bí mật cuối cùng dẫn đến Laugh Tale."
      ],
      artifacts: ["Phiến Road Poneglyph Đỏ Thứ 4 (mảnh ghép cuối cùng mở đường tới Laugh Tale)", "Chiếc la bàn cổ Eternal Pose bị vỡ của 800 năm trước"],
      events: "Hinokizu thử thách ý chí của Luffy, xác nhận tiếng trống giải phóng Nika và trao bản sao Road Poneglyph cuối cùng cho Nico Robin!"
    },

    // --- ARC #34 (ĐẠI KẾT CỤC GIẢ TƯỞNG): LAUGH TALE ---
    laughtale_onepiece_hall: {
      image: "assets/indoors/laughtale_onepiece_hall.webp",
      indoorTitle: "Bên Trong Sảnh Kho Báu ONE PIECE & Quảng Trường Tiếng Cười",
      atmosphere: "Rực rỡ bình minh · Cẩm thạch trắng vàng, cánh hoa anh đào & ánh sáng tự do",
      summary: "Thánh đường tráng lệ nhất thế giới ẩn giấu suốt 800 năm tại trung tâm Laugh Tale — nơi cất giữ kho báu vĩ đại nhất lịch sử ONE PIECE do Joy Boy để lại và khiến cả Băng Vua Hải Tặc Gol D. Roger phải bật cười nghiêng ngả!",
      rooms: [
        "Sảnh Vòm Ánh Sáng Bình Minh: Hàng cột cẩm thạch trắng-vàng mở ra bầu trời rạng đông bất tận với những bức phù điêu Thần Mặt Trời Nika nhảy múa cùng mọi chủng tộc.",
        "Bệ Đá Kho Báu ONE PIECE & Bức Thư Joy Boy: Đặt câu chuyện hài hước, nhân văn và vĩ đại nhất 800 năm lịch sử — kết nối giấc mơ tự do của Luffy và cả thế giới.",
        "Ban Công Toàn Cảnh All Blue: Nhìn xuống dòng hải lưu cầu vồng nơi cá từ cả 4 đại dương cùng bơi lội hòa làm một!"
      ],
      artifacts: ["Kho Báu Huyền Thoại ONE PIECE của Joy Boy", "Lời nhắn của Gol D. Roger dành cho thế hệ tiếp theo: 'Ta ước mình được sinh cùng thời với ngươi, Joy Boy!'"],
      events: "Luffy và 9 đồng đội Băng Mũ Rơm đứng trước kho báu One Piece cùng bật cười vang trời trong nước mắt hạnh phúc — chính thức mở ra Bữa Tiệc Lớn Nhất Lịch Sử Thế Giới!"
    },
    laughtale_rio_poneglyph: {
      image: "assets/indoors/laughtale_rio_poneglyph.webp",
      indoorTitle: "Bên Trong Thánh Đường Tháp Đá Rio Poneglyph (Sự Thật Thế Kỷ Trống)",
      atmosphere: "Linh thiêng hùng vĩ · 9 phiến đá cổ đại xếp vòng tròn quanh cột nắng bình minh",
      summary: "Thánh đường hình tròn cao vút nơi 9 phiến đá lịch sử hợp nhất tạo thành văn bản hoàn chỉnh mang tên RIO PONEGLYPH — ghi lại từng trang lịch sử thật sự của 100 năm Thế Kỷ Trống, tên thật của Vương Quốc Cổ Đại, nguồn gốc chữ D. và lý do Chính Phủ Thế Giới sợ hãi ánh sáng bình minh.",
      rooms: [
        "Vòng Tròn 9 Phiến Đá Cổ Ngữ: Cả 9 khối Poneglyph xanh-đen vây quanh cột ánh sáng mặt trời chiếu thẳng từ đỉnh tháp xuống trung tâm sàn đá.",
        "Đài Giải Mã Của Nico Robin: Nơi nhà khảo cổ cuối cùng của Ohara ghép nối toàn bộ mảnh ghép từ Alabasta, Skypiea, Đảo Người Cá, Zou, Whole Cake, Wano và Elbaf thành sự thật trọn vẹn!"
      ],
      artifacts: ["Văn bản hoàn chỉnh Rio Poneglyph (100 năm Thế Kỷ Trống)", "Bí mật cuối cùng về tên thật Vương Quốc Cổ Đại & Ý Chí Của D."],
      events: "Nico Robin hoàn thành trọn vẹn ước mơ của cả hòn đảo Ohara và công bố sự thật Thế Kỷ Trống tới toàn thế giới!"
    }
  };

  // Landmark coordinates in percent of the local map width and height.
  const LANDMARK_ZONES = {
    sword_ship: [[24,72,"Mũi tàu"],[46,48,"Pháo hạm"],[70,25,"Đài chỉ huy"]],
    mayor_house: [[32,42,"Phòng làm việc"],[68,51,"Phòng họp"],[46,77,"Cửa chính"]],
    foosha_dock: [[34,36,"Kho hàng"],[59,53,"Cầu tàu"],[75,72,"Thuyền buồm"]],
    rika_house: [[28,55,"Gian trước"],[62,44,"Bếp"],[73,73,"Cửa sau"]],
    buggy_tent: [[48,57,"Sân diễn"],[24,33,"Khán đài"],[73,36,"Hậu trường"]],
    pet_shop: [[30,58,"Quầy hàng"],[66,41,"Kệ thức ăn"],[59,80,"Lối vào"]],
    boodle_house: [[27,48,"Phòng khách"],[66,43,"Bàn tròn"],[51,75,"Sảnh"]],
    orange_houses: [[22,55,"Cửa hàng"],[56,69,"Phố lát đá"],[75,38,"Nhà mái ngói"]],
    big_top_ship: [[24,51,"Mũi tàu"],[50,55,"Sân xiếc"],[76,52,"Khoang sau"]],
    kaya_mansion: [[62,26,"Biệt thự Kaya"],[54,40,"Vườn và đài phun nước"],[45,56,"Cổng biệt thự"]],
    usopp_house: [[58,49,"Nhà Usopp"],[80,55,"Vườn rau"],[44,67,"Đường làng"]],
    syrup_houses: [[22,59,"Nhà ven đường"],[53,68,"Đường làng"],[74,40,"Đồi cỏ"]],
    going_merry_dock: [[29,49,"Mũi cừu"],[65,46,"Khoang lái"],[51,80,"Cầu tàu"]],
    bezan_black: [[70,62,"Mũi mèo đen"],[81,57,"Boong tàu Bezan Black"],[55,49,"Bãi biển và lều trại"]],
    dreadnaught: [[23,51,"Pháo mũi"],[56,62,"Boong vỡ"],[77,39,"Phòng chỉ huy"]],
    mihawk_coffin: [[22,62,"Mũi thuyền"],[53,51,"Ghế Mihawk"],[77,42,"Đuôi thuyền"]],
    merry_baratie: [[16,57,"Going Merry"],[58,48,"Nhà hàng"],[43,82,"Sàn nổi"]],
    bellmere_house: [[28,44,"Bếp"],[65,45,"Phòng ngủ"],[48,75,"Vườn quýt"]],
    cocoyasi_houses: [[17,62,"Phòng khám"],[52,56,"Quảng trường"],[71,29,"Vườn quýt"]],
    gosa_ruins: [[26,47,"Nhà đổ"],[51,68,"Lối qua làng"],[78,49,"Đống đổ nát"]],
    execution_platform: [[27,51,"Hàng rào"],[54,41,"Đài xử tử"],[68,74,"Quảng trường"]],
    sword_shop: [[29,49,"Giá kiếm"],[64,44,"Quầy hàng"],[53,77,"Cửa tiệm"]],
    marine_hq_logue: [[22,49,"Phòng trực"],[55,59,"Sân tập"],[77,39,"Trụ sở"]],
    gold_roger_bar: [[25,60,"Bàn khách"],[53,37,"Quầy rượu"],[79,40,"Kho thùng"]],
    red_line_peak: [[23,39,"Dòng hải lưu"],[50,51,"Điểm giao"],[73,63,"Lối xuống"]],
    twin_lighthouse: [[26,47,"Hải đăng"],[61,45,"Nhà Crocus"],[73,71,"Bến nhỏ"]],
    laboon_bay: [[26,55,"Vách đá"],[53,66,"Vịnh"],[77,42,"Bờ biển"]],
    cactus_rock: [[25,57,"Đường hẻm núi"],[51,37,"Đỉnh Xương Rồng"],[78,66,"Khu dân cư"]],
    banquet_hall: [[28,51,"Sảnh tiệc"],[66,37,"Phòng trong"],[63,76,"Sân"]],
    whisky_houses: [[27,50,"Dãy nhà"],[52,69,"Phố chính"],[78,43,"Quán rượu"]],
    volcano_lg: [[29,61,"Trại Dorry"],[50,25,"Núi lửa"],[74,36,"Trại Brogy"]],
    wax_house: [[26,54,"Bệ sáp"],[52,38,"Tháp nến"],[73,70,"Lối thoát"]],
    mr3_hideout: [[24,55,"Cửa sáp"],[52,53,"Phòng liên lạc"],[75,39,"Góc ẩn náu"]],
    bighorn_village: [[22,59,"Bến tàu"],[66,37,"Nhà lớn"],[58,55,"Quảng trường"]],
    tropical_hotel: [[25,52,"Sảnh ăn"],[52,50,"Sân trong"],[76,51,"Phòng trọ"]],
    cricket_house: [[22,57,"Bãi biển"],[57,42,"Nhà Cricket"],[74,70,"Bến thuyền"]],
    mock_village: [[23,54,"Quán ven phố"],[53,66,"Phố chính"],[76,38,"Nhà trọ"]],
    knock_up: [[23,47,"Bờ đá"],[51,38,"Cột nước"],[65,73,"Vòng xoáy"]],
    ark_maxim: [[46,62,"Boong trước"],[54,42,"Điện vàng"],[79,36,"Khoang máy"]],
    angel_village: [[26,33,"Nhà mây"],[67,36,"Kênh mây"],[50,70,"Bờ biển"]],
    shandia_huts: [[26,37,"Lối vào rừng"],[55,42,"Bếp lửa"],[78,66,"Cầu gỗ"]],
    tonjit_tent: [[28,56,"Đồng cỏ"],[54,48,"Lều Tonjit"],[77,66,"Bãi chăn"]],
    sexy_foxy: [[24,50,"Khán đài"],[52,47,"Võ đài"],[79,43,"Khoang lái"]],
    ice_road: [[21,55,"Bờ băng"],[53,51,"Đường băng"],[77,38,"Vách băng"]],
    water7_fountain: [[19,42,"Cầu phía tây"],[51,54,"Đài phun nước"],[78,65,"Kênh đào"]],
    franky_house: [[27,43,"Xưởng tháo tàu"],[51,51,"Sân ngôi sao"],[74,61,"Kho phụ tùng"]],
    canal_houses: [[23,37,"Nhà ven kênh"],[52,62,"Cầu đá"],[76,49,"Bến thuyền"]],
    blue_station_b: [[24,57,"Đường ray"],[49,40,"Nhà ga"],[74,64,"Sân ga"]],
    gates_of_justice: [[21,55,"Cầu dẫn"],[52,43,"Cổng chính"],[77,65,"Hải lưu"]],
    bridge_hesitation: [[19,60,"Đầu cầu"],[49,46,"Nhịp cầu"],[75,36,"Tháp canh"]],
    perona_garden: [[27,60,"Vườn hồng"],[52,46,"Đài phun"],[75,36,"Tháp"]],
    ryuma_tower: [[24,45,"Lối lên"],[51,60,"Sàn đấu"],[78,46,"Hành lang"]],
    graveyard_huts: [[26,51,"Mộ cổ"],[51,71,"Đường mòn"],[73,38,"Hầm mộ"]],
    yarukiman_1: [[23,44,"Hàng ghế"],[52,51,"Sân khấu"],[76,67,"Hậu trường"]],
    sabaody_park: [[24,47,"Vòng quay"],[52,56,"Sân chơi"],[76,39,"Đường tàu"]],
    grove_12: [[24,51,"Rễ cây"],[49,68,"Khoảng trống"],[75,42,"Nhà gỗ"]],
    kuja_palace: [[27,52,"Đại điện"],[62,42,"Phòng riêng"],[74,71,"Hồ tắm"]],
    kuja_arena: [[22,48,"Khán đài"],[51,55,"Sàn đấu"],[78,61,"Cổng vào"]],
    kuja_houses: [[23,53,"Nhà dân"],[54,66,"Phố chính"],[75,44,"Cổng làng"]],
    impel_tower: [[23,51,"Buồng giam"],[52,53,"Cầu thang"],[78,59,"Lối tuần tra"]],
    impel_gate: [[22,53,"Phòng điều khiển"],[56,44,"Cổng thép"],[79,64,"Hành lang"]],
    ace_scaffold: [[28,58,"Sân hành quyết"],[51,39,"Đài xử tử"],[75,49,"Tháp phòng thủ"]],
    moby_dick: [[26,45,"Mũi tàu"],[49,59,"Boong chính"],[73,46,"Khoang sau"]],
    ox_bell: [[23,57,"Hành lang"],[52,41,"Chuông Ox"],[72,69,"Sân đá"]],
    grove_46: [[27,58,"Đường mòn"],[50,48,"Bãi tập hợp"],[75,35,"Rễ cây"]],
    sunny_coated: [[23,67,"Bến cảng"],[47,79,"Cầu tàu"],[76,56,"Sunny bọc bong bóng"]],
    sabaody_concert: [[23,60,"Khán đài"],[53,39,"Sân khấu"],[75,62,"Lối ra"]],
    noah_ark: [[20,53,"Mũi tàu"],[53,38,"Boong trên"],[72,69,"Neo xích"]],
    coral_village: [[28,49,"Nhà san hô"],[52,69,"Quảng trường"],[75,38,"Cổng vòm"]],
    sea_forest: [[16,68,"Poneglyph"],[49,53,"Mộ Otohime"],[78,66,"Xác tàu"]],
    fire_volcano: [[24,50,"Sườn núi"],[55,58,"Đường dung nham"],[73,38,"Vách đá"]],
    biscuits_room: [[24,51,"Khu vui chơi"],[53,47,"Sảnh bánh"],[74,64,"Phòng nghỉ"]],
    royal_palace_dr: [[23,57,"Vườn cung điện"],[53,37,"Tháp chính"],[69,70,"Cổng ngoài"]],
    smile_factory: [[25,53,"Bồn nguyên liệu"],[54,43,"Dây chuyền"],[76,70,"Kho hàng"]],
    tontatta_village: [[23,49,"Hốc cây"],[50,65,"Lối mòn"],[77,44,"Nhà nấm"]],
    acacia_houses: [[26,53,"Cửa tiệm"],[53,60,"Quảng trường"],[78,42,"Dãy nhà"]],
    whale_tree: [[27,47,"Rễ cây"],[52,64,"Lối vào"],[70,46,"Poneglyph"]],
    kurau_city: [[22,49,"Nhà trên cây"],[54,63,"Cầu gỗ"],[76,40,"Tháp"]],
    rightbelly_fort: [[29,50,"Tường đá"],[52,42,"Pháo đài"],[77,71,"Thác nước"]],
    sweet_houses: [[22,53,"Phố bánh"],[52,37,"Nhà kem"],[75,67,"Bến kẹo"]],
    mirror_world: [[23,49,"Gương bên trái"],[54,59,"Lối đi"],[76,37,"Cổng gương"]],
    cacao_town: [[25,48,"Phố sô-cô-la"],[52,34,"Cửa hàng"],[73,70,"Bến tàu"]],
    social_plaza: [[25,48,"Vườn thượng uyển"],[51,63,"Đài phun nước"],[73,43,"Hành lang"]],
    okobore_village: [[25,44,"Nhà gỗ"],[51,64,"Đường làng"],[77,52,"Giếng"]],
    udon_mine: [[24,45,"Buồng giam"],[52,56,"Sân đấu"],[77,38,"Tháp canh"]],
    mt_fuji_wano: [[37,67,"Cổng torii"],[50,29,"Núi Phú Sĩ"],[69,73,"Bến cảng"]],
    fabirio_city: [[24,57,"Phố tương lai"],[53,32,"Mái vòm"],[76,61,"Đường trên cao"]],
    emet_giant: [[26,48,"Rừng cây"],[52,58,"Robot cổ đại"],[75,68,"Bãi phế liệu"]],
    hachinosu_skull: [[24,56,"Phố hải tặc"],[52,39,"Núi đầu lâu"],[71,76,"Bến tàu"]],
    pirate_slums: [[26,65,"Bến thuyền"],[49,51,"Phố hẹp"],[74,39,"Sườn núi"]],
    land_of_gods: [[25,55,"Nhà xếp hình"],[57,38,"Lâu đài"],[73,69,"Cầu"]],
    lodestar_fortress: [[23,59,"Pháo đài ngoài"],[53,40,"Thành chính"],[73,68,"Cổng"]],
    lodestar_north_port: [[23,46,"Hải đăng"],[52,61,"Bến tàu"],[71,40,"Khu cảng"]],
    lodestar_crystal_ruins: [[26,45,"Tháp pha lê"],[52,55,"Tàn tích"],[78,63,"Hồ nước"]],
    laughtale_dawn_arena: [[23,46,"Khán đài"],[51,56,"Biểu tượng mặt trời"],[76,45,"Cổng đấu trường"]],
    laughtale_all_blue: [[26,49,"Hồ nước"],[52,65,"Kênh"],[74,39,"Sảnh"]],
    laughtale_sanctuary_east: [[26,53,"Đường hành hương"],[52,35,"Thánh điện"],[75,64,"Thác nước"]],
  };

  // Landmarks on redrawn exterior maps that also have a separate interior.
  const ATLAS_OUTDOOR_ZONES = {
    windmill_foosha: [[32,38,"Cửa tháp cối xay gió"],[55,69,"Quảng trường làng"],[80,79,"Bến thuyền"]],
    syrup_houses: [[43,47,"Khu nhà làng"],[53,64,"Đường làng"],[27,34,"Cối xay gió"]],
    going_merry_dock: [[32,68,"Going Merry"],[56,66,"Cầu tàu"],[68,46,"Nhà ven cảng"]],
    partys_bar: [[51,60,"Quán rượu Makino"],[19,44,"Quảng trường"],[69,73,"Bến thuyền"],[64,28,"Đường lên đồi"]],
    dadan_hut: [[50,47,"Nhà Dadan"],[60,57,"Sân trại"],[63,79,"Cầu gỗ"]],
    marine_base_153: [[71,38,"Căn cứ 153"],[59,55,"Sân hành quyết"],[48,82,"Bến cảng"]],
    rika_house: [[47,57,"Nhà hàng Ririka"],[60,71,"Sân phố"],[25,55,"Cầu đá"]],
    buggy_tent: [[55,70,"Rạp xiếc Buggy"],[24,69,"Khẩu đại bác"],[79,42,"Khán đài"]],
    pet_shop: [[47,59,"Cửa hàng thú cưng"],[27,39,"Cầu đá"],[72,71,"Phố ven biển"]],
    mayor_house: [[54,68,"Nhà trưởng làng"],[15,47,"Quảng trường"],[76,34,"Vườn và đồng ruộng"]],
    boodle_house: [[57,57,"Tòa thị chính"],[72,70,"Quảng trường bến cảng"],[26,75,"Phố mái cam"]],
    orange_houses: [[27,52,"Dãy nhà bị phá hủy"],[53,60,"Cầu đá"],[80,35,"Khu rạp xiếc"]],
    foosha_dock: [[72,62,"Tàu Red Force"],[46,64,"Bến gỗ"],[43,38,"Kho hàng"]],
    baratie_ship: [[49,66,"Nhà hàng Baratie"],[16,57,"Sàn chiến đấu"],[48,85,"Sàn nổi"],[74,75,"Bến thuyền"]],
    dreadnaught: [[31,34,"Mũi tàu"],[49,56,"Vết chém giữa tàu"],[79,48,"Boong sau"]],
    arlong_tower: [[63,46,"Tháp Arlong Park"],[53,64,"Sân hồ nước"],[29,70,"Cổng biển"]],
    big_top_ship: [[15,65,"Mũi tàu Big Top"],[52,56,"Boong sân xiếc"],[80,43,"Khu boong sau"]],
    mihawk_coffin: [[25,73,"Mũi thuyền quan tài"],[44,67,"Ghế Mihawk"],[58,63,"Đuôi thuyền"]],
    merry_baratie: [[65,73,"Going Merry"],[44,53,"Baratie"],[43,83,"Sàn nổi"]],
    bellmere_house: [[38,42,"Nhà Bell-mère"],[26,56,"Vườn quýt"],[62,75,"Lối xuống làng"]],
    cocoyasi_houses: [[46,48,"Khu dân cư Cocoyasi"],[40,68,"Quảng trường"],[46,21,"Vườn quýt"]],
    gosa_ruins: [[33,72,"Nhà đổ"],[55,51,"Cầu đá"],[80,46,"Tàn tích ven cảng"]],
    execution_platform: [[52,64,"Đài hành quyết"],[32,72,"Quảng trường"],[72,70,"Hàng rào"]],
    sword_shop: [[46,61,"Tiệm Ipponmatsu"],[26,62,"Cầu đá"],[75,76,"Phố vũ khí"]],
    marine_hq_logue: [[57,46,"Trụ sở Marine"],[70,63,"Sân tập"],[47,81,"Cổng doanh trại"]],
    gold_roger_bar: [[51,59,"Quán rượu Gold Roger"],[30,67,"Đường phố"],[79,77,"Bến cảng"]],
    red_line_peak: [[48,26,"Đỉnh Reverse Mountain"],[24,59,"Dòng hải lưu đi lên"],[52,84,"Cửa xuống Grand Line"]],
    twin_lighthouse: [[29,68,"Hải đăng Crocus"],[60,42,"Nhà Crocus"],[71,61,"Bến thuyền"]],
    laboon_bay: [[62,80,"Cá voi Laboon"],[14,70,"Hải đăng"],[44,50,"Bến nhỏ"]],
    cactus_rock: [[35,51,"Đỉnh đá xương rồng"],[58,47,"Bia mộ trên mesa"],[69,75,"Khu dân cư"]],
    banquet_hall: [[52,63,"Hội trường tiệc"],[77,46,"Phố thợ săn"],[72,76,"Bến cảng"]],
    whisky_houses: [[53,50,"Dãy nhà thợ săn"],[59,72,"Phố chính"],[25,74,"Cầu đá"]],
    volcano_lg: [[21,74,"Trại Dorry"],[49,27,"Núi lửa"],[82,46,"Trại Brogy"]],
    wax_house: [[58,72,"Tượng sáp khổng lồ"],[83,74,"Nhà sáp"],[42,79,"Lối mòn"]],
    mr3_hideout: [[52,67,"Nhà sáp Mr. 3"],[26,49,"Khu trại"],[76,77,"Lối mòn trong rừng"]],
    drum_castle: [[56,43,"Lâu đài Drum"],[50,60,"Sân trong"],[45,78,"Cổng thành"]],
    bighorn_village: [[60,43,"Nhà lớn Dalton"],[37,40,"Dãy nhà mái vòm"],[49,65,"Bến tàu"]],
    cocoa_weed: [[68,29,"Quán Stool"],[44,64,"Cầu đá"],[72,52,"Gyasta"]],
    alubarna_palace: [[66,39,"Hoàng cung Alubarna"],[48,64,"Cổng thành"],[80,47,"Vườn và đài phun nước"]],
    clock_tower: [[63,43,"Tháp đồng hồ"],[48,46,"Sảnh cung điện"],[34,76,"Cổng vào"]],
    yuba_oasis: [[62,30,"Quán trọ Yuba"],[81,55,"Giếng nước của Toto"],[56,78,"Khu chợ"]],
    nanohana_port: [[25,55,"Quán ăn Spice Bean"],[53,50,"Chợ nước hoa và gia vị"],[50,72,"Bến cảng Nanohana"]],
    rain_dinners: [[58,44,"Kim tự tháp Rain Dinners"],[48,70,"Cổng chính"],[17,46,"Hồ Bananawani"],[78,60,"Đài phun nước"]],
    cricket_house: [[62,69,"Nhà Mont Blanc Cricket"],[36,76,"Bãi biển"],[85,79,"Cầu tàu"]],
    mock_village: [[66,44,"Quán rượu Mock Town"],[55,76,"Phố cảng"],[27,40,"Bến thuyền"]],
    knock_up: [[63,72,"Bờ đá Jaya"],[79,28,"Cột nước Knock Up Stream"],[77,54,"Vòng xoáy nước"]],
    tropical_hotel: [[58,51,"Khách sạn và quán rượu"],[41,51,"Phố Mock Town"],[28,67,"Bến cảng"]],
    sexy_foxy: [[50,51,"Võ đài Sexy Foxy"],[36,62,"Mũi tàu và boong"],[76,71,"Khu trại Davy Back Fight"]],
    ice_road: [[49,49,"Đường băng Ice Age"],[20,31,"Bờ đảo phía bắc"],[70,65,"Bờ đảo phía nam"]],
    tonjit_tent: [[37,45,"Lều Tonjit"],[63,55,"Bãi chăn"],[49,72,"Đường đồng cỏ"]],
    water7_fountain: [[59,31,"Dinh thị trưởng Iceburg"],[52,65,"Đài phun nước"],[20,52,"Cầu đá phía tây"]],
    dock_one: [[64,48,"Ụ đóng tàu Dock 1"],[60,75,"Xưởng Galley-La"],[19,42,"Khu quản trị"]],
    canal_houses: [[30,67,"Nhà ven kênh"],[62,66,"Cầu đá"],[83,77,"Bến thuyền"]],
    franky_house: [[50,68,"Căn cứ Franky Family"],[52,28,"Xưởng tháo tàu"],[74,57,"Bến thuyền"]],
    blue_station_b: [[53,53,"Nhà ga Blue Station"],[28,55,"Đường ray"],[66,72,"Bến ga"]],
    courthouse: [[37,43,"Tòa án Enies Lobby"],[43,57,"Quảng trường tòa án"],[60,61,"Cầu nối"]],
    mast_castle: [[57,56,"Lâu đài Mast"],[81,34,"Hầm băng Oars"],[34,76,"Khu nhà ma ám"]],
    ryuma_tower: [[59,56,"Tháp Ryuma"],[33,44,"Sàn đấu"],[77,64,"Hành lang"]],
    tower_justice: [[61,49,"Tháp Công Lý"],[44,58,"Cầu nối trụ sở"],[70,70,"Cổng dưới tháp"]],
    perona_garden: [[78,49,"Tháp Perona"],[62,58,"Vườn và đài phun"],[52,77,"Cổng vườn"]],
    graveyard_huts: [[23,36,"Nghĩa địa cổ"],[44,50,"Khu nhà ma ám"],[81,66,"Cổng thành"]],
    yarukiman_1: [[57,50,"Sân khấu nhà đấu giá"],[54,66,"Khán đài"],[74,65,"Cầu gỗ"]],
    shakkys_bar: [[42,46,"Quán bar Shakky"],[20,60,"Sân trước quán"],[70,73,"Cầu gỗ"]],
    sabaody_park: [[66,40,"Vòng quay lớn"],[44,68,"Khu trò chơi"],[72,72,"Phố giải trí"]],
    grove_12: [[33,59,"Rễ cây Yarukiman"],[53,71,"Khoảng trống"],[72,74,"Khu nhà gỗ"]],
    kuja_arena: [[57,51,"Đấu trường Kuja"],[53,76,"Cổng đấu trường"],[31,39,"Khu nhà Kuja"]],
    kuja_houses: [[42,55,"Nhà dân Kuja"],[65,61,"Phố chính"],[68,77,"Cổng làng"]],
    newkama_hall: [[45,43,"Sân khấu Newkama Land"],[50,64,"Sảnh tiệc"],[83,69,"Đường hầm bí mật"]],
    kuja_palace: [[62,42,"Hoàng cung Kuja"],[50,54,"Bậc thang cung điện"],[25,39,"Hồ tắm trong núi"]],
    impel_tower: [[50,28,"Cổng và tháp Impel Down"],[50,51,"Các tầng ngục"],[49,80,"Đường tuần tra tầng sâu"]],
    impel_gate: [[65,58,"Cổng thép Impel Down"],[38,42,"Phòng điều khiển"],[77,78,"Cầu dẫn"]],
    marine_hq_mf: [[54,45,"Trụ sở Marineford"],[48,65,"Sân trung tâm"],[69,60,"Tường phòng thủ"]],
    ace_scaffold: [[55,43,"Đài hành quyết Ace"],[45,59,"Sân hành quyết"],[71,49,"Tháp canh"]],
    ox_bell: [[61,55,"Chuông Ox"],[48,67,"Quảng trường chuông"],[23,48,"Cầu cảng"]],
    moby_dick: [[36,73,"Mũi cá voi Moby Dick"],[54,62,"Boong chính"],[67,55,"Khoang sau"]],
    grove_46: [[49,67,"Bãi tập hợp"],[24,51,"Rễ cây Yarukiman"],[77,72,"Bến Sunny"]],
    sunny_coated: [[72,66,"Thousand Sunny bọc bong bóng"],[58,80,"Cầu tàu"],[43,51,"Xưởng phủ nhựa"]],
    sabaody_concert: [[55,51,"Sân khấu Soul King"],[50,67,"Khán đài"],[73,76,"Lối ra khu cảng"]],
    gates_of_justice: [[54,47,"Cổng Công Lý"],[29,57,"Cụm điều khiển cổng"],[84,58,"Bến tàu phía đông"]],
    bridge_hesitation: [[29,62,"Đầu Cầu Do Dự"],[55,45,"Nhịp cầu"],[80,24,"Cổng cuối cầu"]],
    ryugu_palace: [[47,36,"Cung điện Ryugu"],[45,76,"Quảng trường san hô"],[68,65,"Đường vào hoàng cung"]],
    noah_ark: [[46,42,"Mũi tàu Noah"],[70,36,"Boong tàu Noah"],[53,66,"Xích neo dưới biển"]],
    coral_village: [[33,52,"Nhà san hô"],[73,60,"Quảng trường"],[39,73,"Bến tàu"]],
    sea_forest: [[75,28,"Poneglyph"],[60,58,"Mộ Otohime"],[34,68,"Xác tàu"]],
    caesar_lab: [[66,42,"Phòng thí nghiệm Caesar"],[71,65,"Khu tòa nhà R"],[42,65,"Cụm công trình nghiên cứu"]],
    fire_volcano: [[41,30,"Núi lửa Punk Hazard"],[51,61,"Đường dung nham"],[68,69,"Tàn tích công nghiệp"]],
    biscuits_room: [[66,44,"Tòa nhà phòng kẹo"],[54,69,"Sảnh đón"],[32,68,"Khu vui chơi"]],
    royal_palace_dr: [[57,44,"Hoàng cung Cao Nguyên Vua"],[70,65,"Cổng và vườn hoàng cung"],[78,39,"Đồng hoa hướng dương"]],
    corrida_colosseum: [[50,59,"Đấu trường Corrida"],[49,82,"Cổng võ sĩ"],[75,72,"Phố vòng quanh đấu trường"]],
    acacia_houses: [[51,48,"Quán ăn Acacia"],[61,59,"Quảng trường"],[57,87,"Bến cảng Acacia"]],
    whale_tree: [[70,56,"Lối vào Cây Cá Voi"],[55,68,"Rễ cây cổ thụ"],[41,48,"Đường đến di tích"]],
    smile_factory: [[64,60,"Nhà máy SMILE"],[31,49,"Tháp đồ chơi"],[48,82,"Đường nhà máy"]],
    tontatta_village: [[62,58,"Lối vào Vương quốc Tontatta"],[75,63,"Bìa rễ cây cổ thụ"],[35,69,"Cầu Green Bit"]],
    kurau_city: [[39,54,"Thành phố Claw"],[74,33,"Nhà trên cây"],[67,53,"Cầu gỗ"]],
    rightbelly_fort: [[63,48,"Pháo đài Phải"],[48,39,"Tường ngoài"],[55,71,"Thác nước"]],
    whole_cake_chateau: [[50,60,"Whole Cake Chateau"],[50,79,"Quảng trường trước lâu đài"],[76,75,"Khu nhà bánh kẹo"],[17,51,"Lối vào rừng kẹo"]],
    sweet_houses: [[49,37,"Phố bánh Sweet City"],[49,66,"Quảng trường và cầu bánh"],[72,68,"Bến tàu"]],
    mirror_world: [[47,42,"Cổng vào Thế Giới Gương"],[70,74,"Nhà trong rừng"],[57,61,"Lối mòn Rừng Quyến Rũ"]],
    cacao_town: [[70,66,"Quán cà phê Caramel"],[70,38,"Nhà máy chocolate"],[77,80,"Bến tàu Cacao"]],
    pangaea_castle: [[52,41,"Lâu đài Pangaea"],[56,56,"Vườn hoàng gia"],[24,73,"Quảng trường giao lưu"]],
    room_of_flowers: [[55,59,"Vườn hoa cấm của Imu"]],
    social_plaza: [[47,61,"Quảng trường 50 quốc vương"],[26,47,"Vườn thượng uyển"],[67,46,"Đường lên Pangaea"]],
    onigashima_skull: [[59,61,"Cổng vào Onigashima"],[61,43,"Sân thành dưới đầu lâu"],[51,77,"Bến tàu và cổng Torii"]],
    flower_castle: [[61,43,"Lâu đài Orochi"],[46,59,"Phố Hoa Đô"],[16,76,"Cầu đỏ"]],
    okobore_village: [[56,58,"Nhà Tama ở Kuri"],[72,29,"Giếng làng"],[47,73,"Đường qua ruộng"]],
    udon_mine: [[52,53,"Cổng nhà tù Udon"],[53,36,"Sân tập tù nhân"],[39,80,"Mỏ đá và đường ray"]],
    mt_fuji_wano: [[81,67,"Lối xuống Wano cổ"],[47,23,"Núi Phú Sĩ"],[63,73,"Đường đèo Wano"]],
    labophase_ring: [[55,28,"Vòng khiên Frontier Dome"],[51,65,"Trung tâm nghiên cứu"],[75,73,"Tuyến đường trên cao"]],
    fabirio_city: [[50,58,"Đô thị Fabiriophase"],[76,46,"Mái vòm tương lai"],[48,73,"Đường trên cao"]],
    punk_records: [[53,35,"Punk Records"],[53,67,"Labophase"],[77,65,"Công trình năng lượng"]],
    emet_giant: [[57,65,"Người máy Emet"],[37,49,"Rừng cây"],[83,56,"Bãi phế liệu"]],
    yggdrasil_tree: [[33,88,"Đường xuống Minh Giới"],[62,86,"Dương Giới"],[48,44,"Thiên Giới"]],
    hachinosu_skull: [[53,34,"Núi đầu lâu"],[53,53,"Quảng trường Hachinosu"],[46,70,"Bến tàu hải tặc"]],
    sword_ship: [[43,71,"Mũi tàu SWORD"],[66,60,"Boong pháo hạm"],[77,54,"Đài chỉ huy"]],
    aurust_castle: [[53,58,"Lâu đài Aurust"],[41,76,"Quảng trường"],[48,67,"Đường lên thành"]],
    owl_library: [[51,57,"Thư viện Cú"],[37,72,"Xe chở sách"],[85,58,"Cầu đá"]],
    walrus_school: [[54,47,"Trường học Hải Mã"],[60,59,"Sân trường"],[55,78,"Đường làng"]],
    land_of_gods: [[38,39,"Lâu đài mô hình"],[62,72,"Nhà xếp hình"],[90,73,"Cầu"]],
    pirate_slums: [[46,57,"Khu phố hải tặc"],[48,74,"Bến thuyền"],[78,47,"Sườn núi Hachinosu"]],
    loki_chains: [[55,56,"Hang xích đá biển"],[63,66,"Lối đi băng giá"],[75,74,"Bến canh gác"]],
    lodestar_magnet_temple: [[55,47,"Đền từ trường Lodestar"],[51,65,"Bản đồ khảm sao"],[57,23,"Đài quan sát"]],
    western_village_b: [[53,49,"Nhà dài Viking"],[68,34,"Nhà nấu rượu mật ong"],[41,78,"Khu nhà chiến binh"]],
    lodestar_fortress: [[55,44,"Thành chính"],[50,63,"Pháo đài ngoài"],[64,78,"Cổng biển"]],
    lodestar_blackship: [[28,55,"Chiến hạm đen"],[45,63,"Vực xoáy biển"],[58,73,"Tàn tích bờ biển"]],
    lodestar_north_port: [[32,30,"Hải đăng Mũi Sao"],[51,50,"Bến Sunny và Red Force"],[33,67,"Khu cảng"]],
    lodestar_crystal_ruins: [[55,49,"Tinh thể cổ"],[76,53,"Tàn tích"],[47,68,"Hồ nước"]],
    laughtale_rio_poneglyph: [[50,39,"Tháp Rio Poneglyph"],[24,57,"Vòng tròn phiến đá"],[51,71,"Lối vào đài giải mã"]],
    laughtale_dawn_arena: [[49,58,"Đấu trường Bình Minh"],[30,43,"Khán đài"],[53,78,"Cổng đấu trường"]],
    laughtale_onepiece_hall: [[51,48,"Sảnh Kho Báu"],[50,66,"Thềm thánh đường"],[77,57,"Ban công toàn cảnh"]],
    laughtale_sanctuary_east: [[74,44,"Đền Cầu Vồng"],[60,73,"Đường hành hương"],[43,47,"Thác nước"]],
    laughtale_all_blue: [[40,78,"Cổng Khải Hoàn"],[51,52,"Giao lộ All Blue"],[55,24,"Bậc thềm thánh điện"]],
  };

  // Percent coordinates on the illustrated paths and courtyards, separate from
  // the building pins so characters do not have to stand on the roofs.
  const ATLAS_CHARACTER_POSITIONS = {
    mirror_world: [[47,45,0],[50,51,0],[44,54,0],[58,61,2],[62,68,2],[64,74,1],[69,77,1],[64,82,2],[50,89,2]],
    cacao_town: [[70,69,0],[66,72,0],[62,66,0],[59,63,0],[69,41,1],[75,50,1],[64,42,1],[72,75,2],[77,81,2],[33,57,0],[29,66,0],[38,70,0],[24,64,0],[54,67,0],[82,75,2],[46,59,0],[48,65,0]],
    whole_cake_chateau: [[50,65,0],[51,72,0],[47,79,1],[54,82,1],[50,86,1],[46,69,0],[55,69,0],[35,82,1],[41,86,1],[61,85,2],[66,89,2],[64,76,2],[72,85,2],[78,87,2],[87,83,2],[90,74,2],[82,71,2],[76,65,2],[22,53,3]],
    sweet_houses: [[49,40,0],[50,48,0],[44,50,0],[42,44,0],[47,66,1],[44,73,1],[42,66,1],[56,62,1],[60,64,1],[67,64,2],[71,61,2],[74,58,2]],
    western_village_b: [[52,54,0],[45,56,0],[62,54,0],[56,61,0],[68,41,1],[65,48,1],[75,43,1],[41,83,2],[49,75,2],[29,55,2],[24,48,2]],
    kaya_mansion: [[57,37,0],[48,45,1],[46,61,2],[41,71,2],[67,45,1],[35,83,2],[31,72,2],[76,32,0]],
    arlong_tower: [[64,51,0],[53,66,1],[35,68,2],[52,54,1],[59,60,1],[44,67,1],[85,75,1],[72,63,1],[36,53,1],[29,59,2],[43,49,1],[22,70,2],[20,80,2]],
    drum_castle: [[51,47,1],[43,53,1],[56,54,1],[45,41,1],[38,62,2],[36,75,2],[34,85,2],[58,58,1],[68,61,0],[28,88,2],[72,50,0],[25,79,2],[23,45,2],[16,41,2],[25,66,2]],
    yggdrasil_tree: [[46,44,2],[53,48,2],[43,46,2],[58,50,2],[23,81,1],[29,85,0],[14,88,1],[58,88,1],[66,89,1],[70,89,1],[82,85,1],[86,88,1]],
    aurust_castle: [[52,59,0],[49,65,2],[43,72,2],[39,77,1],[46,84,1],[57,84,1]],
    owl_library: [[52,60,0],[43,73,1],[67,58,0],[84,59,2]],
    walrus_school: [[53,48,0],[58,54,1],[62,61,1],[66,68,2],[59,73,2],[45,74,2]],
    land_of_gods: [[35,40,0],[46,49,0],[53,63,1],[62,74,1],[53,80,1],[68,82,1],[77,69,1],[89,75,2],[29,74,1]],
    loki_chains: [[55,59,0],[57,65,1],[63,70,1],[60,60,0],[69,74,2],[77,76,2]],
    royal_palace_dr: [[51,47,0],[55,53,0],[61,56,0],[47,49,0],[44,54,0],[57,60,1],[66,62,1],[70,68,1],[74,75,1],[64,74,1],[69,47,2],[76,50,2],[82,54,2],[85,40,2]],
    corrida_colosseum: [[45,50,0],[53,51,0],[40,56,0],[60,56,0],[50,59,0],[44,63,0],[56,63,0],[64,50,0],[36,48,0],[40,42,0],[48,43,0],[58,44,0],[67,62,0],[33,58,0],[52,84,1],[75,78,2]],
    smile_factory: [[66,65,0],[58,67,0],[54,73,0],[45,67,1],[38,66,1],[70,73,0],[51,80,2],[43,76,2],[33,70,1]],
    tontatta_village: [[63,62,0],[69,59,0],[52,61,0],[48,67,0],[76,63,1],[79,69,1],[65,72,0],[43,71,2],[37,67,2]],
    acacia_houses: [[58,55,1],[50,60,0],[56,63,1],[65,58,1],[61,69,1],[49,51,0],[43,60,0],[39,67,1],[50,86,2],[60,87,2],[67,82,2]],
    onigashima_skull: [[59,50,1],[64,48,1],[57,56,1],[65,56,1],[52,54,1],[70,59,1],[49,59,1],[74,52,1],[63,61,0],[57,64,0],[50,65,0],[68,64,0],[54,69,0],[62,70,0],[70,69,0],[39,62,0],[47,70,0],[58,73,0],[64,75,2],[54,77,2],[58,81,2],[68,79,2],[73,80,2],[66,84,2],[49,83,2],[60,87,2]],
    flower_castle: [[60,41,0],[55,52,0],[51,59,1],[43,63,1],[65,56,1],[72,57,1],[40,70,1],[56,68,1],[42,82,2],[50,84,2],[30,75,2]],
    okobore_village: [[58,61,0],[49,59,0],[59,67,0],[64,57,0],[52,68,2],[73,69,2],[69,29,1],[74,34,1],[45,80,2],[81,77,2]],
    udon_mine: [[51,52,0],[58,48,0],[50,37,1],[57,36,1],[64,47,0],[45,43,1],[66,57,0],[53,75,2],[43,82,2]],
    mt_fuji_wano: [[79,68,0],[72,74,2],[82,74,0],[65,81,2],[57,84,2],[68,88,2],[76,86,2]],
  };

  const ATLAS_INDOOR_ENTRANCES = new Set([
    "windmill_foosha", "partys_bar", "mayor_house", "dadan_hut", "marine_base_153",
    "buggy_tent", "pet_shop", "boodle_house", "kaya_mansion", "usopp_house",
    "baratie_ship", "bellmere_house", "sword_shop", "twin_lighthouse", "banquet_hall",
    "wax_house", "drum_castle", "alubarna_palace", "clock_tower", "rain_dinners",
    "tropical_hotel", "cricket_house", "tonjit_tent", "sexy_foxy", "water7_fountain",
    "dock_one", "franky_house", "tower_justice", "courthouse", "mast_castle",
    "perona_garden", "shakkys_bar", "kuja_palace", "impel_tower", "newkama_hall",
    "marine_hq_mf", "ryugu_palace", "caesar_lab", "corrida_colosseum", "smile_factory",
    "whale_tree", "rightbelly_fort", "whole_cake_chateau", "pangaea_castle",
    "onigashima_skull", "flower_castle", "punk_records", "labophase_ring",
    "aurust_castle", "owl_library", "western_village_b", "lodestar_magnet_temple",
    "lodestar_blackship", "laughtale_onepiece_hall", "laughtale_rio_poneglyph",
  ]);

  const SUBMAP_BY_ID = {
    ordeal_balls: "assets/submaps/submap_ordeal_balls.webp",
    ordeal_string: "assets/submaps/submap_ordeal_string.webp",
    ordeal_swamp: "assets/submaps/submap_ordeal_swamp.webp",
    ordeal_iron: "assets/submaps/submap_ordeal_iron.webp",
    // Arc 1: Romance Dawn (7/7 unique)
    windmill_foosha: "assets/submaps/submap_windmill_foosha_atlas.webp",
    partys_bar: "assets/submaps/submap_partys_bar_atlas.webp",
    mayor_house: "assets/submaps/submap_mayor_house_atlas.webp",
    dadan_hut: "assets/submaps/submap_dadan_hut_atlas.webp",
    foosha_dock: "assets/submaps/submap_foosha_dock_atlas.webp",
    marine_base_153: "assets/submaps/submap_marine_base_153_atlas.webp",
    rika_house: "assets/submaps/submap_rika_house_atlas.webp",

    // Arc 2-6: East Blue (22/22 unique across every island!)
    buggy_tent: "assets/submaps/submap_buggy_tent_atlas.webp",
    pet_shop: "assets/submaps/submap_pet_shop_atlas.webp",
    boodle_house: "assets/submaps/submap_boodle_house_atlas.webp",
    orange_houses: "assets/submaps/submap_orange_houses_atlas.webp",
    big_top_ship: "assets/submaps/submap_big_top_ship_atlas.webp",
    kaya_mansion: "assets/submaps/submap_kaya_mansion_atlas.webp",
    usopp_house: "assets/submaps/submap_usopp_house_atlas.webp",
    syrup_houses: "assets/submaps/submap_syrup_houses_atlas.webp",
    going_merry_dock: "assets/submaps/submap_going_merry_dock_atlas.webp",
    bezan_black: "assets/submaps/submap_bezan_black_atlas.webp",
    baratie_ship: "assets/submaps/submap_baratie_ship_atlas.webp",
    dreadnaught: "assets/submaps/submap_dreadnaught_atlas.webp",
    mihawk_coffin: "assets/submaps/submap_mihawk_coffin_atlas.webp",
    merry_baratie: "assets/submaps/submap_merry_baratie_atlas.webp",
    arlong_tower: "assets/submaps/submap_arlong_tower_atlas.webp",
    bellmere_house: "assets/submaps/submap_bellmere_house_atlas.webp",
    cocoyasi_houses: "assets/submaps/submap_cocoyasi_houses_atlas.webp",
    gosa_ruins: "assets/submaps/submap_gosa_ruins_atlas.webp",
    execution_platform: "assets/submaps/submap_execution_platform_atlas.webp",
    sword_shop: "assets/submaps/submap_sword_shop_atlas.webp",
    marine_hq_logue: "assets/submaps/submap_marine_hq_logue_atlas.webp",
    gold_roger_bar: "assets/submaps/submap_gold_roger_bar_atlas.webp",

    // Arc 7-14: Grand Line -> Skypiea -> Long Ring (29/29 unique!)
    red_line_peak: "assets/submaps/submap_red_line_peak_atlas.webp",
    twin_lighthouse: "assets/submaps/submap_twin_lighthouse_atlas.webp",
    laboon_bay: "assets/submaps/submap_laboon_bay_atlas.webp",
    cactus_rock: "assets/submaps/submap_cactus_rock_atlas.webp",
    banquet_hall: "assets/submaps/submap_banquet_hall_atlas.webp",
    whisky_houses: "assets/submaps/submap_whisky_houses_atlas.webp",
    volcano_lg: "assets/submaps/submap_volcano_lg_atlas.webp",
    wax_house: "assets/submaps/submap_wax_house_atlas.webp",
    mr3_hideout: "assets/submaps/submap_mr3_hideout_atlas.webp",
    drum_castle: "assets/submaps/submap_drum_castle_atlas.webp",
    bighorn_village: "assets/submaps/submap_bighorn_village_atlas.webp",
    cocoa_weed: "assets/submaps/submap_cocoa_weed_atlas.webp",
    alubarna_palace: "assets/submaps/submap_alubarna_palace_atlas.webp",
    clock_tower: "assets/submaps/submap_clock_tower_atlas.webp",
    rain_dinners: "assets/submaps/submap_rain_dinners_atlas.webp",
    yuba_oasis: "assets/submaps/submap_yuba_oasis_atlas.webp",
    nanohana_port: "assets/submaps/submap_nanohana_port_atlas.webp",
    tropical_hotel: "assets/submaps/submap_tropical_hotel_atlas.webp",
    cricket_house: "assets/submaps/submap_cricket_house_atlas.webp",
    mock_village: "assets/submaps/submap_mock_village_atlas.webp",
    knock_up: "assets/submaps/submap_knock_up_atlas.webp",
    giant_jack: "assets/submaps/submap_giant_jack.webp",
    ark_maxim: "assets/submaps/submap_ark_maxim.webp",
    angel_village: "assets/submaps/submap_sky_village.webp",
    shandia_huts: "assets/submaps/submap_shandia_huts.webp",
    shandora_ruins: "assets/submaps/submap_temple_ruins.webp",
    tonjit_tent: "assets/submaps/submap_tonjit_tent_atlas.webp",
    sexy_foxy: "assets/submaps/submap_sexy_foxy_atlas.webp",
    ice_road: "assets/submaps/submap_ice_road_atlas.webp",

    // Arc 15-23: Water 7 -> Marineford -> Fish-Man Island (34/34 unique!)
    water7_fountain: "assets/submaps/submap_water7_fountain_atlas.webp",
    dock_one: "assets/submaps/submap_dock_one_atlas.webp",
    franky_house: "assets/submaps/submap_franky_house_atlas.webp",
    canal_houses: "assets/submaps/submap_canal_houses_atlas.webp",
    blue_station_b: "assets/submaps/submap_blue_station_b_atlas.webp",
    tower_justice: "assets/submaps/submap_tower_justice_atlas.webp",
    courthouse: "assets/submaps/submap_courthouse_atlas.webp",
    gates_of_justice: "assets/submaps/submap_gates_of_justice_atlas.webp",
    bridge_hesitation: "assets/submaps/submap_bridge_hesitation_atlas.webp",
    mast_castle: "assets/submaps/submap_mast_castle_atlas.webp",
    perona_garden: "assets/submaps/submap_perona_garden_atlas.webp",
    ryuma_tower: "assets/submaps/submap_ryuma_tower_atlas.webp",
    graveyard_huts: "assets/submaps/submap_graveyard_huts_atlas.webp",
    yarukiman_1: "assets/submaps/submap_yarukiman_1_atlas.webp",
    shakkys_bar: "assets/submaps/submap_shakkys_bar_atlas.webp",
    sabaody_park: "assets/submaps/submap_sabaody_park_atlas.webp",
    grove_12: "assets/submaps/submap_grove_12_atlas.webp",
    kuja_palace: "assets/submaps/submap_kuja_palace_atlas.webp",
    kuja_arena: "assets/submaps/submap_kuja_arena_atlas.webp",
    kuja_houses: "assets/submaps/submap_kuja_houses_atlas.webp",
    impel_tower: "assets/submaps/submap_impel_tower_atlas.webp",
    newkama_hall: "assets/submaps/submap_newkama_hall_atlas.webp",
    impel_gate: "assets/submaps/submap_impel_gate_atlas.webp",
    marine_hq_mf: "assets/submaps/submap_marine_hq_mf_atlas.webp",
    ace_scaffold: "assets/submaps/submap_ace_scaffold_atlas.webp",
    moby_dick: "assets/submaps/submap_moby_dick_atlas.webp",
    ox_bell: "assets/submaps/submap_ox_bell_atlas.webp",
    grove_46: "assets/submaps/submap_grove_46_atlas.webp",
    sunny_coated: "assets/submaps/submap_sunny_coated_atlas.webp",
    sabaody_concert: "assets/submaps/submap_sabaody_concert_atlas.webp",
    ryugu_palace: "assets/submaps/submap_ryugu_palace_atlas.webp",
    noah_ark: "assets/submaps/submap_noah_ark_atlas.webp",
    coral_village: "assets/submaps/submap_coral_village_atlas.webp",
    sea_forest: "assets/submaps/submap_sea_forest_atlas.webp",

    // Arc 24-31: New World -> Wano -> Egghead -> Hachinosu
    caesar_lab: "assets/submaps/submap_caesar_lab_atlas.webp",
    fire_volcano: "assets/submaps/submap_fire_volcano_atlas.webp",
    biscuits_room: "assets/submaps/submap_biscuits_room_atlas.webp",
    royal_palace_dr: "assets/submaps/submap_royal_palace_dr_style.webp",
    corrida_colosseum: "assets/submaps/submap_corrida_colosseum_style.webp",
    smile_factory: "assets/submaps/submap_smile_factory_style.webp",
    tontatta_village: "assets/submaps/submap_tontatta_village_style.webp",
    acacia_houses: "assets/submaps/submap_acacia_houses_style.webp",
    whale_tree: "assets/submaps/submap_whale_tree_atlas.webp",
    kurau_city: "assets/submaps/submap_kurau_city_atlas.webp",
    rightbelly_fort: "assets/submaps/submap_rightbelly_fort_atlas.webp",
    whole_cake_chateau: "assets/submaps/submap_whole_cake_chateau_style.webp",
    sweet_houses: "assets/submaps/submap_sweet_houses_style.webp",
    mirror_world: "assets/submaps/submap_mirror_world_style.webp",
    cacao_town: "assets/submaps/submap_cacao_town_style.webp",
    pangaea_castle: "assets/submaps/submap_pangaea_castle_atlas.webp",
    room_of_flowers: "assets/submaps/submap_room_of_flowers_atlas.webp",
    social_plaza: "assets/submaps/submap_social_plaza_atlas.webp",
    onigashima_skull: "assets/submaps/submap_onigashima_skull_style.webp",
    flower_castle: "assets/submaps/submap_flower_castle_style.webp",
    okobore_village: "assets/submaps/submap_okobore_village_style.webp",
    udon_mine: "assets/submaps/submap_udon_mine_style.webp",
    mt_fuji_wano: "assets/submaps/submap_mt_fuji_wano_style.webp",
    punk_records: "assets/submaps/submap_punk_records_atlas.webp",
    labophase_ring: "assets/submaps/submap_labophase_ring_atlas.webp",
    fabirio_city: "assets/submaps/submap_fabirio_city_atlas.webp",
    emet_giant: "assets/submaps/submap_emet_giant_atlas.webp",
    hachinosu_skull: "assets/submaps/submap_hachinosu_skull_atlas.webp",
    pirate_slums: "assets/submaps/submap_pirate_slums_atlas.webp",
    sword_ship: "assets/submaps/submap_sword_ship_atlas.webp",

    // Arc 32: Elbaf (7/7 completely different!)
    yggdrasil_tree: "assets/submaps/submap_yggdrasil_tree_style.webp",
    aurust_castle: "assets/submaps/submap_aurust_castle_style.webp",
    owl_library: "assets/submaps/submap_owl_library_style.webp",
    walrus_school: "assets/submaps/submap_walrus_school_style.webp",
    western_village_b: "assets/submaps/submap_western_village_b_style.webp",
    land_of_gods: "assets/submaps/submap_land_of_gods_style.webp",
    loki_chains: "assets/submaps/submap_loki_chains_style.webp",

    // Arc 33-34: Post-Elbaf Lodestar & Laugh Tale (10/10 completely different!)
    lodestar_magnet_temple: "assets/submaps/submap_lodestar_magnet_temple_atlas.webp",
    lodestar_blackship: "assets/submaps/submap_lodestar_blackship_atlas.webp",
    lodestar_fortress: "assets/submaps/submap_lodestar_fortress_atlas.webp",
    lodestar_north_port: "assets/submaps/submap_lodestar_north_port_atlas.webp",
    lodestar_crystal_ruins: "assets/submaps/submap_lodestar_crystal_ruins_atlas.webp",
    laughtale_onepiece_hall: "assets/submaps/submap_laughtale_onepiece_hall_atlas.webp",
    laughtale_rio_poneglyph: "assets/submaps/submap_laughtale_rio_poneglyph_atlas.webp",
    laughtale_dawn_arena: "assets/submaps/submap_laughtale_dawn_arena_atlas.webp",
    laughtale_all_blue: "assets/submaps/submap_laughtale_all_blue_atlas.webp",
    laughtale_sanctuary_east: "assets/submaps/submap_laughtale_sanctuary_east_atlas.webp",
  };

  // Cast order follows data/cast.js. Each entry is [grid X, grid Y, landmark index].
  const CAST_POSITIONS = {
    volcano_lg: [[3,6.9,0],[8.35,4.05,2],[4.65,6.7,0],[6.6,5.6,2]],
    shandia_huts: [[3.1,4.1,0],[5,5.5,1],[8.7,7.4,2],[6.9,5.7,1]],
    ark_maxim: [[5.9,4.4,1],[4.9,7,0],[6.7,6,1],[8.8,4.1,2],[3.8,6.5,0]],
  };
  const BULK_INDOORS = {
    windmill_foosha: "assets/indoors/bulk_windmill_foosha.webp",
    mayor_house: "assets/indoors/bulk_mayor_house.webp",
    dadan_hut: "assets/indoors/bulk_dadan_hut.webp",
    marine_base_153: "assets/indoors/bulk_marine_base_153.webp",
    pet_shop: "assets/indoors/bulk_pet_shop.webp",
    boodle_house: "assets/indoors/bulk_boodle_house.webp",
    kaya_mansion: "assets/indoors/bulk_kaya_mansion.webp",
    usopp_house: "assets/indoors/bulk_usopp_house.webp",
    bellmere_house: "assets/indoors/bulk_bellmere_house.webp",
    sword_shop: "assets/indoors/bulk_sword_shop.webp",
    twin_lighthouse: "assets/indoors/bulk_twin_lighthouse.webp",
    wax_house: "assets/indoors/bulk_wax_house.webp",
    clock_tower: "assets/indoors/bulk_clock_tower.webp",
    cricket_house: "assets/indoors/bulk_cricket_house.webp",
    tropical_hotel: "assets/indoors/bulk_tropical_hotel.webp",
    knock_up: "assets/indoors/bulk_knock_up.webp",
    water7_fountain: "assets/indoors/bulk_water7_fountain.webp",
    franky_house: "assets/indoors/bulk_franky_house.webp",
    courthouse: "assets/indoors/bulk_courthouse.webp",
    perona_garden: "assets/indoors/bulk_perona_garden.webp",
    sabaody_park: "assets/indoors/bulk_sabaody_park.webp",
    kuja_palace: "assets/indoors/bulk_kuja_palace.webp",
    impel_tower: "assets/indoors/bulk_impel_tower.webp",
    drum_castle: "assets/indoors/bulk_drum_castle.webp",
    banquet_hall: "assets/indoors/bulk_banquet_hall.webp",
    smile_factory: "assets/indoors/smile_factory_interior_style.webp",
    whole_cake_chateau: "assets/indoors/bulk_whole_cake_chateau.webp",
    mirror_world: "assets/indoors/mirror_world_atlas.webp",
    punk_records: "assets/indoors/bulk_punk_records.webp",
    aurust_castle: "assets/indoors/bulk_aurust_castle.webp",
    tonjit_tent: "assets/indoors/bulk_tonjit_tent.webp",
    sexy_foxy: "assets/indoors/bulk_sexy_foxy.webp",
    whale_tree: "assets/indoors/bulk_whale_tree.webp",
    rightbelly_fort: "assets/indoors/bulk_rightbelly_fort.webp",
    corrida_colosseum: "assets/indoors/corrida_colosseum_interior_style.webp",
    rain_dinners: "assets/indoors/bulk_rain_dinners.webp",
    royal_palace_dr: "assets/indoors/royal_palace_dr_interior_style.webp",
    tontatta_village: "assets/indoors/tontatta_village_interior_style.webp",
    acacia_houses: "assets/indoors/acacia_houses_interior_style.webp",
    onigashima_skull: "assets/indoors/onigashima_skull_interior_style.webp",
    flower_castle: "assets/indoors/flower_castle_interior_style.webp",
    okobore_village: "assets/indoors/okobore_village_interior_style.webp",
    udon_mine: "assets/indoors/udon_mine_interior_style.webp",
    mt_fuji_wano: "assets/indoors/mt_fuji_wano_interior_style.webp",
  };

  // The key is the zero-based pin on the parent location map.
  const PIN_INTERIORS = {
    royal_palace_dr: {
      0: {
        name: "Hoàng cung Dressrosa · Đại sảnh và sân thượng",
        image: "assets/indoors/royal_palace_dr_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[83, 23, "Ngai vàng"], [48, 44, "Đại sảnh"], [73, 82, "Sảnh dưới"]],
        residents: {
          doflamingo: [76, 34],
          law: [57, 51],
          luffy: [49, 44],
          riku_doldo_iii_c706_1248: [69, 40],
          viola_c703_1553: [61, 42],
          trebol_c700_1491: [70, 52],
          pica_c700_1128: [38, 45],
          diamante_c700_366: [47, 53],
          gladius_c682_518: [81, 47],
          zoro: [37, 55],
          kyros_c702_837: [69, 83],
          rebecca_c704_1237: [76, 84],
          fujitora: [85, 78],
          baby_5_c682_60: [87, 88],
        },
      },
    },
    corrida_colosseum: {
      0: {
        name: "Corrida · Sảnh chờ và kho vũ khí",
        image: "assets/indoors/corrida_colosseum_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[59, 48, "Cổng ra sàn đấu"], [48, 63, "Giá vũ khí"], [82, 37, "Tượng Kyros"]],
        residents: {
          luffy: [55, 65],
          rebecca_c704_1237: [64, 61],
          bartolomeo_c705_77: [73, 64],
          cavendish_c704_188: [80, 65],
          sabo: [59, 73],
          sai_c704_1296: [68, 75],
          chinjao_c704_294: [75, 74],
          blue_gilly_c706_123: [86, 76],
          ideo_c706_644: [51, 83],
          orlumbus_c704_1093: [61, 85],
          hack_c706_549: [70, 86],
          elizabello_ii_c704_417: [82, 88],
          hajrudin_c706_551: [42, 71],
          suleiman_c704_1430: [42, 84],
          diamante_c700_366: [87, 57],
          kyros_c702_837: [77, 51],
        },
        levels: [
          {
            name: "Corrida · Sàn đấu tranh Mera Mera",
            image: "assets/indoors/corrida_arena_interior_style.webp",
            scene: true,
            dense: true,
            rooms: [[50, 53, "Võ đài trung tâm"], [50, 35, "Cổng võ sĩ"], [25, 35, "Khán đài"]],
            residents: {
              luffy: [46, 54],
              rebecca_c704_1237: [54, 55],
              bartolomeo_c705_77: [37, 50],
              cavendish_c704_188: [64, 52],
              sabo: [50, 42],
              sai_c704_1296: [41, 44],
              chinjao_c704_294: [58, 44],
              blue_gilly_c706_123: [42, 62],
              ideo_c706_644: [58, 62],
              orlumbus_c704_1093: [31, 47],
              hack_c706_549: [30, 36],
              elizabello_ii_c704_417: [70, 36],
              hajrudin_c706_551: [25, 28],
              suleiman_c704_1430: [75, 29],
              diamante_c700_366: [62, 34],
            },
            outdoor: true,
          },
        ],
      },
    },
    smile_factory: {
      0: {
        name: "Nhà máy SMILE · Khu nuôi trồng và dây chuyền",
        image: "assets/indoors/smile_factory_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[21, 48, "Nhà kính nuôi cây"], [76, 49, "Bồn xử lý"], [55, 77, "Sàn nhà máy"]],
        residents: {
          franky: [50, 69],
          leo_c710_850: [43, 75],
          senor_pink_c702_1339: [59, 75],
          usopp: [52, 86],
          robin: [63, 86],
          sugar_c682_1424: [67, 63],
          trebol_c700_1491: [72, 71],
          mansherry_c717_889: [42, 63],
          giolla_c682_514: [70, 83],
        },
      },
    },
    tontatta_village: {
      0: {
        name: "Vương quốc Tontatta · Làng dưới rễ cây",
        image: "assets/indoors/tontatta_village_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[47, 58, "Sân làng"], [21, 47, "Nhà cây Tontatta"], [76, 54, "Cầu gỗ"]],
        residents: {
          leo_c710_850: [48, 67],
          mansherry_c717_889: [58, 60],
          robin: [45, 80],
          usopp: [58, 75],
          kabu_c710_721: [32, 68],
          bian_c717_100: [62, 68],
          wicca_c705_1575: [74, 60],
        },
      },
    },
    acacia_houses: {
      0: {
        name: "Acacia · Quán ăn và bàn roulette",
        image: "assets/indoors/acacia_houses_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[77, 51, "Bàn roulette"], [40, 46, "Quầy thức ăn"], [38, 73, "Bàn khách"]],
        residents: {
          fujitora: [69, 68],
          luffy: [48, 67],
          law: [55, 79],
          zoro: [42, 81],
          kinemon: [39, 62],
          viola_c703_1553: [60, 59],
        },
      },
    },
    onigashima_skull: {
      0: {
        name: "Onigashima · Sân Khấu Sống",
        image: "assets/indoors/onigashima_skull_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[57, 47, "Sân khấu lớn"], [49, 70, "Sàn đại chiến"], [81, 55, "Lối lên tầng trên"]],
        residents: {
          bao_huang_c979_71: [62, 48],
          sanji: [44, 56],
          jinbe: [51, 57],
          robin: [37, 64],
          franky: [57, 67],
          brook: [45, 69],
          chopper: [35, 74],
          usopp: [29, 78],
          nami: [41, 82],
          king: [70, 58],
          queen: [67, 69],
          jack: [75, 75],
          marco: [60, 82],
          kinemon: [51, 88],
          ulti: [78, 65],
          black_maria: [84, 58],
          whos_who: [31, 59],
        },
        levels: [
          {
            name: "Onigashima · Đỉnh đầu lâu",
            image: "assets/indoors/onigashima_roof_interior_style.webp",
            scene: true,
            dense: true,
            rooms: [[50, 57, "Đấu trường trên mái"], [29, 43, "Sườn đá phía tây"], [71, 42, "Sườn đá phía đông"]],
            residents: {
              kaido: [55, 40],
              big_mom: [65, 42],
              luffy: [48, 56],
              kid: [38, 55],
              law: [60, 60],
              zoro: [36, 66],
              killer: [47, 72],
              yamato: [70, 57],
              momonosuke: [62, 75],
            },
            outdoor: true,
          },
        ],
      },
    },
    flower_castle: {
      0: {
        name: "Hoa Đô · Đại sảnh Shogun",
        image: "assets/indoors/flower_castle_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[76, 30, "Bệ tiếp kiến"], [53, 55, "Sàn tatami"], [19, 51, "Hiên ngắm hoa anh đào"]],
        residents: {
          orochi: [73, 38],
          hiyori: [64, 49],
          denjiro_c919_364: [70, 59],
          toko_c927_1472: [58, 60],
          fukurokuju_c931_463: [81, 48],
          shinobu_c921_1367: [51, 65],
          nami: [47, 55],
          robin: [45, 76],
          brook: [54, 78],
          shimotsuki_yasuie_c929_1363: [35, 65],
          kawamatsu_c920_752: [64, 72],
        },
      },
    },
    okobore_village: {
      0: {
        name: "Kuri · Nhà O-Tama",
        image: "assets/indoors/okobore_village_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[57, 57, "Bếp lửa"], [80, 39, "Chỗ ngủ"], [24, 51, "Cửa ra vườn"]],
        residents: {
          otama: [54, 79],
          luffy: [42, 76],
          zoro: [32, 68],
          okiku: [49, 62],
          kouzuki_sukiyaki_c911_807: [72, 68],
        },
      },
    },
    udon_mine: {
      0: {
        name: "Udon · Sân đấu và khu giam giữ",
        image: "assets/indoors/udon_mine_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[56, 52, "Võ đài sumo"], [37, 42, "Buồng giam"], [77, 62, "Đường ray mỏ"]],
        residents: {
          luffy: [51, 54],
          kid: [57, 63],
          killer: [42, 65],
          queen: [63, 52],
          hyogoro_wano: [45, 57],
          babanuki_c934_57: [76, 52],
          chopper: [39, 76],
          raizo_c817_1224: [60, 77],
          okiku: [71, 72],
        },
      },
    },
    mt_fuji_wano: {
      0: {
        name: "Wano cổ · Đường hầm Road Poneglyph",
        image: "assets/indoors/mt_fuji_wano_interior_style.webp",
        scene: true,
        dense: true,
        rooms: [[53, 63, "Road Poneglyph"], [76, 32, "Wano cổ dưới nước"], [20, 42, "Lối đi bí mật"]],
        residents: {
          robin: [52, 76],
          law: [70, 69],
          kouzuki_sukiyaki_c911_807: [37, 59],
        },
      },
    },
    mirror_world: {
      0: {
        name: "Thế Giới Gương · Trận chiến Luffy và Katakuri",
        image: "assets/indoors/mirror_world_atlas.webp",
        scene: true,
        dense: true,
        rooms: [[54,69,"Sàn trận chiến"],[44,43,"Cầu thang gương"],[88,52,"Lối dẫn đến các đảo Totto Land"]],
        residents: {
          luffy: [48,76],
          katakuri: [69,70],
          brulee: [19,58],
          randolph_c827_1233: [26,48],
          diesel_c827_368: [22,80],
          nami: [35,81],
          chopper: [36,64],
          carrot: [44,59],
          charlotte_flampe_c891_230: [79,59],
        },
      },
    },
    cacao_town: {
      1: {
        name: "Chocolat Town · Xưởng bánh cưới",
        image: "assets/indoors/cacao_wedding_bakery_atlas.webp",
        scene: true,
        dense: true,
        rooms: [[69, 27, "Lò nướng"], [51, 48, "Bàn trang trí bánh cưới"], [25, 59, "Khu nguyên liệu sô-cô-la"], [49, 81, "Lối ra"]],
        residents: {
          sanji: [46, 70],
          pudding: [56, 63],
          charlotte_chiffon_c825_214: [62, 77],
        },
      },
    },
    germa_kingdom: {
      0: {
        name: "Germa 66 · Đại sảnh hoàng gia",
        image: "assets/indoors/germa_royal_hall_atlas.webp",
        scene: true,
        dense: true,
        rooms: [[50, 27, "Ngai của Judge"], [19, 41, "Bản đồ chiến lược"], [81, 43, "Kho thiết bị"], [50, 80, "Cửa ra"]],
        residents: {
          judge: [50, 44], reiju: [37, 59], ichiji: [63, 59], vinsmoke_niji_c828_1549: [68, 68],
          vinsmoke_yonji_c825_1552: [32, 68], sanji: [43, 75], cosette_c839_326: [73, 77], germa_clone_soldier: [24, 76],
        },
      },
      1: {
        name: "Germa 66 · Phòng thí nghiệm nhân bản",
        image: "assets/indoors/germa_clone_lab_atlas.webp",
        scene: true,
        dense: true,
        rooms: [[51, 35, "Buồng nuôi nhân bản"], [25, 60, "Dãy bồn nuôi"], [74, 60, "Bảng điều khiển"], [50, 84, "Hành lang"]],
        residents: {
          judge: [52, 45], vinsmoke_yonji_c825_1552: [46, 66], sanji: [57, 69], germa_clone_soldier: [50, 80],
        },
      },
    },
    windmill_foosha: {
      0: {
        name: "Cối xay gió Foosha · Bên trong tháp",
        scene: true,
        image: "assets/indoors/bulk_windmill_foosha.webp",
        rooms: [[50,70,"Sàn nghiền bột"],[30,35,"Bánh răng"],[75,38,"Cầu thang"]],
      },
    },
    usopp_house: {
      0: {
        name: "Nhà Usopp · Bên trong",
        scene: true,
        image: "assets/indoors/bulk_usopp_house.webp",
        rooms: [[30,70,"Gian sinh hoạt"],[60,40,"Góc nhà"],[80,70,"Lối đi"]],
      },
    },
    kaya_mansion: {
      0: {
        name: "Biệt thự Kaya · Phòng của Kaya",
        scene: true,
        dense: true,
        image: "assets/indoors/bulk_kaya_mansion.webp",
        rooms: [[20,70,"Giường"],[55,26,"Kệ sách"],[83,40,"Bàn viết"]],
      },
    },
    arlong_tower: {
      0: {
        name: "Tháp Arlong Park · Mặt cắt 5 tầng",
        section: true,
        image: "assets/indoors/arlong_tower.webp",
        residents: {
          nami: [63, 32], luffy: [37, 32], arlong: [65, 81],
          hatchan_c69_577: [36, 65], kuroobi_c69_827: [63, 65], chew_c69_288: [29, 81],
        },
        rooms: [
          [50, 77, "Tầng 1 · Sảnh chính và ba vòm nước"],
          [50, 61, "Tầng 2 · Phòng ăn"],
          [50, 49, "Tầng 3 · Phòng ngủ"],
          [50, 38, "Tầng 4 · Kho hải đồ"],
          [50, 26, "Tầng 5 · Phòng vẽ hải đồ của Nami"],
        ],
      },
    },
    shandia_huts: {
      0: {
        name: "Nhà hội đồng Shandia",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_hut_atlas.webp",
        residents: {
          wyper: [35, 67],
          kamakiri_c249_735: [29, 46],
          aisa_c249_15: [74, 75],
          raki_c249_1225: [70, 52],
          genbo_c249_496: [20, 72],
          braham_c249_144: [59, 54],
          shandia_chief_c275_1348: [79, 30],
        },
        rooms: [
          [18, 33, "Nơi cất vũ khí"],
          [50, 48, "Bếp lửa hội đồng"],
          [50, 19, "Chỗ nghỉ"],
          [79, 29, "Ghế trưởng làng"],
          [87, 57, "Góc thuốc và băng bó"],
          [51, 80, "Bàn họp"],
        ],
      },
    },
    god_shrine: {
      0: {
        name: "Điện thờ của Enel",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_shrine_atlas.webp",
        residents: {
          enel: [82, 20],
          satori_c241_1321: [35, 49],
          shura_c241_1376: [53, 65],
          gedatsu_c241_494: [67, 61],
          ohm_c241_1080: [88, 78],
          yama_c254_1582: [60, 50],
          hotori_c260_627: [20, 68],
          kotori_c260_803: [38, 82],
        },
        rooms: [
          [80, 13, "Nơi Enel nghỉ"],
          [24, 12, "Bể tắm"],
          [52, 42, "Khu hội ý thần quan"],
          [17, 72, "Nơi dâng lễ vật"],
          [86, 72, "Kho di vật"],
        ],
      },
    },
    ark_maxim: {
      0: {
        name: "Ark Maxim · Khoang máy",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_maxim_atlas.webp",
        residents: {
          enel: [49, 35],
          nami: [36, 51],
          luffy: [67, 51],
          sanji: [22, 75],
          usopp: [78, 85],
          moyle_c272_1000: [38, 85],
        },
        rooms: [
          [18, 18, "Bộ bánh răng"],
          [53, 16, "Máy phát điện"],
          [86, 16, "Dãy Jet Dial"],
          [52, 59, "Cầu bảo trì"],
          [19, 80, "Bàn dụng cụ"],
          [78, 82, "Kho linh kiện"],
        ],
        levels: [{
          name: "Ark Maxim · Khoang hàng",
          scene: true,
          dense: true,
          image: "assets/indoors/sky_hold_atlas.webp",
          residents: {
            enel: [45, 53],
            nami: [27, 64],
            luffy: [53, 75],
            sanji: [79, 73],
            usopp: [72, 51],
            moyle_c272_1000: [23, 77],
          },
          rooms: [
            [20, 23, "Kho thùng hàng"],
            [75, 21, "Dials dự phòng"],
            [52, 46, "Cầu thang"],
            [72, 77, "Bàn sửa đồ"],
            [87, 55, "Kho dây và buồm"],
          ],
        }],
      },
    },
    shandora_chamber: {
      0: {
        name: "Phòng văn tự cổ Shandora",
        note: "Robin và Yama thuộc thời điểm arc Skypiea. Kalgara và Noland thuộc hồi tưởng về Shandora 400 năm trước.",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_shandora_atlas.webp",
        residents: {
          robin: [51, 58],
          yama_c254_1582: [80, 51],
          kalgara_c286_733: [29, 55],
          mont_blanc_noland_c286_979: [41, 75],
        },
        rooms: [
          [24, 24, "Văn tự cổ trên tường"],
          [65, 24, "Rễ Giant Jack"],
          [75, 75, "Khu khai quật"],
          [14, 75, "Lối sang hành lang"],
        ],
      },
    },
    gan_fall_stable: {
      0: {
        name: "Chuồng của Pierre",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_stable_atlas.webp",
        residents: {
          gan_fall_c237_481: [40, 65],
          pierre_c237_1130: [57, 58],
          conis_c239_321: [31, 51],
          pagaya_c239_1099: [73, 66],
          su_c239_1422: [46, 81],
        },
        rooms: [
          [13, 62, "Yên cương"],
          [70, 51, "Máng nước"],
          [82, 20, "Gác chứa cỏ khô"],
          [52, 29, "Lối ra vườn bí"],
        ],
      },
    },
    lovely_street: {
      0: {
        name: "Cửa hàng Dial · Phố Lovely",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_lovely_atlas.webp",
        residents: {
          conis_c239_321: [83, 70],
          luffy: [38, 73],
          usopp: [78, 30],
          sanji: [44, 52],
          mckinley_c241_920: [76, 65],
          su_c239_1422: [90, 81],
        },
        rooms: [
          [88, 65, "Cửa ra phố"],
          [46, 32, "Kệ Dial"],
          [63, 69, "Quầy giới thiệu"],
          [59, 48, "Góc thử thiết bị"],
          [81, 19, "Bàn sửa Waver"],
        ],
      },
    },
    maxim_hangar: {
      0: {
        name: "Hang giấu Ark Maxim",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_hangar_atlas.webp",
        residents: {
          enel: [74, 33],
          nami: [46, 55],
          moyle_c272_1000: [23, 81],
        },
        rooms: [
          [12, 26, "Giàn giáo"],
          [87, 18, "Thân Ark Maxim"],
          [70, 39, "Cầu lên tàu"],
          [15, 74, "Dụng cụ đóng tàu"],
          [83, 81, "Lối ra hang"],
        ],
      },
    },
    sacrifice_altar: {
      0: {
        name: "Going Merry · Bên trong tàu",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_merry_atlas.webp",
        residents: {
          chopper: [78, 71],
          zoro: [36, 63],
          nami: [62, 42],
          robin: [53, 80],
          luffy: [28, 79],
          sanji: [21, 37],
          usopp: [68, 67],
          gan_fall_c237_481: [45, 43],
        },
        rooms: [
          [23, 23, "Gian bếp"],
          [76, 22, "Bàn hải đồ"],
          [49, 55, "Bàn ăn"],
          [83, 67, "Góc sơ cứu"],
          [18, 79, "Kho dây thừng"],
        ],
      },
    },
    heavens_gate: {
      0: {
        name: "Cổng Trời · Trạm kiểm soát",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_heaven_atlas.webp",
        residents: {
          luffy: [33, 63],
          nami: [55, 54],
          usopp: [42, 83],
          sanji: [71, 65],
          amazon_c238_28: [38, 42],
          zoro: [78, 48],
          robin: [24, 57],
          chopper: [63, 78],
        },
        rooms: [
          [8, 43, "Sông mây"],
          [37, 39, "Quầy kiểm tra"],
          [85, 24, "Lối lên vọng gác"],
          [22, 73, "Bến chờ"],
        ],
      },
    },
    ordeal_gate: {
      0: {
        name: "Cổng thử thách · Đường hầm",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_tunnel_atlas.webp",
        residents: {
          luffy: [40, 79],
          sanji: [63, 63],
          usopp: [77, 84],
          satori_c241_1321: [89, 49],
        },
        rooms: [
          [51, 23, "Bốn cửa thử thách"],
          [31, 74, "Thuyền Karasumaru"],
          [49, 49, "Sông mây"],
          [90, 43, "Lối tới rừng bóng"],
        ],
      },
    },
    upper_ruins: {
      0: {
        name: "Phế tích cổ tầng trên",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_ruin_upper_atlas.webp",
        residents: {
          zoro: [43, 51],
          wyper: [69, 43],
          ohm_c241_1080: [81, 37],
          gan_fall_c237_481: [45, 65],
          holy_c241_620: [63, 65],
          chopper: [24, 56],
          aisa_c249_15: [87, 70],
        },
        rooms: [
          [19, 24, "Bức tường cổ"],
          [59, 32, "Rễ cây"],
          [76, 29, "Bậc đá"],
          [54, 54, "Sân cổ"],
        ],
      },
    },
    ordeal_balls: {
      0: {
        name: "Thử thách Bóng · Rừng lạc lối",
        scene: true,
        dense: true,
        outdoor: true,
        image: "assets/submaps/submap_sky_balls_detail_atlas.webp",
        residents: {
          satori_c241_1321: [71, 51],
          luffy: [36, 64],
          sanji: [59, 58],
          usopp: [47, 77],
        },
        rooms: [
          [16, 41, "Lối vào"],
          [64, 39, "Bóng mây bất ngờ"],
          [48, 73, "Thuyền Karasumaru"],
          [84, 53, "Đường thoát"],
        ],
      },
    },
    ordeal_string: {
      0: {
        name: "Thử thách Dây · Mạng dây mây",
        scene: true,
        dense: true,
        outdoor: true,
        image: "assets/submaps/submap_sky_string_detail_atlas.webp",
        residents: {
          shura_c241_1376: [76, 25],
          gan_fall_c237_481: [27, 70],
          pierre_c237_1130: [25, 53],
          chopper: [17, 62],
          fuza_c241_469: [67, 19],
          genbo_c249_496: [22, 79],
          kamakiri_c249_735: [66, 76],
        },
        rooms: [
          [15, 37, "Lối vào"],
          [40, 39, "Dây mây"],
          [76, 20, "Bệ đá"],
          [50, 76, "Vực nước"],
        ],
      },
    },
    ordeal_swamp: {
      0: {
        name: "Thử thách Đầm lầy · Mây lún",
        scene: true,
        dense: true,
        outdoor: true,
        image: "assets/submaps/submap_sky_swamp_detail_atlas.webp",
        residents: {
          gedatsu_c241_494: [52, 55],
          chopper: [42, 72],
          skypiea_gedatsu_soldier: [69, 71],
        },
        rooms: [
          [24, 48, "Mây đầm lầy"],
          [43, 67, "Đá bước"],
          [61, 43, "Vùng đất cao"],
        ],
      },
    },
    ordeal_iron: {
      0: {
        name: "Thử thách Sắt · Đấu trường của Ohm",
        scene: true,
        dense: true,
        outdoor: true,
        image: "assets/submaps/submap_sky_iron_detail_atlas.webp",
        residents: {
          ohm_c241_1080: [70, 47],
          zoro: [49, 58],
          wyper: [61, 71],
          gan_fall_c237_481: [29, 50],
          holy_c241_620: [63, 42],
          chopper: [36, 69],
          aisa_c249_15: [76, 67],
        },
        rooms: [
          [16, 35, "Lưới mây sắt"],
          [51, 55, "Đấu trường"],
          [55, 25, "Đền cổ"],
          [76, 68, "Lối qua tàn tích"],
        ],
      },
    },
    gan_fall_home: {
      0: {
        name: "Nhà Gan Fall",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_gan_fall_cloud.webp",
        residents: {
          gan_fall_c237_481: [47, 67],
          pierre_c237_1130: [23, 56],
          conis_c239_321: [68, 51],
          pagaya_c239_1099: [58, 77],
          su_c239_1422: [34, 81],
        },
        rooms: [[7, 39, "Góc cất bí ngô"], [42, 23, "Mũ và thương của Gan Fall"], [84, 46, "Gian bếp"]],
      },
    },
    conis_house: {
      0: {
        name: "Nhà Conis và Pagaya",
        scene: true,
        dense: true,
        image: "assets/indoors/sky_conis_atlas.webp",
        residents: {
          conis_c239_321: [31, 53],
          pagaya_c239_1099: [39, 82],
          usopp: [59, 58],
          sanji: [73, 27],
          su_c239_1422: [44, 54],
          luffy: [25, 22],
          zoro: [49, 68],
          robin: [54, 26],
          chopper: [83, 77],
        },
        rooms: [[23, 45, "Góc đàn hạc của Conis"], [24, 15, "Phòng ngủ"], [83, 20, "Bếp dùng Dial"], [64, 49, "Phòng ăn"], [22, 77, "Bàn sửa Waver"], [72, 78, "Góc để đồ"]],
      },
    },
  };

  // Entrances on the regional maps use the first pin.
  Object.assign(PIN_INTERIORS, {
    wano_ringo: { 0: {
      name: "Ringo · Võ đường", image: "assets/indoors/wano_ringo_dojo_orange.webp", scene: true, dense: true,
      rooms: [[49, 57, "Sàn tập"], [24, 44, "Hiên nhìn ra tuyết"], [77, 31, "Gian cất đồ"]],
      residents: { shimotsuki_ushimaru_c953_1362: [51, 57], kawamatsu_c920_752: [40, 68], onimaru_c936_1091: [65, 68] },
    } },
    wano_hakumai: { 0: {
      name: "Hakumai · Xưởng gỗ Oyakodon", image: "assets/indoors/wano_hakumai_mill_orange.webp", scene: true, dense: true,
      rooms: [[51, 56, "Bàn gia công"], [24, 65, "Kho gỗ"], [77, 37, "Cửa bốc hàng"]],
      residents: { kawamatsu_c920_752: [43, 63], izou_c553_671: [57, 66], raizo_c817_1224: [69, 54] },
    } },
    wano_kibi: { 0: {
      name: "Kibi · Nhà nông", image: "assets/indoors/wano_kibi_house_orange.webp", scene: true, dense: true,
      rooms: [[52, 61, "Bếp và bàn ăn"], [23, 55, "Gian chứa gạo"], [75, 36, "Gian ngủ"]],
      residents: { denjiro_c919_364: [43, 65], kinemon: [58, 70], okiku: [70, 64], momonosuke: [49, 79] },
    } },
    totto_piepie: { 0: {
      name: "Sakkuri Town · Tiệm bánh pie", image: "assets/indoors/totto_piepie_bakery_orange.webp", scene: true, dense: true,
      rooms: [[48, 59, "Bàn làm bánh"], [24, 38, "Lò nướng"], [78, 45, "Kệ bánh"]],
      residents: { charlotte_compo_c864_217: [48, 64], charlotte_laurin_c864_242: [37, 73], charlotte_mobile_c862_251: [66, 69] },
    } },
  });

  // The positions of neighboring places are shared across a regional map.
  // Each point is [location ID, short label, x%, y%]. Local features only zoom.
  const SKY_REGIONS = {
    angel: [
      ["conis_house", "Nhà Conis", 18, 66],
      ["angel_beach", "Bãi biển Angel", 45, 69],
      ["lovely_street", "Phố Lovely", 34, 29],
      ["angel_dock", "Bến thuyền", 83, 56],
      ["angel_village", "Làng Mây", 77, 23],
    ],
    camp: [
      ["shandia_huts", "Làng Shandia", 50, 37],
      [null, "Tượng Kalgara", 26, 32],
      [null, "Cổng làng", 50, 77],
      [null, "Bến thuyền", 74, 82],
    ],
    sea: [
      ["sky_white_sea", "Biển Trắng", 20, 78],
      ["heavens_gate", "Cổng Trời", 16, 43],
      ["milky_road", "Sông mây", 50, 51],
      ["white_white_sea", "Biển Trắng Trắng", 86, 15],
      ["cloud_end", "Cloud End", 78, 66],
    ],
    vine: [
      ["giant_jack", "Giant Jack", 51, 43],
      ["ark_maxim", "Ark Maxim", 26, 17],
      ["golden_belfry", "Chuông Vàng", 77, 16],
      ["god_shrine", "Điện Enel", 80, 38],
      ["upper_ruins", "Phế tích trên mây", 18, 43],
    ],
    east: [
      ["upper_yard_land", "Rừng Upper Yard", 24, 42],
      ["sacrifice_altar", "Tế đàn", 72, 31],
      ["sky_camp", "Trại đêm", 50, 52],
      ["ordeal_gate", "Bốn thử thách", 61, 77],
    ],
    garden: [
      ["gan_fall_home", "Nhà Gan Fall", 28, 44],
      [null, "Vườn bí", 50, 63],
      ["gan_fall_stable", "Chuồng của Pierre", 65, 35],
      [null, "Cầu tàu", 67, 67],
      [null, "Giếng nước", 54, 49],
    ],
    ruins: [
      ["shandora_ruins", "Shandora", 48, 44],
      ["shandora_chamber", "Phòng văn tự cổ", 83, 49],
      [null, "Cầu đá", 21, 69],
      [null, "Rễ Giant Jack", 76, 24],
      ["maxim_hangar", "Hang Ark Maxim", 50, 77],
    ],
    trials: [
      ["ordeal_swamp", "Đầm lầy", 21, 53],
      ["ordeal_iron", "Sắt", 28, 30],
      ["ordeal_string", "Dây", 69, 26],
      ["ordeal_balls", "Bóng", 80, 52],
      ["ordeal_gate", "Lối vào", 51, 84],
    ],
  };

  // Map percentages measured on each regional illustration. Actors stay around
  // the relevant landmarks and paths as the location's cast grows.
  const SKY_CAST_SLOTS = {
    giant_jack: [[48, 49], [55, 60], [53, 37], [39, 58], [36, 69], [57, 72], [43, 38], [64, 54], [44, 78], [66, 70]],
    ark_maxim: [[25, 25], [19, 23], [33, 25], [21, 17], [28, 18], [34, 18]],
    angel_village: [[77, 33], [69, 39], [61, 45], [79, 55], [86, 47], [90, 36], [74, 63], [60, 28], [86, 26]],
    shandia_huts: [[51, 59], [40, 56], [62, 69], [63, 44], [36, 68], [73, 55], [52, 36]],
    shandora_ruins: [[48, 49], [39, 63], [58, 39], [34, 48], [64, 72], [69, 51], [29, 72], [76, 39]],
    golden_belfry: [[74, 22], [81, 23], [86, 31], [71, 31], [75, 16], [65, 36], [58, 46], [52, 33], [86, 45]],
    god_shrine: [[80, 35], [74, 45], [88, 45], [71, 55], [86, 56], [80, 49], [67, 62], [92, 62]],
    ordeal_gate: [[45, 82], [52, 79], [61, 82], [80, 54], [69, 31], [21, 55], [28, 31]],
    sacrifice_altar: [[72, 39], [64, 46], [80, 48], [67, 59], [58, 68], [84, 30], [77, 58], [87, 42], [54, 49], [90, 53], [49, 66], [68, 70], [58, 80]],
    gan_fall_home: [[29, 45], [22, 48], [35, 48], [43, 54], [32, 63]],
    gan_fall_stable: [[57, 45], [65, 36], [70, 44], [65, 51], [54, 53]],
    heavens_gate: [[13, 45], [25, 48], [20, 59], [29, 35], [16, 37], [39, 32], [37, 49], [29, 63]],
    upper_yard_land: [[24, 43], [31, 55], [40, 50], [20, 57], [42, 66], [37, 37], [15, 45], [33, 65], [24, 71], [50, 40], [47, 59], [29, 77]],
    sky_white_sea: [[28, 66], [22, 72], [16, 79], [20, 83], [30, 75], [36, 65], [44, 72], [34, 58], [20, 57], [42, 59]],
    milky_road: [[46, 52], [54, 43], [55, 56], [47, 65], [40, 49], [62, 38], [64, 56]],
    white_white_sea: [[85, 18], [72, 28], [92, 20], [78, 40], [61, 29], [54, 36], [69, 51], [83, 51], [89, 39], [62, 47]],
    angel_beach: [[43, 69], [35, 77], [48, 56], [52, 72], [61, 56], [37, 57], [66, 45], [30, 60], [57, 49], [45, 43], [31, 69]],
    conis_house: [[18, 67], [25, 72], [27, 58], [34, 61], [13, 75], [38, 71], [28, 79], [40, 59], [20, 54]],
    lovely_street: [[37, 32], [27, 36], [46, 29], [51, 42], [56, 37], [34, 44]],
    angel_dock: [[78, 56], [66, 46], [88, 58], [75, 46], [64, 39], [86, 47], [71, 64], [59, 52], [93, 51]],
    upper_ruins: [[16, 43], [24, 42], [12, 35], [32, 47], [20, 51], [27, 61], [36, 56], [38, 40]],
    shandora_chamber: [[81, 50], [73, 59], [68, 46], [86, 56]],
    maxim_hangar: [[53, 78], [44, 79], [59, 85]],
    sky_camp: [[51, 55], [45, 65], [59, 65], [40, 58], [48, 74], [64, 50], [57, 44], [67, 60], [36, 49]],
    cloud_end: [[77, 65], [82, 58], [68, 62], [87, 53], [62, 49], [90, 45], [58, 60], [72, 46], [68, 37], [84, 39], [64, 71], [76, 36]],
    ordeal_balls: [[80, 52], [73, 63], [82, 63], [67, 56]],
    ordeal_string: [[73, 27], [65, 38], [62, 30], [58, 45], [84, 33], [77, 43], [73, 52]],
    ordeal_swamp: [[21, 53], [27, 63], [15, 60]],
    ordeal_iron: [[29, 28], [24, 39], [34, 41], [18, 44], [35, 31], [40, 48], [21, 33]],
  };

  function skyProfile(building, exact) {
    const region = building.id === "ordeal_gate" ? "trials" :
      Object.keys(SKY_REGIONS).find(key => SKY_REGIONS[key].some(([id]) => id === building.id));
    const points = SKY_REGIONS[region];
    const submapImage = "assets/submaps/submap_sky_" + region + "_atlas.webp";
    const focus = points.findIndex(([id]) => id === building.id);
    const zones = points.map(([, , x, y]) => [(x - 8) / 8.4 + 0.5, (y - 12) / 7.8 + 0.5]);
    const slots = SKY_CAST_SLOTS[building.id];
    const positions = slots?.slice(0, building.cast.length).map(([x, y]) =>
      [(x - 8) / 8.4 + 0.5, (y - 12) / 7.8 + 0.5, focus]);
    return {
      region, focus, submapImage,
      image: submapImage,
      indoorTitle: building.name,
      atmosphere: building.village,
      summary: exact?.summary || building.desc,
      rooms: points.map(([, title]) => title),
      destinations: points.map(([id]) => id),
      zones,
      positions,
      artifacts: exact?.artifacts || [],
      events: exact?.events || "",
    };
  }

  // Local maps of the Ryugu Kingdom. Each pin leads to its own scene or to
  // another district. Coordinates are percentages of the illustrated map.
  const FISHMAN_MAPS = {
    ryugu_palace: {
      points: [[52,35,"Đại sảnh Long Cung"], [68,24,"Tháp Vỏ Cứng"], [39,40,"Kho báu hoàng gia"], [50,81,"Quảng trường Gyoncorde","gyoncorde_plaza"]],
      image: "assets/submaps/submap_ryugu_palace_atlas.webp",
    },
    noah_ark: {
      points: [[57,48,"Khoang tàu Noah"], [78,64,"Boong tàu"], [63,83,"Xích neo khổng lồ"], [18,84,"Khu Phố Người Cá","fishman_district"]],
      image: "assets/submaps/submap_noah_ark_atlas.webp",
    },
    coral_village: {
      points: [[25,43,"Mermaid Café"], [50,72,"Vịnh Nhân Ngư","mermaid_cove"], [83,48,"Quảng trường Gyoncorde","gyoncorde_plaza"], [61,30,"Thị trấn Kẹo","fishman_candy_factory"], [41,20,"Gyoverly Hills","gyoverly_hills"], [72,57,"John’s Candies Shop","johns_candies"]],
      image: "assets/submaps/submap_coral_village_atlas.webp",
    },
    sea_forest: {
      points: [[84,15,"Poneglyph và mộ Otohime"], [67,44,"Mộ Hoàng hậu Otohime"], [22,72,"Nghĩa địa tàu đắm"]],
      image: "assets/submaps/submap_sea_forest_atlas.webp",
    },
    gyoncorde_plaza: {
      points: [[50,46,"Sân chiến đấu Gyoncorde"], [37,30,"Khán đài"], [50,76,"Cổng quảng trường"]],
      actorPoints: [[43,48],[36,45],[30,50],[40,58],[35,54],[30,43],[42,39],[37,38],[44,60],[45,47],
        [58,48],[63,40],[65,53],[70,47],[58,58],[68,55],[60,38],[30,69],[49,86],[75,69],[38,72],[65,72],[55,89],[45,89]],
    },
    fishman_district: {
      points: [[25,41,"Võ đường Karate Người Cá"], [59,51,"Khu dân cư"], [80,15,"Tàu Noah","noah_ark"]],
    },
    mermaid_cove: {
      points: [[75,75,"Bãi cát và vịnh"], [24,26,"Nhà của các nàng tiên cá"], [82,23,"Đồi San Hô","coral_village"]],
    },
    fishman_candy_factory: {
      points: [[67,36,"Nhà máy sản xuất kẹo"], [29,48,"Phố cửa hàng"], [76,69,"Bến giao hàng"]],
    },
    gyoverly_hills: {
      points: [[36,27,"Dinh thự Pappag · cửa hàng Criminal"], [64,57,"Phố thương mại"], [11,56,"Trạm taxi bong bóng"], [68,85,"Đồi San Hô","coral_village"]],
    },
    johns_candies: {
      points: [[50,54,"Cửa hàng kẹo"], [50,71,"Quảng trường · hồi tưởng Otohime"], [18,57,"Đồi San Hô","coral_village"]],
    },
  };

  const fishmanScene = (name, file, rooms, residents, outdoor = false) => ({
    name, image: "assets/" + (outdoor ? "submaps/" : "indoors/") + file + ".webp",
    scene: true, dense: true, outdoor, rooms, residents,
  });
  const forestMemorial = fishmanScene("Rừng Biển · Poneglyph và mộ Otohime", "fishman_forest_memorial",
    [[26,32,"Poneglyph lời xin lỗi"], [84,24,"Mộ Otohime"], [50,63,"Lối đi giữa san hô"]],
    { robin:[34,66], jinbe:[45,71], shirahoshi:[69,69], luffy:[57,79], nami:[28,83], franky:[80,80], aladine_c620_19:[18,73], den_c616_363:[60,84], camie_c195_171:[47,84], hatchan_c69_577:[32,88] }, true);
  Object.assign(PIN_INTERIORS, {
    ryugu_palace: {
      0: fishmanScene("Long Cung Ryugu · Đại sảnh hoàng gia", "fishman_ryugu_hall_v2",
        [[58,28,"Ngai vua Neptune"], [37,66,"Sảnh tiếp khách"], [85,43,"Hành lang hoàng gia"]],
        { neptune_c611_1046:[50,44], fukaboshi_c609_461:[36,45], ryuboshi_c609_1285:[62,45], manboshi_c609_884:[74,46], minister_of_the_left_c612_938:[28,53], minister_of_the_right_c612_939:[82,51], zoro:[37,63], nami:[49,64], usopp:[61,64], brook:[70,76], hody:[49,78], dosun_c611_396:[59,78], jean_noueilles_c617_687:[38,78], otohime_c621_1095:[50,44], donquixote_mjosgard_c625_390:[37,63], shirahoshi:[62,45] }),
      1: fishmanScene("Tháp Vỏ Cứng · Phòng của Shirahoshi", "fishman_hard_shell",
        [[73,33,"Giường vỏ sò"], [22,25,"Cửa thép bảo vệ"], [22,60,"Góc dùng bữa"]],
        { shirahoshi:[68,51], luffy:[49,73], megalo_c605_923:[48,58] }),
      2: fishmanScene("Long Cung Ryugu · Kho báu Tamatebako", "fishman_treasury",
        [[82,43,"Rương Tamatebako"], [12,51,"Kho hoàng gia"], [53,75,"Lối đi trong kho"]],
        { neptune_c611_1046:[47,65], nami:[35,77], robin:[61,82], minister_of_the_left_c612_938:[72,73], minister_of_the_right_c612_939:[24,82] }),
    },
    noah_ark: {
      0: fishmanScene("Tàu Noah · Khoang và boong bên trong", "fishman_noah_hold",
        [[25,56,"Khoang hàng"], [79,77,"Kho xích neo"], [57,57,"Boong bên trong"]],
        { vander_decken_ix_c606_1538:[53,67], hody:[65,50], luffy:[40,78], fukaboshi_c609_461:[77,36], ryuboshi_c609_1285:[67,43], manboshi_c609_884:[48,60] }),
    },
    coral_village: {
      0: fishmanScene("Mermaid Café · Quán của Madame Shyarly", "fishman_mermaid_cafe",
        [[25,34,"Quầy phục vụ"], [89,72,"Góc tiên tri"], [51,61,"Sảnh khách"]],
        { shyarly_c610_1377:[81,85], camie_c195_171:[32,48], pappag_c195_1109:[46,64], ishilly_c608_662:[66,52], seira_c608_1335:[24,49], kairen_c608_726:[39,59], hiramera_c608_605:[74,53], mero_c608_924:[57,64], lulis_c608_869:[33,70], fillonce_c608_441:[51,72], adele_c608_5:[40,44], sora_c608_1393:[70,85] }),
    },
    sea_forest: { 0: forestMemorial, 1: forestMemorial },
    fishman_district: {
      0: fishmanScene("Khu Người Cá · Võ đường Karate", "fishman_dojo",
        [[48,55,"Sàn luyện võ"], [22,44,"Dụng cụ tập luyện"], [73,37,"Cửa võ đường"]],
        { jinbe:[46,62], hody:[65,70], fisher_tiger_c521_444:[29,72], arlong:[42,73], hatchan_c69_577:[75,76], aladine_c620_19:[23,72], kuroobi_c69_827:[56,75], chew_c69_288:[66,64], kadar_c622_722:[35,64], koala_c622_786:[45,76] }),
    },
    fishman_candy_factory: {
      0: fishmanScene("Nhà máy kẹo · Xưởng sản xuất", "fishman_candy_workshop",
        [[37,27,"Nồi nấu kẹo"], [80,53,"Máy đóng gói"], [50,70,"Sàn đóng hàng"]]),
    },
    gyoverly_hills: {
      0: fishmanScene("Dinh thự Pappag · Cửa hàng Criminal", "fishman_criminal_boutique",
        [[46,54,"Khu trưng bày"], [85,43,"Quầy thanh toán"], [82,25,"Khu thử đồ"]],
        { pappag_c195_1109:[79,64], nami:[49,64], camie_c195_171:[44,76], luffy:[69,75], usopp:[39,76], brook:[27,72] }),
    },
    johns_candies: {
      0: fishmanScene("John’s Candies Shop · Nội thất minh họa", "fishman_johns_candies_shop",
        [[70,38,"Quầy bánh kẹo"], [54,64,"Lối đi"], [92,33,"Kho hàng"]], {}),
    },
  });
  PIN_INTERIORS.ryugu_palace[0].levels = [
    fishmanScene("Tiệc mừng chiến thắng · Long Cung", "fishman_ryugu_hall_v2",
      [[30,48,"Khu biểu diễn"], [50,25,"Sảnh hoàng gia"], [66,70,"Sảnh tiệc"]],
      { maria_napole_c649_894:[26,52], blakey_c649_118:[37,45], miles_c649_932:[37,56], brook:[48,56], camie_c195_171:[48,69], ishilly_c608_662:[70,77], seira_c608_1335:[60,77], kairen_c608_726:[77,65], hiramera_c608_605:[73,46], mero_c608_924:[63,45], luffy:[38,77], neptune_c611_1046:[50,44], nami:[59,60], usopp:[73,57] }),
  ];
  PIN_INTERIORS.coral_village[0].levels = [
    fishmanScene("Mermaid Café · Sanji hồi phục", "fishman_mermaid_cafe",
      [[25,34,"Quầy phục vụ"], [89,72,"Góc nghỉ của Sanji"], [51,61,"Sảnh khách"]],
      { sanji:[70,85], chopper:[79,82], splash_c610_1405:[47,66], splatter_c610_1406:[58,65], luffy:[38,59], camie_c195_171:[30,48], shyarly_c610_1377:[81,86], nami:[30,70], hatchan_c69_577:[67,52] }),
  ];

  function fishmanProfile(building, exact) {
    const config = FISHMAN_MAPS[building.id];
    const submapImage = config.image || building.map;
    const floor = PIN_INTERIORS[building.id]?.[0];
    return {
      region: "fishman", focus: 0,
      image: floor?.image || submapImage, submapImage,
      indoorTitle: floor?.name || building.name,
      atmosphere: building.village,
      summary: exact?.summary || building.desc,
      rooms: config.points.map(([, , title]) => title),
      zones: config.points.map(([x, y]) => [(x - 8) / 8.4 + 0.5, (y - 12) / 7.8 + 0.5]),
      positions: config.actorPoints && building.cast.map((_, i) => {
        const point = config.actorPoints[i];
        return point ? [(point[0] - 8) / 8.4 + 0.5, (point[1] - 12) / 7.8 + 0.5, 0] : null;
      }),
      laterPositions: building.laterCast?.map(() => null),
      laterCostumes: building.id === "fishman_district"
        ? { koala_c622_786: "assets/fullbody/fishman_koala_child.png" } : undefined,
      destinations: config.points.map(([, , , target], i) => target || (i === 0 ? building.id : null)),
      artifacts: exact?.artifacts || [],
      events: exact?.events || "",
    };
  }

  // Elbaph locations are linked across the three levels. The small Yggdrasil
  // inside Road's model is separate from the real Treasure Tree Adam.
  const ELBAF_MAPS = {
    yggdrasil_tree: {
      points: [[26,48,"Bảo Thụ Adam · bích họa cổ"], [70,54,"Dương Giới · Trường Hải Tượng","walrus_school"], [15,78,"Minh Giới · nơi giam Loki","loki_chains"], [64,22,"Đường lên Thiên Giới"]],
      artifacts: ["Bức bích họa cổ trên vỏ Bảo Thụ Adam"],
      events: "Franky và Ripley tìm thấy bức bích họa cổ trên cây trong chương 1138.",
    },
    aurust_castle: {
      points: [[76,36,"Lâu đài Aurust · đại sảnh"], [55,66,"Sân hoàng gia"], [27,53,"Làng Phía Tây","western_village_b"]],
      artifacts: ["Ngai vàng của vua Harald", "Vòng triệu hồi Abyss"],
      events: "Shamrock và Gunko xuất hiện trong lâu đài; Luffy và Zoro gặp Gaban khi tìm chìa khóa xiềng xích Loki.",
    },
    owl_library: {
      points: [[63,38,"Thư Viện Cú · phòng đọc"], [68,63,"Sân vận chuyển sách"], [37,40,"Trường Hải Tượng","walrus_school"]],
      artifacts: ["Sách được cứu khỏi Ohara", "Thánh thư Harley"],
      events: "Saul giới thiệu thư viện và cuốn Harley cho Robin; Biblo dùng năng lực Iku Iku no Mi phóng to sách.",
    },
    walrus_school: {
      points: [[58,37,"Trường Hải Tượng · phòng học"], [49,55,"Sân chơi và xích đu"], [34,80,"Cầu đến Thư Viện Cú","owl_library"]],
      events: "Trường được Saul thành lập theo mong muốn hòa bình của Harald. Kỵ Sĩ Thánh nhắm vào các học sinh.",
    },
    sheeps_house: {
      points: [[57,39,"Sheep’s House · nhà trẻ"], [64,58,"Vườn và sân chơi"], [49,69,"Cổng về Làng Phía Tây","western_village_b"]],
      events: "Hồi tưởng chương 866–868: Carmel nuôi Linlin lúc nhỏ tại Elbaph. Căn nhà đã rời đảo sau biến cố; bố cục minh họa.",
    },
    western_village_b: {
      points: [[59,40,"Nhà dài Viking · đại tiệc"], [86,41,"Làng nấu rượu"], [24,68,"Sheep’s House · hồi tưởng","sheeps_house"], [23,20,"Lâu đài Aurust","aurust_castle"]],
      events: "Các chiến binh khổng lồ tổ chức tiệc chào mừng băng Mũ Rơm và cảm ơn những ân tình trong quá khứ.",
    },
    land_of_gods: {
      points: [[87,17,"Đền Thần Mặt Trời · phòng mô hình"], [22,27,"Bigstein Castle"], [58,49,"Yggdrasil trong mô hình","land_of_gods_yggdrasil"], [52,84,"Lối ra Minh Giới","loki_chains"]],
      events: "Road nhốt sáu thành viên Mũ Rơm trong một mô hình vương quốc. Khi hiểu bản chất nơi này, họ tìm cách thoát khỏi lâu đài.",
    },
    land_of_gods_yggdrasil: {
      points: [[62,40,"Yggdrasil · cây thật trong mô hình"], [40,63,"Phố khối ghép"], [76,67,"Đền Thần Mặt Trời","land_of_gods"]],
      events: "Cư dân của mô hình lo sợ cây thiêng bốc cháy. Yggdrasil ở đây là cây trong mô hình, mô phỏng Bảo Thụ Adam.",
    },
    loki_chains: {
      points: [[54,39,"Nơi xiềng xích Loki"], [33,64,"Rừng tuyết Minh Giới"], [70,83,"Lối đến Land of Gods","land_of_gods"]],
      artifacts: ["Xiềng xích Đá Biển", "Búa Ragnir"],
      events: "Luffy gặp Loki ở Minh Giới. Shamrock và Gunko cũng đến đây để tìm cách chiêu mộ Loki.",
    },
  };
  const elbafRoom = (name, file, rooms, residents, outdoor = false) => ({
    name, image: `assets/${outdoor ? "submaps" : "indoors"}/${file}.webp`,
    scene: true, dense: true, outdoor, rooms, residents,
  });
  Object.assign(PIN_INTERIORS, {
    aurust_castle: { 0: elbafRoom("Aurust · Đại sảnh hoàng gia", "elbaf_aurust_hall",
      [[51,25,"Ngai vàng"], [52,52,"Vòng Abyss"], [40,76,"Lối đi đại sảnh"]],
      { luffy:[31,66], zoro:[43,72], nami:[29,80], road_c898_1256:[71,75], gaban:[54,44], shamrock:[63,53], gunko:[73,53], killingham:[65,66], shepherd_sommers_c1140_1354:[80,67], imu:[51,42], harald_c1136_570:[51,42], loki:[65,66], jarul:[35,67] }) },
    owl_library: { 0: elbafRoom("Owl Library · Sảnh sách Ohara", "elbaf_owl_library",
      [[60,37,"Sách Harley"], [30,58,"Kho sách Ohara"], [49,80,"Lối đọc sách"]],
      { saul:[48,57], robin:[53,72], biblo_c1134_101:[60,43], ange_c1131_33:[36,58], nami:[33,74], chopper:[42,82], bonney:[51,82], lilith_c1061_852:[64,72], franky:[72,80], brook:[74,59], usopp:[62,82] }) },
    walrus_school: { 0: elbafRoom("Walrus School · Phòng học của Ange và Ripley", "elbaf_walrus_classroom",
      [[50,23,"Bảng và bàn giáo viên"], [27,48,"Khu bàn học"], [50,74,"Lối đi lớp học"]],
      { ripley_c1134_1252:[45,38], ange_c1131_33:[53,38], kiba_c1142_762:[68,38], blade_c1142_117:[34,38], ronja_c1134_1269:[32,54], bjorn_c1118_113:[42,55], skaldi_c1134_1382:[58,55], emil_c1134_420:[68,55], ylva_c1134_1593:[29,65], aegir_c1134_6:[40,65], bent_c1134_97:[52,65], mag_c1134_874:[65,65], olav_c1134_1086:[73,65], karin_c1134_743:[28,77], johanna_c1135_704:[40,77], axel_c1134_54:[52,77], gustav_c1134_543:[65,77], wolf_c1142_1578:[73,77], alvar_c1142_25:[53,87] }) },
    sheeps_house: { 0: elbafRoom("Sheep’s House · Trại trẻ Carmel (Hồi tưởng)", "elbaf_sheeps_house",
      [[25,35,"Khu giường ngủ"], [78,43,"Bếp và kho đồ"], [51,47,"Không gian sinh hoạt"]],
      { carmel_c866_182:[59,35], big_mom:[41,57] }) },
    western_village_b: { 0: elbafRoom("Làng Phía Tây · Nhà dài đại tiệc", "elbaf_viking_hall",
      [[23,43,"Bàn tiệc chiến binh"], [50,27,"Lò sưởi"], [70,65,"Bàn tiệc Mũ Rơm"]]) },
    land_of_gods: { 0: elbafRoom("Land of Gods · Đền của Road và mô hình khổng lồ", "elbaf_land_of_gods_temple",
      [[82,34,"Mô hình đất nước"], [23,24,"Khu vực sinh vật canh giữ"], [62,23,"Cửa thoát khỏi đền"]],
      { road_c898_1256:[67,56], luffy:[57,65], nami:[48,75], zoro:[57,76], usopp:[40,83], sanji:[68,76], chopper:[45,68], hilmungardr_c1128_597:[77,42], muginn_c1128_1018:[82,62] }) },
    loki_chains: { 0: elbafRoom("Minh Giới · Khoảng đất giam Loki dưới Bảo Thụ Adam", "submap_loki_chains_detail_style",
      [[45,31,"Rễ cây và xiềng xích"], [82,34,"Búa Ragnir"], [49,65,"Khoảng đất tuyết"]],
      { loki:[50,47], luffy:[45,67], shamrock:[32,60], gunko:[24,69], zoro:[58,74], sanji:[69,77], ragnir_c1130_1221:[69,51], hajrudin_c706_551:[37,82], goldberg_c899_526:[51,84], stansen_c500_1411:[62,84], road_c898_1256:[75,84], gerd_c866_501:[26,83] }, true) },
  });

  function elbafProfile(building) {
    const config = ELBAF_MAPS[building.id];
    const submapImage = building.map || SUBMAP_BY_ID[building.id];
    const floor = PIN_INTERIORS[building.id]?.[0];
    return {
      region: "elbaf", focus: 0, submapImage,
      image: floor?.image || submapImage,
      indoorTitle: floor?.name || building.name,
      atmosphere: building.village, summary: building.desc,
      rooms: config.points.map(([, , title]) => title),
      zones: config.points.map(([x, y]) => [(x - 8) / 8.4 + 0.5, (y - 12) / 7.8 + 0.5]),
      destinations: config.points.map(([, , , target], i) => target || (i === 0 ? building.id : null)),
      laterPositions: building.laterCast?.map(() => null),
      laterCostumes: building.id === "sheeps_house"
        ? { big_mom: "assets/fullbody/elbaf_child_linlin.png", jarul: "assets/fullbody/elbaf_jarul_past.png" }
        : building.id === "aurust_castle" ? { jarul: "assets/fullbody/elbaf_jarul_past.png" } : undefined,
      artifacts: config.artifacts || [], events: config.events || "",
    };
  }


  const THRILLER_ROOMS = {
  "ryuma_tower": [],
  "mast_castle": [
    [
      "Đại sảnh Moria",
      "tb_moria_hall"
    ],
    [
      "Nhà nguyện Absalom",
      "tb_wedding_chapel"
    ],
    [
      "Hầm đông lạnh Oars",
      "tb_oars_freezer"
    ]
  ],
  "perona_garden": [],
  "graveyard_huts": [],
  "dead_forest": [],
  "thriller_mansion": [
    [
      "Phòng ăn và hành lang",
      "tb_mansion_hall"
    ]
  ],
  "hogback_lab": [
    [
      "Phòng nghiên cứu Hogback",
      "tb_hogback_lab"
    ]
  ],
  "perona_room": [
    [
      "Phòng ngủ Perona",
      "tb_perona_bedroom"
    ]
  ],
  "tb_escape_ship": [],
  "tb_former_ship": []
};
  const THRILLER_LINKS = {
  "ryuma_tower": ["hogback_lab", "thriller_mansion"],
  "mast_castle": [
    "thriller_mansion",
    "perona_garden",
    "perona_room"
  ],
  "thriller_mansion": [
    "hogback_lab",
    "dead_forest"
  ],
  "hogback_lab": [
    "thriller_mansion"
  ],
  "perona_garden": [
    "perona_room",
    "mast_castle"
  ],
  "perona_room": [
    "perona_garden"
  ],
  "graveyard_huts": [
    "dead_forest"
  ],
  "dead_forest": [
    "graveyard_huts",
    "thriller_mansion"
  ],
  "tb_escape_ship": [
    "mast_castle"
  ],
  "tb_former_ship": []
};
  for (const [id, rooms] of Object.entries(THRILLER_ROOMS)) {
    PIN_INTERIORS[id] = Object.fromEntries(rooms.map(([name, file], i) => [i, {
      name, image: "assets/indoors/" + file + ".webp", scene: true, dense: true,
      rooms: [[49,72,"Lối đi"], [30,60,"Cánh trái"], [70,60,"Cánh phải"]],
    }]));
  }
  const thrillerFloorCast = {
    tb_moria_hall: ["moria", "luffy", "sanji", "zoro", "perona", "absalom_c444_2", "hogback_c446_616"],
    tb_wedding_chapel: ["absalom_c444_2", "nami", "sanji"],
    tb_oars_freezer: ["moria", "oars_c456_1077", "hogback_c446_616"],
    tb_mansion_hall: ["hogback_c446_616", "victoria_cindry_c468_1544", "nami", "usopp", "chopper", "hildon_c444_596"],
    tb_hogback_lab: ["hogback_c446_616", "victoria_cindry_c468_1544", "chopper", "robin", "brook"],
    tb_perona_bedroom: ["perona", "kumashi_c449_820", "usopp", "nami"],
  };
  const thrillerFloorPositions = {
    tb_moria_hall: {
      moria: [50, 44], luffy: [35, 64], sanji: [65, 64], zoro: [39, 78],
      perona: [61, 78], absalom_c444_2: [22, 57], hogback_c446_616: [78, 57],
    },
    tb_wedding_chapel: { absalom_c444_2: [37, 61], nami: [50, 80], sanji: [63, 61] },
    tb_oars_freezer: { moria: [34, 68], oars_c456_1077: [51, 81], hogback_c446_616: [68, 68] },
    tb_mansion_hall: {
      hogback_c446_616: [25, 64], victoria_cindry_c468_1544: [38, 71], nami: [59, 69],
      usopp: [76, 59], chopper: [35, 48], hildon_c444_596: [80, 77],
    },
    tb_hogback_lab: {
      hogback_c446_616: [36, 72], victoria_cindry_c468_1544: [57, 73], chopper: [31, 61],
      robin: [70, 60], brook: [50, 83],
    },
    tb_perona_bedroom: { perona: [68, 57], kumashi_c449_820: [77, 71], usopp: [35, 70], nami: [43, 53] },
  };
  for (const [id, floors] of Object.entries(THRILLER_ROOMS)) {
    for (const [index, [, file]] of floors.entries()) {
      const floor = PIN_INTERIORS[id][index];
      const assigned = thrillerFloorPositions[file] || {};
      floor.residents = Object.fromEntries(thrillerFloorCast[file].map((key, i) => [
        key, assigned[key] || [30 + (i % 4) * 13, 61 + Math.floor(i / 4) * 15],
      ]));
    }
  }
  for (const [id, keys] of Object.entries({
    mast_castle: ["gyoro_c449_546", "nin_c449_1057", "bao_c449_70", "tb_zombie_gill_bastar", "tb_zombie_ganzui"],
    thriller_mansion: ["buhichuck_c446_159", "rug_bear_c446_1281", "wall_zombie_c452_1559", "jack_in_the_box_c448_675"],
    hogback_lab: ["jigoro_c452_699", "inuppe_c451_656"],
  })) {
    const floor = PIN_INTERIORS[id][0];
    const positions = id === "mast_castle"
      ? [[20, 63], [32, 80], [67, 80], [81, 59], [50, 86]]
      : id === "thriller_mansion"
        ? [[19, 55], [48, 71], [80, 55], [80, 79]]
        : [[23, 62], [77, 66]];
    for (const [index, key] of keys.entries()) floor.residents[key] = positions[index];
  }
  function thrillerProfile(building) {
    const rooms = THRILLER_ROOMS[building.id];
    const titles = rooms.map(([title]) => title);
    const targets = rooms.map(() => building.id);
    if (!rooms.length) { titles.push(building.name); targets.push(building.id); }
    const arc = window.ONEPIECE_ARCS.find(a => a.id === "thriller_bark");
    for (const id of THRILLER_LINKS[building.id]) {
      titles.push(arc.locations.find(p => p.id === id).name);
      targets.push(id);
    }
    if (!titles.length) { titles.push("Boong tàu · Hồi tưởng"); targets.push(building.id); }
    return { region:"thriller_bark", focus:0, submapImage:building.map,
      image:PIN_INTERIORS[building.id]?.[0]?.image || building.map,
      indoorTitle:building.name, atmosphere:building.village, summary:building.desc,
      rooms:titles, destinations:targets,
      zones:titles.map((_,i) => {
        const [x,y] = (building.id === "mast_castle" ? [[50,51],[80,53],[72,84],[21,67],[84,31],[85,41]] : [[50,55],[28,70],[73,72],[48,85]])[i % (building.id === "mast_castle" ? 6 : 4)];
        return [0.5 + (x-8)/8.4, 0.5 + (y-12)/7.8];
      }),
      artifacts:[], events:building.desc };
  }

  function getIndoorProfile(building, arc) {
    if (arc?.id === "thriller_bark" && THRILLER_ROOMS[building.id]) return thrillerProfile(building);
    if (!building) return null;
    const submapImage = building.map || SUBMAP_BY_ID[building.id];
    const exact = BY_BUILDING_ID[building.id];
    if (arc?.id === "skypiea") return skyProfile(building, exact);
    if (arc?.id === "fishman_island" && FISHMAN_MAPS[building.id]) return fishmanProfile(building, exact);
    if (arc?.id === "elbaf" && ELBAF_MAPS[building.id]) return elbafProfile(building);
    const indoorImage = BULK_INDOORS[building.id];
    const costumes = building.id === "dadan_hut" ? {
      ace: "assets/fullbody/child_ace.png",
      sabo: "assets/fullbody/child_sabo.png",
      luffy: "assets/fullbody/child_luffy.png",
    } : null;
    const outdoorPositions = building.mapPositions || ATLAS_CHARACTER_POSITIONS[building.id];
    const positions = outdoorPositions
      ? outdoorPositions.map(([x, y, room]) => [0.5 + (x - 8) / 8.4, 0.5 + (y - 12) / 7.8, room])
      : exact?.positions || CAST_POSITIONS[building.id];
    const completePositions = positions
      ? building.cast.map((_, index) => positions[index] || null)
      : undefined;
    const outdoorPoints = building.mapZones || ATLAS_OUTDOOR_ZONES[building.id];
    const outdoorLayout = outdoorPoints ? {
      rooms: outdoorPoints.map(([, , title]) => title),
      zones: outdoorPoints.map(([x, y]) => [0.5 + (x - 8) / 8.4, 0.5 + (y - 12) / 7.8]),
      positions: outdoorPositions ? completePositions : undefined,
      laterPositions: building.laterCast?.map(() => null),
      indoorEntrance: ATLAS_INDOOR_ENTRANCES.has(building.id) ? 0 : undefined,
    } : {};
    if (exact) return {
      costumes, ...exact,
      image: indoorImage || exact.image || submapImage,
      submapImage, positions: completePositions,
      ...outdoorLayout,
    };

    const points = LANDMARK_ZONES[building.id] || [];
    return {
      image: indoorImage || submapImage, submapImage, costumes,
      indoorTitle: building.name,
      atmosphere: building.village || arc?.nameVi,
      summary: building.desc,
      positions: completePositions,
      rooms: points.map(([, , title]) => title),
      // Inverse of the indoor canvas projection.
      zones: points.map(([x, y]) => [0.5 + (x - 8) / 8.4, 0.5 + (y - 12) / 7.8]),
      artifacts: [],
      events: arc?.summary || building.desc,
      ...outdoorLayout,
    };
  }

  return { BY_BUILDING_ID, PIN_INTERIORS, getIndoorProfile };
})();
