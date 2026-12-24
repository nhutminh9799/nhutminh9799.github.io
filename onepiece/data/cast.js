// Resolve artwork once for the directory, map, indoor views and character profiles.
(() => {
  const characters = window.ONEPIECE_CHARACTERS;
  const art = window.CAST_ART;
  const byId = new Map(characters.map(c => [c.key, c]));
  // Earlier substring matching assigned Wallace to Ace's islands, Kumashi to
  // Kuma's, etc. Limit these records to their own arc before adding scene links.
  const unrelatedMatches = new Set([
    "wallace_c552_1560", "spacey_c433_1396", "kakunoshin_c926_732", "ikkaku_c810_647",
    "kakukaku_c334_731", "rokkaku_c4_1266", "mashikaku_c98_904", "kumashi_c449_820",
    "kumadori_c375_815", "akumai_c129_18", "negikuma_maria_c133_1042", "kumadori_yamanbako_c1_816",
    "hikkomitsukumai_c951_594", "kumaguchi_ichiro_c1_819", "kumagoro_c929_818", "kumae_c1_817",
    "dragon_number_thirteen_c655_400", "dragon_number_twenty_one_c675_401", "himuro_c951_598",
    "pellini_c711_1122", "trafalgar_lami_c762_1490",
  ]);
  for (const c of characters) {
    if (unrelatedMatches.has(c.key)) c.arcs = [c.debutArc];
    if (c.key === "stelly_goa") c.arcs = ["romance_dawn", "levely"];
    const file = art[c.key];
    if (file?.startsWith("fullbody/") && c.png.includes("/archetypes/")) {
      c.png = "assets/" + file;
      for (const stage of c.evolutions) {
        if (stage.png.includes("/archetypes/")) stage.png = c.png;
      }
    } else if (file && c.png.includes("/archetypes/")) {
      c.portrait = "assets/" + file;
    }
    c.fullBody = !c.png.includes("/archetypes/");
    if (c.key.startsWith("px_iii_")) {
      // The fifty numbered Mark III units share a single model.
      Object.assign(c, {
        debutArc: "egghead", arcs: ["egghead"], debutLabel: "Egghead",
        faction: "marine", factionVi: "Hải Quân & Chính Phủ",
        homePlace: "Đảo Egghead", epithet: "Pacifista Mark III",
        bio: "Cyborg thuộc thế hệ Pacifista Mark III trên đảo Egghead.",
        png: "assets/fullbody/pacifista.png", bounty: "—", fullBody: false,
      });
      Object.assign(c.evolutions[0], {
        arc: "Egghead", png: c.png, stage: c.epithet, power: c.epithet, desc: c.bio, bounty: "—",
      });
    }
  }
  // Alternate database spellings refer to the same person.
  const aliases = {
    nerona_imu_c906_1049: "imu", kouzuki_oden_c920_806: "oden",
    kouzuki_hiyori_c909_804: "hiyori", kouzuki_momonosuke_c684_805: "momonosuke",
    kozuki_toki: "kouzuki_toki_c919_808", sicilian_zou: "shishilian_c808_1373",
    shimotsuki_yasuie: "shimotsuki_yasuie_c929_1363", t_bone_marine: "t_bone_c365_1435",
    shimotsuki_koushirou_c5_1358: "koshiro_shimotsuki",
    sterry_c586_1414: "stelly_goa", hyougoro_c926_635: "hyogoro_wano",
    holdem_wano: "holed_em_c915_619", kurozumi_semimaru: "kurozumi_semimaru_c965_833",
  };
  for (const [key, main] of Object.entries(aliases)) {
    const c = byId.get(key);
    if (!c || c.fullBody || !byId.get(main)?.fullBody) continue;
    c.png = byId.get(main).png;
    c.fullBody = true;
    delete c.portrait;
    for (const stage of c.evolutions) stage.png = c.png;
  }
  const earlyLooks = {
    luffy: ["Luffy lúc nhỏ", "Làng Foosha", "Luffy rất muốn ra khơi cùng Shanks. Cậu thường ghé quán của Makino để nghe băng Tóc Đỏ kể chuyện."],
    shanks: ["Shanks ở Foosha", "Quán Partys Bar", "Shanks và các thuyền viên thường ghé quán của Makino trong thời gian ở làng Foosha."],
    zoro: ["Zoro lúc nhỏ", "Võ đường Shimotsuki", "Zoro tập kiếm cùng Kuina. Cả hai hứa một ngày sẽ trở thành kiếm sĩ giỏi nhất thế giới."],
    ace: ["Ace lúc nhỏ", "Núi Colubo", "Ace sống cùng gia đình Dadan và kết nghĩa anh em với Sabo và Luffy."],
    sabo: ["Sabo lúc nhỏ", "Vương quốc Goa", "Sabo cất giấu kho báu cùng Ace và mơ được ra khơi."],
    koby: ["Koby ở Shells Town", "Shells Town", "Koby cùng Luffy tới căn cứ Hải quân 153 để theo đuổi ước mơ gia nhập Hải quân."],
  };
  for (const [key, [label, home, desc]] of Object.entries(earlyLooks)) {
    const file = key === "shanks" ? "young_shanks" : "child_" + key;
    byId.get(key).earlyLook = { label, home, desc, png: "assets/fullbody/" + file + ".png" };
  }
  const profiles = {
    makino_s_child_c614_882: ["Con của Makino", "Em bé xuất hiện cùng Makino ở làng Foosha sau hai năm.", "ally"],
    makino_c1_881: ["Chủ quán Partys Bar", "Makino chăm sóc Luffy từ thuở nhỏ và thường đón băng Tóc Đỏ tại quán.", "ally"],
    woop_slap_c1_1579: ["Trưởng làng Foosha", "Woop Slap lo lắng khi Luffy quyết tâm trở thành hải tặc.", "ally"],
    higuma_c1_592: ["Thủ lĩnh sơn tặc", "Higuma gây chuyện với Shanks ở quán rượu rồi bắt cóc Luffy.", "villain"],
    benn_beckman_c1_96: ["Thuyền phó", "Cánh tay phải của Shanks trong băng Tóc Đỏ."],
    lucky_roux_c1_867: ["Đầu bếp", "Thành viên băng Tóc Đỏ thường xuất hiện với một miếng thịt trên tay."],
    yasopp_c1_1590: ["Xạ thủ", "Cha của Usopp và là xạ thủ của băng Tóc Đỏ."],
    hongo_c1_622: ["Bác sĩ", "Bác sĩ trên tàu Red Force."],
    limejuice_c1_854: ["Thành viên băng Tóc Đỏ", "Cùng Shanks đi biển trên tàu Red Force."],
    bonk_punch_c1_138: ["Nhạc công", "Bạn đồng hành của Monster trong băng Tóc Đỏ."],
    monster_c1_977: ["Bạn đồng hành của Bonk Punch", "Chú khỉ đồng hành cùng các nhạc công của băng Tóc Đỏ."],
  };
  for (const [key, [role, bio, faction = "yonko"]] of Object.entries(profiles)) {
    const c = byId.get(key);
    const home = faction === "yonko" ? "Tàu Red Force · Partys Bar, làng Foosha"
      : key.startsWith("makino_") ? "Partys Bar · Làng Foosha"
      : faction === "ally" ? "Nhà trưởng làng · Làng Foosha" : "Vùng núi gần làng Foosha";
    Object.assign(c, {
      epithet: role, bio, faction, homePlace: home,
      factionVi: { ally: "Dân làng Foosha", villain: "Sơn tặc", yonko: "Băng Tóc Đỏ" }[faction],
      bounty: faction === "villain" ? "8.000.000 Belly" : "—",
    });
    Object.assign(c.evolutions[0], { stage: "Làng Foosha", arc: "Foosha", desc: bio, power: role, bounty: c.bounty });
    if (key === "makino_s_child_c614_882") {
      c.debutLabel = "Chap 614 · Làng Foosha";
      c.evolutions[0].stage = "Sau hai năm";
    }
  }

  const skyProfiles = {
    raki_c249_1225: ["Chiến binh Shandia", "Raki chiến đấu để giành lại quê hương trên Upper Yard. Cô yêu thương Aisa như em gái.", "Súng trường và khiên tay"],
    aisa_c249_15: ["Cô bé của làng Shandia", "Aisa có thể cảm nhận sự hiện diện của người khác từ khi còn nhỏ.", "Mantra bẩm sinh"],
    satori_c241_1321: ["Thần quan Satori", "Satori trấn giữ Rừng Lạc Lối. Ông dùng Mantra để đoán đòn và giấu bẫy trong những quả cầu mây.", "Thử thách Bóng · Impact Dial"],
    shura_c241_1376: ["Thần quan Shura", "Shura giăng những sợi mây mảnh để trói người xâm nhập Upper Yard.", "Thử thách Dây"],
    gedatsu_c241_494: ["Thần quan Gedatsu", "Gedatsu dùng mây đầm lầy để nhấn chìm đối thủ.", "Thử thách Đầm Lầy"],
    ohm_c241_1080: ["Thần quan Ohm", "Ohm chiến đấu cùng chú chó Holy và dùng mây sắt để biến đổi lưỡi kiếm.", "Thử thách Sắt"],
  };
  for (const [key, [epithet, bio, power]] of Object.entries(skyProfiles)) {
    const c = byId.get(key);
    const shandia = key.startsWith("raki_") || key.startsWith("aisa_");
    const homePlace = shandia ? "Làng Shandia" : key.startsWith("satori_") ? "Rừng Lạc Lối · Upper Yard" : "Upper Yard";
    Object.assign(c, { epithet, bio, homePlace, faction: shandia ? "ally" : "villain",
      factionVi: shandia ? "Tộc Shandia" : "Thần quan của Enel" });
    if (key.startsWith("aisa_")) c.haki = power;
    Object.assign(c.evolutions[0], { stage: epithet, arc: "Skypiea", power, desc: bio });
  }

  const skyExpandedProfiles = {
    amazon_c238_28: ["Người kiểm tra Cổng Trời", "Trạm Cổng Trời · Biển Trắng", "Amazon chụp ảnh những người qua Cổng Trời bằng Vision Dial và thu phí nhập cảnh.", "Vision Dial", "ally", "Dân Skypiea", "F+", [10,12,8,12,12,25]],
    su_c239_1422: ["Cáo mây của Conis", "Nhà Conis · Đảo Thiên Thần", "Su luôn ở bên Conis, hiểu lời Pagaya và giúp trông nom Usopp cùng Sanji khi họ bị thương.", "Cáo mây", "ally", "Dân Skypiea", "F+", [12,18,8,16,10,18]],
    mckinley_c241_920: ["Đội trưởng Mũ Nồi Trắng", "Đảo Thiên Thần", "McKinley dẫn đội Mũ Nồi Trắng kiểm tra nhóm Luffy tại bãi Angel, sau đó giúp người dân rời đảo.", "Đội Mũ Nồi Trắng", "ally", "Mũ Nồi Trắng"],
    shandia_chief_c275_1348: ["Trưởng làng Shandia", "Làng Shandia", "Người gìn giữ truyền thuyết của Kalgara, dẫn dắt bộ tộc và tổ chức sơ tán khi Enel tấn công.", "Trưởng làng", "ally", "Tộc Shandia", "E", [12,15,9,15,21,40]],
    genbo_c249_496: ["Chiến binh Shandia", "Làng Shandia · Upper Yard", "Genbo cùng Wyper chiến đấu giành lại Upper Yard. Anh sử dụng đại bác bắn đạn sắt và từng đối đầu Yama.", "Bazooka · Skate Waver", "ally", "Tộc Shandia"],
    braham_c249_144: ["Chiến binh Shandia", "Làng Shandia · Upper Yard", "Braham sử dụng hai Flash Gun để tạo ánh chớp làm lóa mắt đối thủ, từng chiến đấu với Zoro trong rừng.", "Flash Gun · Skate Waver", "ally", "Tộc Shandia", "C+", [53,65,30,52,52,56]],
    yama_c254_1582: ["Chỉ huy thần binh", "Điện Enel · Phế tích Shandora", "Yama chỉ huy thần binh của Enel, dùng thân hình nặng nề để tấn công. Hắn bị Robin đánh bại vì phá hủy di tích.", "Thể thuật · Axe Dial", "villain", "Quân của Enel", "B-", [72,57,35,63,68,48]],
    holy_c241_620: ["Chó chiến đấu của Ohm", "Thử thách Sắt · Upper Yard", "Holy là chú chó khổng lồ được Ohm huấn luyện, có thể đứng bằng hai chân và đấm như người.", "Quyền thuật", "villain", "Quân của Enel"],
    fuza_c241_469: ["Chim khổng lồ của Shura", "Thử thách Dây · Upper Yard", "Fuza chở Shura trên bầu trời và phóng lửa nhờ Flame Dial.", "Flame Dial", "villain", "Quân của Enel"],
    moyle_c272_1000: ["Cựu thần đội của Gan Fall", "Hang Ark Maxim · Upper Yard", "Moyle bị Enel ép lao động trong quá trình đóng Ark Maxim. Sau khi trốn thoát, ông báo tin cho Conis và Pagaya.", "Thần đội Skypiea", "ally", "Thần đội Gan Fall"],
    hotori_c260_627: ["Phó chỉ huy thần binh", "Upper Yard · Tế đàn hiến sinh", "Hotori là em sinh ba của Satori, cùng Kotori dùng Dial tấn công Nami và Gan Fall trên Going Merry.", "Dial · Phó chỉ huy", "villain", "Quân của Enel", "C+", [56,54,30,52,56,55]],
    kotori_c260_803: ["Phó chỉ huy thần binh", "Upper Yard · Tế đàn hiến sinh", "Kotori là em sinh ba của Satori, cùng Hotori chiến đấu chống lại Nami và Gan Fall trên Going Merry.", "Dial · Phó chỉ huy", "villain", "Quân của Enel", "C+", [56,54,30,52,56,55]],
  };
  const rankGroups = ["EX", "SSS", "SS", "S", "A", "B", "C", "D", "E", "F"];
  for (const [key, [epithet, homePlace, bio, power, faction, factionVi, rank, stats]] of Object.entries(skyExpandedProfiles)) {
    const c = byId.get(key);
    Object.assign(c, { epithet, homePlace, bio, faction, factionVi, bounty: "—", devilFruit: "Không" });
    const stage = c.evolutions[0];
    Object.assign(stage, { stage: epithet, arc: "Skypiea", desc: bio, power, bounty: "—" });
    // Atlas power ratings are estimates, especially for civilians and the identical twins.
    if (rank && stats) {
      const rankGroup = rank.replace(/[+-]$/, "");
      const rankMod = rank.slice(rankGroup.length);
      const rankOrder = rankGroups.indexOf(rankGroup) * 3 + (rankMod === "+" ? 0 : rankMod === "-" ? 2 : 1);
      Object.assign(c, { rank, rankGroup, rankMod, rankOrder, stats,
        powerScore: Math.round(stats.reduce((sum, value) => sum + value, 0) / stats.length) });
      Object.assign(stage, { rank, stats });
    }
  }

  const fishmanProfiles = {
    den_c616_363: ["Thợ đóng tàu và nghiên cứu Rừng Biển", "Rừng Biển", "Em trai của Tom. Den nghiên cứu Rừng Biển và phủ lại lớp bong bóng cho Thousand Sunny theo nhờ vả của Franky."],
    hoe_c611_614: ["Cá voi của vua Neptune", "Long Cung Ryugu", "Cá voi đồng hành cùng vua Neptune."],
    minister_of_the_left_c612_938: ["Tả đại thần", "Long Cung Ryugu", "Nhân ngư cá trê phụ trách chính sự của vương quốc, hỗ trợ Neptune và quân đội hoàng gia."],
    minister_of_the_right_c612_939: ["Hữu đại thần", "Long Cung Ryugu", "Nhân ngư cá ngựa, sĩ quan của quân Neptune và người phụ trách an ninh hoàng gia."],
    junan_c611_720: ["Nhân viên cửa hàng Criminal", "Đồi San Hô · Cửa hàng Criminal", "Người cá tuyết làm thu ngân trong cửa hàng thời trang của Pappag."],
    togare_c628_1469: ["Cư dân ủng hộ Otohime", "Đồi San Hô", "Togare ký đơn ủng hộ hòa bình giữa người cá và con người, sau đó bị Hody đe dọa."],
    splash_c610_1405: ["Hải tặc hiến máu", "Đồi San Hô · Mermaid Café", "Splash và Splatter đã hiến máu cho Sanji khi anh bị mất máu nghiêm trọng."],
    splatter_c610_1406: ["Hải tặc hiến máu", "Đồi San Hô · Mermaid Café", "Splatter là anh em sinh đôi của Splash. Họ cùng giúp Chopper cứu Sanji."],
    maria_napole_c649_894: ["Ca sĩ của Đảo Người Cá", "Long Cung Ryugu · Sảnh tiệc", "Nữ ca sĩ nổi tiếng trình diễn tại bữa tiệc mừng chiến thắng của băng Mũ Rơm."],
    blakey_c649_118: ["Nhạc công tiệc hoàng gia", "Long Cung Ryugu · Sảnh tiệc", "Nhạc công trong ban nhạc đệm cho Maria Napole tại tiệc mừng."],
    miles_c649_932: ["Nhạc công tiệc hoàng gia", "Long Cung Ryugu · Sảnh tiệc", "Nhân ngư thuộc loài cá kèn, tham gia ban nhạc biểu diễn cùng Maria Napole."],
    kasagoba_c607_747: ["Tân Băng Hải Tặc Người Cá", "Khu Phố Người Cá", "Người cá đá cẩm thạch, cùng Hammond và Hyouzou chặn đường Thousand Sunny.", "villain", "Tân Băng Hải Tặc Người Cá"],
    jean_noueilles_c617_687: ["Đội trưởng đội giáp gai", "Khu Phố Người Cá · Gyoncorde", "Chỉ huy đội quân giáp gai của Hody, từng đối đầu Sanji tại Gyoncorde.", "villain", "Tân Băng Hải Tặc Người Cá"],
    gyro_c611_548: ["Thuyền trưởng Tay Cua Gyro", "South Blue · Tàu băng Gyro", "Thuyền trưởng hải tặc dùng càng cua, bị Hody tấn công khi tìm cách rời Đảo Người Cá.", "villain", "Băng Hải Tặc Gyro", "73.000.000 Belly"],
    ankoro_c606_35: ["Cá cần câu của băng Flying", "Tàu Noah · Vùng biển lân cận", "Sinh vật biển khổng lồ đồng hành cùng băng Flying của Vander Decken IX."],
    underbite_c625_1516: ["Hải Vương", "Vùng biển quanh Noah", "Một trong các Hải Vương đáp lại lời Shirahoshi và giữ con tàu Noah."],
    scales_c647_1323: ["Hải Vương", "Vùng biển quanh Noah", "Hải Vương tham gia ngăn Noah rơi xuống Đảo Người Cá."],
    papaneel_c621_1107: ["Cư dân trong hồi tưởng Otohime", "Đồi San Hô", "Papaneel từng cướp của vì khó khăn gia đình. Otohime thuyết phục ông từ bỏ hành vi phạm tội."],
    zururin_c621_1623: ["Cậu bé trong hồi tưởng", "Đồi San Hô", "Zururin xuất hiện khi còn nhỏ trong hồi tưởng về những lần Otohime tiếp xúc với người dân."],
    daidalos_c630_344: ["Bạn thời thơ ấu của Ikaros", "Khu Phố Người Cá · Hồi tưởng", "Chú mực khổng lồ Daidalos là người bạn thời thơ ấu của Ikaros Much."],
    donquixote_mjosgard_c625_390: ["Thiên Long Nhân Mjosgard", "Mary Geoise · Long Cung Ryugu (hồi tưởng)", "Từng gặp nạn ở Đảo Người Cá và được Otohime bảo vệ, sau đó thay đổi quan điểm về người cá."],
    kadar_c622_722: ["Hồi tưởng sự kiện băng Mặt Trời", "Đảo Người Cá · Hồi tưởng", "Sĩ quan Hải Quân từng đối đầu băng Hải Tặc Mặt Trời thời Fisher Tiger.", "marine", "Hải Quân"],
  };
  for (const key of ["ishilly", "seira", "kairen", "hiramera", "mero", "lulis", "fillonce", "adele", "sora"]) {
    const member = characters.find(c => c.key.startsWith(key + "_c608_"));
    if (member) fishmanProfiles[member.key] = ["Vũ công Mermaid Café", "Vịnh Nhân Ngư · Mermaid Café", "Nàng tiên cá sống ở Đảo Người Cá và làm việc tại Mermaid Café ở Đồi San Hô."];
  }
  for (const key of ["ichika", "nika", "sanka", "yonka", "yonka_two"]) {
    const member = characters.find(c => c.key.startsWith(key + "_c608_"));
    if (member) fishmanProfiles[member.key] = ["Tiên cá sinh năm Medaka", "Vịnh Nhân Ngư · Nhà Camie", "Một trong năm chị em tiên cá Medaka, là bạn của Camie và gặp băng Mũ Rơm khi họ đặt chân tới đảo."];
  }
  for (const [key, [epithet, homePlace, bio, faction, factionVi, bounty]] of Object.entries(fishmanProfiles)) {
    const c = byId.get(key);
    if (!c) continue;
    Object.assign(c, { epithet, homePlace, bio });
    if (faction) Object.assign(c, { faction, factionVi });
    if (bounty) c.bounty = bounty;
    const stage = c.evolutions[0];
    if (stage) Object.assign(stage, { stage: epithet, desc: bio, power: epithet, ...(bounty ? { bounty } : {}) });
  }
  // These characters appear elsewhere or in recollections during chapters
  // 603–653. Keep their profiles searchable for the arc.
  for (const key of ["big_mom", "pudding", "smoker", "tashigi", "coribou_c600_324",
    "demalo_black_c598_361", "kuma", "whitebeard", "rayleigh", "strawberry_c420_1417", "octopako_c203_1078"]) {
    const c = byId.get(key);
    if (c && !c.arcs.includes("fishman_island")) c.arcs.push("fishman_island");
  }

  const elbafProfiles = {
    ange_c1131_33: ["Trường Hải Tượng · Thư Viện Cú", "Giáo viên ngôn ngữ và thủ thư", "Ange phụ giúp Saul quản lý sách, dạy trẻ em và bảo vệ các em khi Kỵ Sĩ Thánh tấn công."],
    kiba_c1142_762: ["Trường Hải Tượng", "Hiệu trưởng Kiba (Tusk)", "Cựu hải tặc khổng lồ, hiệu trưởng trường do Saul sáng lập; dùng búa chiến bảo vệ học sinh."],
    blade_c1142_117: ["Trường Hải Tượng", "Giáo viên toán", "Blade báo cho hiệu trưởng Kiba khi quái vật tấn công trường học."],
    wolf_c1142_1578: ["Trường Hải Tượng", "Giáo viên thể dục Wolf", "Wolf cố ngăn các em học sinh đang bị điều khiển rời khỏi trường, nhưng bị thương khi chạm phải gai vô hình của Sommers."],
    biblo_c1134_101: ["Thư Viện Cú", "Cú thủ thư Biblo", "Nhờ năng lực Iku Iku no Mi, Biblo phóng to sách cho người khổng lồ đọc và bảo vệ sách Ohara."],
    colon_c1076_315: ["Dương Giới · Trường Hải Tượng", "Con trai Ripley và Scopper Gaban", "Colon muốn trở thành hải tặc và ngưỡng mộ Shanks cùng Luffy; cậu thích chiến đấu hơn các bạn cùng tuổi."],
    ronja_c1134_1269: ["Trường Hải Tượng", "Lớp trưởng Ronja", "Ronja bảo vệ bạn bè và đề cao việc gìn giữ di sản tri thức của Elbaph."],
    johanna_c1135_704: ["Trường Hải Tượng", "Học sinh Johanna", "Cô bé mồ côi học với Ange, một trong những học sinh bị Kỵ Sĩ Thánh bắt giữ."],
    bjorn_c1118_113: ["Trường Hải Tượng", "Học sinh Bjorn", "Em trai của Road, cùng các bạn học tại trường dành cho trẻ em khổng lồ."],
    olav_c1134_1086: ["Trường Hải Tượng", "Học sinh Olav", "Olav là cháu trai của Oimo và học cùng những đứa trẻ Elbaph."],
    mato_c1076_909: ["Quán rượu ven biển Elbaph", "Chủ quán rượu Mato", "Mato chăm nom Colon và đón tiếp băng Tóc Đỏ tại quán ven biển."],
    iscat_c1127_660: ["Land of Gods · Bigstein Castle", "Mèo khổng lồ Iscat", "Một trong các sinh vật được cư dân mô hình của Road xem là thần; cai quản lâu đài Bigstein."],
    glutbunny_c1129_521: ["Land of Gods", "Thần Tai · Glutbunny", "Thỏ ăn thịt khổng lồ trong mô hình, từng đối đầu nhóm Mũ Rơm."],
    needle_god_c1127_1036: ["Land of Gods · Bigstein Castle", "Thần Gai · Nhím khổng lồ", "Con nhím nuôi trong mô hình tấn công Nami tại lâu đài Bigstein."],
    muginn_c1128_1018: ["Land of Gods · Đền Thần Mặt Trời", "Quạ khổng lồ Muginn", "Quạ của Road mang Thousand Sunny cùng nhóm Mũ Rơm vào lâu đài."],
    hilmungardr_c1128_597: ["Land of Gods · Đền Thần Mặt Trời", "Rắn khổng lồ Hilmungardr", "Một trong các sinh vật canh giữ phòng mô hình, đối đầu Luffy ở Gear 5."],
    ragnir_c1130_1221: ["Minh Giới · Nơi giam Loki", "Búa Ragnir", "Búa khổng lồ gắn với Loki, mang năng lực Zoan thần thoại hình sóc Ratatoskr."],
    carmel_c866_182: ["Sheep’s House · Hồi tưởng", "Mẹ Carmel", "Carmel điều hành trại trẻ tại Elbaph trước khi đưa các em rời đảo sau biến cố Linlin."],
    jorul_c866_709: ["Elbaph · Hồi tưởng", "Râu Thác Nước Jorul", "Cựu đồng thuyền trưởng Hải tặc Khổng Lồ, thiệt mạng sau khi cố ngăn Linlin tàn phá ngôi làng."],
  };
  const elbafStudents = ["skaldi_c1134_1382", "emil_c1134_420", "ylva_c1134_1593", "aegir_c1134_6", "bent_c1134_97", "mag_c1134_874", "karin_c1134_743", "axel_c1134_54", "gustav_c1134_543", "alvar_c1142_25"];
  for (const key of elbafStudents) {
    const c = byId.get(key);
    if (c) elbafProfiles[key] = ["Trường Hải Tượng", "Học sinh " + (c.originalName || c.name), "Một trong những trẻ em khổng lồ xuất hiện ở Trường Hải Tượng tại Elbaph."];
  }
  for (const [key, [homePlace, epithet, bio]] of Object.entries(elbafProfiles)) {
    const c = byId.get(key);
    if (!c) continue;
    Object.assign(c, { homePlace, epithet, bio, factionVi: "Elbaph" });
    if (key !== "carmel_c866_182") c.faction = "giant";
    if (!c.arcs.includes("elbaf")) c.arcs.push("elbaf");
    if (c.evolutions[0]) Object.assign(c.evolutions[0], { stage: epithet, desc: bio, power: epithet });
  }

  // Characters associated with the place across the story, not a single scene.
  // Keep the later time period separate from the childhood cast.
  const laterCast = {
    sheeps_house: ["carmel_c866_182", "big_mom", "jorul_c866_709", "jarul"],
    aurust_castle: ["harald_c1136_570", "loki", "jarul"],
    partys_bar: ["makino_c1_881", "makino_s_child_c614_882", "woop_slap_c1_1579"],
    ryugu_palace: ["otohime_c621_1095", "neptune_c611_1046", "fukaboshi_c609_461", "ryuboshi_c609_1285", "manboshi_c609_884", "shirahoshi", "minister_of_the_left_c612_938", "minister_of_the_right_c612_939", "donquixote_mjosgard_c625_390"],
    coral_village: ["otohime_c621_1095", "papaneel_c621_1107", "zururin_c621_1623", "togare_c628_1469"],
    johns_candies: ["otohime_c621_1095", "papaneel_c621_1107"],
    gyoncorde_plaza: ["otohime_c621_1095", "neptune_c611_1046", "shirahoshi", "fukaboshi_c609_461", "ryuboshi_c609_1285", "manboshi_c609_884", "papaneel_c621_1107", "togare_c628_1469", "donquixote_mjosgard_c625_390"],
    fishman_district: ["fisher_tiger_c521_444", "jinbe", "arlong", "hatchan_c69_577", "kuroobi_c69_827", "chew_c69_288", "aladine_c620_19", "kadar_c622_722", "koala_c622_786", "macro_c197_871", "tansui_c197_1448", "gyaro_c197_544", "hody", "ikaros_much_c611_646", "daidalos_c630_344"],
  };
  const places = {
    windmill_foosha: "luffy makino_c1_881 woop_slap_c1_1579 gyoru_c1_547 chicken_c1_290",
    partys_bar: "makino_c1_881 luffy shanks higuma_c1_592 benn_beckman_c1_96 lucky_roux_c1_867 yasopp_c1_1590 woop_slap_c1_1579 hongo_c1_622 limejuice_c1_854 bonk_punch_c1_138 monster_c1_977",
    mayor_house: "woop_slap_c1_1579 makino_c1_881 luffy",
    dadan_hut: "curly_dadan_c582_335 ace sabo luffy garp dogra_c582_378 magra_c582_877",
    foosha_dock: "luffy shanks makino_c1_881 woop_slap_c1_1579 benn_beckman_c1_96 yasopp_c1_1590 lucky_roux_c1_867 lord_of_the_coast_c1_863",
    marine_base_153: "morgan helmeppo_c3_583 koby zoro luffy rika_c3_1247 ripper_c7_1253 rokkaku_c4_1266",
    rika_house: "rika_c3_1247 ririka_c4_1254 zoro luffy koby helmeppo_c3_583",
    buggy_tent: "buggy cabaji mohji richie_c9_1246 nami luffy zoro",
    pet_shop: "chouchou_c12_305 hocker_c12_612 mohji richie_c9_1246 luffy",
    boodle_house: "boodle_c12_140 luffy nami zoro",
    kaya_mansion: "kaya merry_c24_925 kuro usopp",
    usopp_house: "usopp banchina_c41_66 yasopp_c1_1590",
    bezan_black: "kuro jango_c25_681 sham_c31_1346 buchi_c31_155",
    baratie_ship: "zeff_c43_1615 sanji patty_c44_1112 carne_c45_183 gin_c44_507 luffy",
    dreadnaught: "don_krieg gin_c44_507 pearl_c54_1116",
    mihawk_coffin: "mihawk zoro",
    arlong_tower: "arlong hatchan_c69_577 kuroobi_c69_827 chew_c69_288 nami luffy momoo_c73_969 kaneshiro_c72_739 shioyaki_c75_1370",
    bellmere_house: "bell_m_re_c77_95 nami nojiko_c70_1066 genzo_c71_498",
    marine_hq_logue: "smoker tashigi mashikaku_c98_904",
    execution_platform: "roger buggy alvida luffy smoker dragon",
    twin_lighthouse: "crocus laboon_c102_841 luffy",
    laboon_bay: "laboon_c102_841 crocus luffy",
    banquet_hall: "vivi karoo_c109_745 mikita_c110_931 gem_c110_495 zoro",
    wax_house: "mr3 marianne_c117_895 zoro vivi nami",
    mr3_hideout: "mr3 marianne_c117_895",
    drum_castle: "chopper kureha hiriluk_c140_606 wapol luffy sanji nami chess_c131_285 kuromarimo_c131_826 robson_c135_1258 tamachibi_drum",
    bighorn_village: "dalton_c132_351 vivi usopp",
    alubarna_palace: "vivi nefertari_cobra_c142_1037 pell_c155_1121 karoo_c109_745 igaram_c106_645 terracotta_c213_1459 chaka_c155_195 nefertari_titi_c215_1039",
    rain_dinners: "crocodile robin smoker luffy vivi nami zoro",
    cricket_house: "cricket luffy usopp masira_c219_905 shoujou_c226_1374 south_bird_jaya",
    mock_village: "bellamy blackbeard luffy zoro nami sarquiss_c222_1316 roshio_c222_1273",
    ark_maxim: "enel nami luffy sanji usopp moyle_c272_1000",
    golden_belfry: "luffy nami enel robin roger wyper kalgara_c286_733 mont_blanc_noland_c286_979 oden",
    god_shrine: "enel satori_c241_1321 shura_c241_1376 gedatsu_c241_494 ohm_c241_1080 yama_c254_1582 hotori_c260_627 kotori_c260_803",
    ordeal_gate: "luffy sanji usopp satori_c241_1321 shura_c241_1376 gedatsu_c241_494 ohm_c241_1080",
    sacrifice_altar: "chopper zoro nami robin gan_fall_c237_481 shura_c241_1376 pierre_c237_1130 fuza_c241_469 hotori_c260_627 kotori_c260_803 luffy sanji usopp",
    gan_fall_home: "gan_fall_c237_481 pierre_c237_1130 conis_c239_321 pagaya_c239_1099 su_c239_1422",
    gan_fall_stable: "gan_fall_c237_481 pierre_c237_1130 conis_c239_321 pagaya_c239_1099 su_c239_1422",
    maxim_hangar: "enel nami moyle_c272_1000",
    heavens_gate: "luffy nami usopp sanji amazon_c238_28 zoro robin chopper",
    upper_yard_land: "nami zoro robin wyper nola_c255_1067 luffy sanji chopper braham_c249_144 genbo_c249_496 yama_c254_1582 aisa_c249_15",
    sky_white_sea: "gan_fall_c237_481 pierre_c237_1130 wyper luffy nami zoro robin chopper sanji usopp",
    milky_road: "luffy nami chopper usopp zoro sanji robin",
    white_white_sea: "nami conis_c239_321 pagaya_c239_1099 su_c239_1422 luffy zoro sanji usopp chopper robin",
    angel_beach: "conis_c239_321 pagaya_c239_1099 nami luffy sanji su_c239_1422 mckinley_c241_920 usopp zoro robin chopper",
    conis_house: "conis_c239_321 pagaya_c239_1099 usopp sanji su_c239_1422 luffy zoro robin chopper",
    lovely_street: "conis_c239_321 luffy usopp sanji mckinley_c241_920 su_c239_1422",
    angel_dock: "conis_c239_321 luffy sanji usopp gan_fall_c237_481 pagaya_c239_1099 su_c239_1422 mckinley_c241_920 nami",
    upper_ruins: "zoro wyper ohm_c241_1080 gan_fall_c237_481 holy_c241_620 chopper aisa_c249_15 nola_c255_1067",
    shandora_chamber: "robin yama_c254_1582 kalgara_c286_733 mont_blanc_noland_c286_979",
    sky_camp: "luffy zoro nami sanji chopper usopp robin gan_fall_c237_481 pierre_c237_1130",
    cloud_end: "luffy nami usopp chopper zoro sanji robin conis_c239_321 pagaya_c239_1099 su_c239_1422 mckinley_c241_920 amazon_c238_28",
    angel_village: "conis_c239_321 gan_fall_c237_481 luffy nami pagaya_c239_1099 su_c239_1422 mckinley_c241_920 sanji usopp",
    shandia_huts: "wyper kamakiri_c249_735 aisa_c249_15 raki_c249_1225 genbo_c249_496 braham_c249_144 shandia_chief_c275_1348",
    tonjit_tent: "tonjit_c304_1478 luffy chopper shelly_c304_1352",
    sexy_foxy: "foxy luffy big_pan_c309_102 pickles_c309_1129 capote_c306_180 itomimizu_c306_667",
    dock_one: "iceburg rob_lucci kaku_c323_729 kalifa_c323_734 franky peepley_lulu_c323_1117 tilestone_c323_1468",
    tower_justice: "spandam_c355_1397 rob_lucci robin franky kaku_c323_729 kalifa_c323_734 jabra_c375_673 funkfreed_c365_466",
    mast_castle: "moria perona absalom_c444_2 oars_c456_1077 hogback_c446_616",
    ryuma_tower: "shimotsuki_ryuma_c1023_1361 zoro brook",
    shakkys_bar: "shakuyaku_c498_1345 rayleigh hatchan_c69_577 luffy brook",
    kuja_palace: "hancock luffy marguerite_c514_892 salome_c516_1302",
    newkama_hall: "ivankov inazuma_c536_649 mr2 luffy",
    ace_scaffold: "ace garp sengoku_c234_1337 luffy",
    ryugu_palace: "neptune_c611_1046 shirahoshi jinbe hody fukaboshi_c609_461 ryuboshi_c609_1285 manboshi_c609_884 megalo_c605_923",
    caesar_lab: "caesar monet_c657_971 vergo_c671_1542 law smiley_c668_1385",
    corrida_colosseum: "luffy rebecca_c704_1237 bartolomeo_c705_77 cavendish_c704_188 sabo sai_c704_1296 chinjao_c704_294 blue_gilly_c706_123 ideo_c706_644 orlumbus_c704_1093 hack_c706_549 elizabello_ii_c704_417",
    whale_tree: "raizo_c817_1224 inuarashi nekomamushi robin blackback_c805_116",
    mirror_world: "brulee katakuri luffy randolph_c827_1233 diesel_c827_368",
    room_of_flowers: "imu",
    udon_mine: "luffy kid killer queen hyogoro_wano babanuki_c934_57",
    labophase_ring: "vegapunk lilith_c1061_852 shaka_c1062_1344 edison_c1065_409 pythagoras_c1065_1214 atlas_c1062_50 york_c1065_1599",
    sword_ship: "garp koby helmeppo_c3_583 hibari_c1061_590 prince_grus_c966_1154 kujaku_c966_813",
    owl_library: "saul robin biblo_c1134_101 ange_c1131_33 nami chopper bonney",
    loki_chains: "loki luffy",
    orange_houses: "boodle_c12_140 poro_c14_1146 chouchou_c12_305",
    big_top_ship: "buggy cabaji mohji richie_c9_1246",
    syrup_houses: "usopp piiman_c23_1131 ninjin_c23_1058 tamanegi_c23_1446",
    going_merry_dock: "kaya merry_c24_925 usopp luffy nami zoro",
    merry_baratie: "luffy zoro nami usopp johnny_c42_707 yosaku_c42_1601",
    cocoyasi_houses: "genzo_c71_498 nojiko_c70_1066 nami nezumi_c69_1050 nako_c77_1026",
    gosa_ruins: "arlong hatchan_c69_577 kuroobi_c69_827 chew_c69_288 chabo_c69_193 pudding_pudding_c75_1156",
    sword_shop: "ipponmatsu_c97_657 zoro tashigi",
    gold_roger_bar: "raoul_logue luffy roger",
    red_line_peak: "nami luffy zoro sanji usopp",
    cactus_rock: "zoro igaram_c106_645 miss_monday_c107_951 mr_9_c103_1006 vivi",
    whisky_houses: "vivi igaram_c106_645 karoo_c109_745 mr_9_c103_1006 miss_monday_c107_951 miss_catherina_c106_948 mr_beans_c106_1011",
    volcano_lg: "dorry brogy luffy usopp",
    cocoa_weed: "dalton_c132_351 chopper kureha tamachibi_c134_1443 vivi usopp",
    ordeal_string: "shura_c241_1376 gan_fall_c237_481 pierre_c237_1130 chopper fuza_c241_469 genbo_c249_496 kamakiri_c249_735",
    ordeal_swamp: "gedatsu_c241_494 chopper skypiea_gedatsu_soldier",
    ordeal_iron: "ohm_c241_1080 zoro wyper gan_fall_c237_481 holy_c241_620 chopper aisa_c249_15",
    ordeal_balls: "satori_c241_1321 luffy sanji usopp",
    clock_tower: "pell_c155_1121 vivi luffy nami zoro sanji",
    yuba_oasis: "toto_c163_1486 koza_c163_810 vivi luffy",
    nanohana_port: "ace smoker tashigi luffy vivi",
    tropical_hotel: "bellamy blackbeard luffy nami zoro",
    knock_up: "cricket luffy nami usopp",
    giant_jack: "luffy nami enel wyper zoro nola_c255_1067 robin aisa_c249_15 gan_fall_c237_481 pierre_c237_1130",
    shandora_ruins: "robin wyper enel kalgara_c286_733 mont_blanc_noland_c286_979 yama_c254_1582 genbo_c249_496 nola_c255_1067",
    ice_road: "kuzan tonjit_c304_1478 robin luffy",
    water7_fountain: "iceburg paulie_c323_1113 kaku_c323_729 luffy nami",
    franky_house: "franky usopp luffy zoro sanji chopper sodom_gomorrah kiwi_c329_785 mozu_c329_1002",
    canal_houses: "iceburg kalifa_c323_734 paulie_c323_1113",
    blue_station_b: "kokoro_c322_793 chimney_c322_293 sanji robin franky gonbe_c322_529 yokozuna_c322_1595",
    courthouse: "luffy zoro sanji chopper oimo_c377_1082 kashii_c377_748",
    gates_of_justice: "robin spandam_c355_1397 rob_lucci franky",
    bridge_hesitation: "robin franky usopp spandam_c355_1397",
    perona_garden: "perona kumashi_c449_820 usopp",
    graveyard_huts: "moria absalom_c444_2 victoria_cindry_c468_1544 brook",
    yarukiman_1: "rayleigh camie_c195_171 hatchan_c69_577 luffy law kid",
    sabaody_park: "camie_c195_171 pappag_c195_1109 luffy chopper",
    grove_12: "kizaru kuma rayleigh luffy zoro",
    kuja_arena: "hancock boa_sandersonia_c516_130 boa_marigold_c516_129 luffy",
    kuja_houses: "gloriosa_c514_519 marguerite_c514_892 luffy aphelandra_c514_37 sweet_pea_c514_1434 kikyo_c514_769",
    impel_tower: "magellan hannyabal_c525_565 domino_c526_383 sadi_c531_1295 shiryu_c538_1372 saldeath_c530_1301 minotaurus_c525_944 minokoala_c531_941 minozebra_c533_945 minorhinoceros_c532_942",
    impel_gate: "luffy jinbe crocodile buggy ivankov mr2",
    marine_hq_mf: "sengoku_c234_1337 garp akainu kuzan kizaru koby tsuru_c234_1500 john_giant_c96_706",
    moby_dick: "whitebeard marco jozu_c234_713 vista_c552_1554 izou_c553_671 whitey_bay_c556_1573",
    ox_bell: "luffy jinbe rayleigh",
    grove_46: "caribou_c600_181 coribou_c600_324 luffy",
    sunny_coated: "luffy nami zoro sanji robin chopper franky brook usopp",
    sabaody_concert: "brook nami usopp",
    noah_ark: "vander_decken_ix_c606_1538 hody shirahoshi luffy wadatsumi_c606_1557",
    coral_village: "camie_c195_171 pappag_c195_1109 shyarly_c610_1377 luffy",
    sea_forest: "jinbe shirahoshi robin luffy aladine_c620_19",
    gyoncorde_plaza: "luffy zoro sanji nami usopp chopper robin franky brook jinbe hody dosun_c611_396 zeo_c611_1616 ikaros_much_c611_646 daruma_c611_353 hyouzou_c607_637 wadatsumi_c606_1557 shirahoshi neptune_c611_1046 fukaboshi_c609_461",
    fishman_district: "hody dosun_c611_396 zeo_c611_1616 ikaros_much_c611_646 daruma_c611_353 hammond_c607_557 hyouzou_c607_637 vander_decken_ix_c606_1538 jinbe",
    mermaid_cove: "camie_c195_171 ishilly_c608_662 seira_c608_1335 kairen_c608_726 hiramera_c608_605 mero_c608_924 lulis_c608_869 fillonce_c608_441 adele_c608_5 sora_c608_1393 ichika_c608_641 nika_c608_1055 sanka_c608_1310 yonka_c608_1597 yonka_two_c608_1598 pappag_c195_1109 luffy sanji chopper usopp caribou_c600_181 hammond_c607_557 hyouzou_c607_637 kasagoba_c607_747 fukaboshi_c609_461 ryuboshi_c609_1285 manboshi_c609_884",
    fire_volcano: "luffy zoro usopp robin kinemon brownbeard_ph",
    biscuits_room: "nami chopper franky sanji caesar mocha_c657_964",
    royal_palace_dr: "doflamingo law luffy riku_doldo_iii_c706_1248 viola_c703_1553 trebol_c700_1491 pica_c700_1128 diamante_c700_366 gladius_c682_518",
    smile_factory: "franky leo_c710_850 senor_pink_c702_1339",
    tontatta_village: "leo_c710_850 mansherry_c717_889 robin usopp kabu_c710_721 bian_c717_100 wicca_c705_1575",
    acacia_houses: "fujitora riku_doldo_iii_c706_1248 kyros_c702_837 rebecca_c704_1237 scarlett_c721_1324",
    kurau_city: "inuarashi wanda_c804_1562 shishilian_c808_1373 carrot miyagi_c807_957 milky_c814_933",
    rightbelly_fort: "carrot wanda_c804_1562 nami chopper bariete_c804_73",
    whole_cake_chateau: "big_mom sanji pudding bege katakuri judge reiju luffy tamago_c651_1444 gotti_c825_536 vito_c812_1556 streusen_c858_1418",
    sweet_houses: "pudding luffy nami chopper charlotte_mont_d_or_c829_253 charlotte_opera_c829_268",
    cacao_town: "oven sanji pudding luffy ichiji vinsmoke_niji_c828_1549 vinsmoke_yonji_c825_1552",
    pangaea_castle: "imu saturn nefertari_cobra_c142_1037 sabo topman_warcury_c233_1482 ethanbaron_v_nusjuro_c233_432 marcus_mars_c233_890 shepherd_ju_peter_c233_1353",
    social_plaza: "vivi shirahoshi rebecca_c704_1237 garp rob_lucci",
    onigashima_skull: "kaido big_mom luffy kid law zoro killer yamato bao_huang_c979_71",
    flower_castle: "orochi hiyori denjiro_c919_364 toko_c927_1472 fukurokuju_c931_463",
    okobore_village: "otama luffy zoro okiku komachiyo_c910_794",
    mt_fuji_wano: "robin law kouzuki_sukiyaki_c911_807",
    punk_records: "vegapunk shaka_c1062_1344 york_c1065_1599 robin s_hawk_c1059_1289 s_snake_c1059_1291 s_bear_c1062_1287 s_shark_c1065_1290",
    fabirio_city: "atlas_c1062_50 luffy bonney jinbe chopper",
    emet_giant: "emet_c1065_419 luffy vegapunk",
    hachinosu_skull: "blackbeard kuzan shiryu_c538_1372 koby garp avalo_pizarro_c575_53 vasco_shot_c575_1539 rocks_d_xebec_c957_1262",
    pirate_slums: "koby perona moria hibari_c1061_590 prince_grus_c966_1154",
    yggdrasil_tree: "franky ripley_c1134_1252 hajrudin_c706_551 gerd_c866_501 dorry brogy luffy usopp",
    aurust_castle: "luffy zoro nami road_c898_1256 gaban shamrock gunko killingham shepherd_sommers_c1140_1354 imu",
    walrus_school: "ripley_c1134_1252 saul ange_c1131_33 kiba_c1142_762 blade_c1142_117 luffy usopp zoro robin colon_c1076_315 ronja_c1134_1269 bjorn_c1118_113 skaldi_c1134_1382 emil_c1134_420 ylva_c1134_1593 aegir_c1134_6 bent_c1134_97 mag_c1134_874 olav_c1134_1086 karin_c1134_743 johanna_c1135_704 axel_c1134_54 gustav_c1134_543 wolf_c1142_1578 alvar_c1142_25",
    western_village_b: "jarul gaban ripley_c1134_1252 dorry brogy",
    land_of_gods: "road_c898_1256 luffy nami zoro usopp sanji chopper iscat_c1127_660 glutbunny_c1129_521 needle_god_c1127_1036 muginn_c1128_1018 hilmungardr_c1128_597",
    // The last two maps are explicitly fictional scenarios.
    lodestar_magnet_temple: "nami robin luffy",
    lodestar_blackship: "hinokizu_c1056_600 blackbeard shanks",
    lodestar_fortress: "shanks buggy blackbeard luffy mihawk crocodile",
    lodestar_north_port: "shanks luffy usopp franky",
    lodestar_crystal_ruins: "robin joy_boy_c628_712 nami",
    laughtale_onepiece_hall: "joy_boy_c628_712 luffy robin nami",
    laughtale_rio_poneglyph: "robin joy_boy_c628_712 imu",
    laughtale_dawn_arena: "luffy imu blackbeard",
    laughtale_all_blue: "sanji jinbe nami",
    laughtale_sanctuary_east: "luffy joy_boy_c628_712 chopper",
  };
  // Additional characters connected to these landmarks across the arc's scenes.
  // Preserve the original cast order so existing hand-placed sprites remain aligned.
  const extraCast = {
    windmill_foosha: "minatomo_c1_936 shanks benn_beckman_c1_96 lucky_roux_c1_867",
    partys_bar: "minatomo_c1_936 gyoru_c1_547",
    mayor_house: "garp gyoru_c1_547 minatomo_c1_936",
    dadan_hut: "makino_c1_881 woop_slap_c1_1579",
    foosha_dock: "hongo_c1_622 limejuice_c1_854 bonk_punch_c1_138 monster_c1_977",
    marine_base_153: "poppoko_c2_1142 peppoko_c2_1124 heppoko_c2_584",
    buggy_tent: "pinky_c8_1133 boodle_c12_140",
    pet_shop: "boodle_c12_140 nami zoro",
    boodle_house: "hocker_c12_612 chouchou_c12_305 poro_c14_1146",
    orange_houses: "luffy nami zoro hocker_c12_612",
    big_top_ship: "pinky_c8_1133 nami",
    kaya_mansion: "piiman_c23_1131 ninjin_c23_1058 tamanegi_c23_1446 luffy",
    usopp_house: "piiman_c23_1131 ninjin_c23_1058 tamanegi_c23_1446",
    syrup_houses: "kaya merry_c24_925 luffy nami zoro",
    going_merry_dock: "piiman_c23_1131 ninjin_c23_1058 tamanegi_c23_1446",
    bezan_black: "luffy zoro usopp",
    baratie_ship: "don_krieg pearl_c54_1116 fullbody_c43_465 zoro nami",
    dreadnaught: "mihawk luffy sanji",
    mihawk_coffin: "johnny_c42_707 yosaku_c42_1601",
    merry_baratie: "sanji mihawk zeff_c43_1615",
    arlong_tower: "zoro sanji usopp nezumi_c69_1050",
    bellmere_house: "arlong nako_c77_1026",
    cocoyasi_houses: "luffy zoro sanji usopp johnny_c42_707 yosaku_c42_1601",
    gosa_ruins: "usopp momoo_c73_969 luffy",
    execution_platform: "cabaji mohji sanji usopp nami",
    sword_shop: "ipponume_c97_658",
    marine_hq_logue: "luffy",
    red_line_peak: "laboon_c102_841 crocus",
    twin_lighthouse: "nami usopp sanji zoro vivi mr_9_c103_1006",
    laboon_bay: "nami zoro usopp sanji vivi yorki_c103_1600",
    cactus_rock: "luffy gem_c110_495 mikita_c110_931",
    banquet_hall: "luffy nami usopp sanji igaram_c106_645 mr_9_c103_1006 miss_monday_c107_951",
    whisky_houses: "robin gem_c110_495 mikita_c110_931 zoro",
    volcano_lg: "nami vivi zoro sanji island_eater_c129_663",
    wax_house: "luffy usopp karoo_c109_745 gem_c110_495 mikita_c110_931",
    mr3_hideout: "sanji mr_13_c105_1010 miss_friday_c105_950 gem_c110_495 mikita_c110_931",
    drum_castle: "zoro usopp vivi dalton_c132_351",
    bighorn_village: "luffy sanji chopper kureha wapol",
    cocoa_weed: "luffy sanji nami",
    alubarna_palace: "crocodile robin luffy koza_c163_810",
    clock_tower: "usopp chopper chaka_c155_195 miss_father_s_day_c205_949",
    rain_dinners: "usopp sanji chopper pell_c155_1121",
    yuba_oasis: "nami sanji usopp zoro chopper karoo_c109_745 matsuge_c162_914",
    nanohana_port: "zoro sanji usopp nami chopper",
    tropical_hotel: "sarquiss_c222_1316 roshio_c222_1273 jesus_burgess_c222_693",
    cricket_house: "zoro robin nami chopper sanji",
    mock_village: "jesus_burgess_c222_693 doc_q_c223_377 stronger_c223_1420 van_augur_c222_1536",
    knock_up: "zoro sanji chopper robin masira_c219_905 shoujou_c226_1374",
    tonjit_tent: "zoro usopp nami robin sanji",
    sexy_foxy: "porche_c305_1144 hamburg_c305_555 zoro sanji chopper nami usopp robin",
    ice_road: "zoro sanji nami chopper usopp shelly_c304_1352",
    water7_fountain: "robin usopp franky kokoro_c322_793 chimney_c322_293",
    dock_one: "paulie_c323_1113 luffy nami usopp hattori_c323_579",
    canal_houses: "luffy nami robin usopp blueno_c325_126",
    blue_station_b: "t_bone_c365_1435 wanze_c367_1565 nero_c367_1048 luffy usopp",
    tower_justice: "blueno_c325_126 kumadori_c375_815 fukurou_c375_464 zoro sanji chopper nami",
    courthouse: "usopp nami franky paulie_c323_1113",
    gates_of_justice: "luffy sanji nami zoro onigumo_c420_1090 momonga_c420_968",
    bridge_hesitation: "luffy rob_lucci zoro sanji nami chopper kokoro_c322_793 chimney_c322_293",
    mast_castle: "victoria_cindry_c468_1544 luffy sanji zoro nami kuma robin chopper",
    perona_garden: "nami chopper zoro franky",
    ryuma_tower: "franky hogback_c446_616",
    graveyard_huts: "nami usopp chopper charlotte_lola_c476_244",
    yarukiman_1: "rosward_charlos_c499_1275 jean_bart_c497_685 nami sanji bepo_c498_99 killer",
    shakkys_bar: "nami usopp zoro sanji chopper robin franky camie_c195_171 pappag_c195_1109",
    sabaody_park: "nami usopp brook sanji duval_c491_407",
    grove_12: "sentomaru_c497_1340 sanji usopp nami robin chopper franky brook",
    kuja_palace: "boa_sandersonia_c516_130 boa_marigold_c516_129 gloriosa_c514_519 kikyo_c514_769",
    kuja_arena: "marguerite_c514_892 sweet_pea_c514_1434 aphelandra_c514_37 gloriosa_c514_519",
    kuja_houses: "boa_sandersonia_c516_130 boa_marigold_c516_129 hancock",
    impel_tower: "luffy ace jinbe crocodile buggy sphinx_c529_1404",
    newkama_hall: "jinbe crocodile",
    impel_gate: "mr3 magellan shiryu_c538_1372 blackbeard hannyabal_c525_565",
    marine_hq_mf: "smoker tashigi helmeppo_c3_583 bastille_c553_81 mihawk doflamingo",
    ace_scaffold: "mr3 akainu kizaru kuzan marco whitebeard jinbe crocodile",
    moby_dick: "ace",
    grove_46: "zoro sanji sentomaru_c497_1340 demalo_black_c598_361 chopper",
    sunny_coated: "rayleigh duval_c491_407 shakuyaku_c498_1345",
    sabaody_concert: "sanji zoro luffy demalo_black_c598_361",
    ryugu_palace: "zoro nami usopp brook robin dosun_c611_396 luffy minister_of_the_left_c612_938 minister_of_the_right_c612_939 hoe_c611_614 maria_napole_c649_894 blakey_c649_118 miles_c649_932 jean_noueilles_c617_687 camie_c195_171 seira_c608_1335 kairen_c608_726 hiramera_c608_605 mero_c608_924 ishilly_c608_662",
    noah_ark: "fukaboshi_c609_461 ryuboshi_c609_1285 manboshi_c609_884 megalo_c605_923 ankoro_c606_35 underbite_c625_1516 scales_c647_1323",
    coral_village: "sanji chopper nami hatchan_c69_577 megalo_c605_923 ishilly_c608_662 caribou_c600_181 seira_c608_1335 kairen_c608_726 hiramera_c608_605 mero_c608_924 lulis_c608_869 fillonce_c608_441 adele_c608_5 sora_c608_1393 splash_c610_1405 splatter_c610_1406 junan_c611_720 togare_c628_1469",
    sea_forest: "nami franky den_c616_363 camie_c195_171 hatchan_c69_577 megalo_c605_923",
    gyoncorde_plaza: "ryuboshi_c609_1285 manboshi_c609_884 megalo_c605_923 surume_c604_1432 jean_noueilles_c617_687 minister_of_the_left_c612_938 minister_of_the_right_c612_939 kasagoba_c607_747 togare_c628_1469",
    fishman_district: "hatchan_c69_577 aladine_c620_19 kasagoba_c607_747 gyro_c611_548 jean_noueilles_c617_687",
    caesar_lab: "luffy smoker tashigi chopper nami franky momonosuke",
    fire_volcano: "brook law smoker",
    biscuits_room: "law smoker tashigi monet_c657_971 momonosuke",
    royal_palace_dr: "zoro kyros_c702_837 rebecca_c704_1237 fujitora baby_5_c682_60",
    corrida_colosseum: "hajrudin_c706_551 suleiman_c704_1430 diamante_c700_366 kyros_c702_837",
    smile_factory: "usopp robin sugar_c682_1424 trebol_c700_1491 mansherry_c717_889 giolla_c682_514",
    tontatta_village: "kyros_c702_837 rebecca_c704_1237",
    acacia_houses: "luffy law zoro kinemon kurozumi_kanjuro_c700_831 viola_c703_1553",
    whale_tree: "luffy nami zoro kinemon momonosuke",
    kurau_city: "jack luffy zoro nami chopper brook pedro",
    rightbelly_fort: "luffy inuarashi nekomamushi pedro momonosuke law",
    whole_cake_chateau: "morgans_c860_984 stussy_c860_1421 du_feld ichiji vinsmoke_niji_c828_1549 vinsmoke_yonji_c825_1552 charlotte_chiffon_c825_214",
    sweet_houses: "brook pedro carrot cracker smoothie perospero",
    mirror_world: "nami chopper carrot charlotte_flampe_c891_230",
    cacao_town: "jinbe caesar pound_c831_1153 charlotte_chiffon_c825_214 bege charlotte_praline_c830_273 choco_police_c827_300 pekoms_c651_1120 nami chopper",
    pangaea_castle: "rob_lucci fujitora aramaki_c905_38 kuma bonney",
    social_plaza: "neptune_c611_1046 riku_doldo_iii_c706_1248 nefertari_cobra_c142_1037 pell_c155_1121 chaka_c155_195 rosward_charlos_c499_1275 kaku_c323_729",
    onigashima_skull: "sanji jinbe robin franky brook chopper usopp nami king queen jack marco momonosuke kinemon ulti black_maria whos_who",
    flower_castle: "shinobu_c921_1367 nami robin brook shimotsuki_yasuie_c929_1363 kawamatsu_c920_752",
    okobore_village: "kinemon momonosuke kouzuki_sukiyaki_c911_807 speed_c917_1401 holdem_wano",
    udon_mine: "chopper raizo_c817_1224 okiku",
    mt_fuji_wano: "oden momonosuke kinemon kawamatsu_c920_752",
    punk_records: "lilith_c1061_852 edison_c1065_409 pythagoras_c1065_1214 atlas_c1062_50 bonney kuma stussy_c860_1421",
    labophase_ring: "rob_lucci kaku_c323_729 luffy zoro sanji kizaru stussy_c860_1421",
    fabirio_city: "franky brook nami robin sentomaru_c497_1340 rob_lucci kizaru",
    emet_giant: "bonney sanji saturn topman_warcury_c233_1482 ethanbaron_v_nusjuro_c233_432 marcus_mars_c233_890 shepherd_ju_peter_c233_1353 dorry brogy",
    hachinosu_skull: "sanjuan_wolf_c575_1309 catarina_devon_c575_186 helmeppo_c3_583 hibari_c1061_590 prince_grus_c966_1154 kujaku_c966_813",
    pirate_slums: "shiryu_c538_1372 avalo_pizarro_c575_53 vasco_shot_c575_1539 garp kujaku_c966_813",
    sword_ship: "tashigi",
    yggdrasil_tree: "road_c898_1256 goldberg_c899_526 stansen_c500_1411 jarul robin lilith_c1061_852",
    owl_library: "lilith_c1061_852 franky brook usopp",
    walrus_school: "nami gerd_c866_501 lilith_c1061_852",
    western_village_b: "hajrudin_c706_551 gerd_c866_501 goldberg_c899_526 stansen_c500_1411 oimo_c377_1082 kashii_c377_748 colon_c1076_315 nami zoro sanji chopper brook jinbe usopp luffy",
    land_of_gods: "gerd_c866_501 goldberg_c899_526",
    loki_chains: "shamrock gunko zoro sanji ragnir_c1130_1221 hajrudin_c706_551 gerd_c866_501 road_c898_1256 goldberg_c899_526 stansen_c500_1411",
    lodestar_magnet_temple: "franky usopp brook jinbe chopper",
    lodestar_blackship: "robin nami franky law",
    lodestar_fortress: "zoro sanji jinbe dragon sabo",
    lodestar_north_port: "nami zoro sanji robin chopper brook jinbe",
    lodestar_crystal_ruins: "chopper luffy franky brook",
    laughtale_onepiece_hall: "zoro sanji usopp chopper franky brook jinbe",
    laughtale_rio_poneglyph: "luffy nami franky brook",
    laughtale_dawn_arena: "zoro sanji jinbe law shanks sabo dragon",
    laughtale_all_blue: "luffy zoro usopp robin chopper franky brook",
    laughtale_sanctuary_east: "nami robin usopp franky brook jinbe",
  };
  for (const arc of window.ONEPIECE_ARCS) {
    if (arc.archipelago) {
      for (const island of arc.archipelago) {
        if (!island.specialty) continue;
        const c = byId.get(island.minister);
        if (!c) continue;
        c.homePlace = island.town + " · " + island.name;
        c.epithet = (island.id === "totto_fluffy" ? "Cựu bộ trưởng " : "Bộ trưởng ") + island.specialty + " · Totto Land";
        c.faction = "yonko";
        c.factionVi = "Băng Big Mom";
        if (!c.arcs.includes(arc.id)) c.arcs.push(arc.id);
      }
    }
    arc.locations = [...arc.buildings, ...(arc.subLocations || [])];
    if (arc.id === "skypiea") {
      for (const [id, title, priest] of [
        ["balls", "Bóng", "Satori"], ["string", "Dây", "Shura"],
        ["swamp", "Đầm Lầy", "Gedatsu"], ["iron", "Sắt", "Ohm"],
      ]) {
        arc.locations.push({
          id: "ordeal_" + id, name: "Thử thách " + title + " · Thần quan " + priest,
          village: "Upper Yard", type: "forest", links: ["ordeal_gate", "sacrifice_altar"], desc: "Thử thách của thần quan " + priest + " ở Upper Yard.",
        });
      }
    }
    for (const building of arc.locations) {
      if (laterCast[building.id]) building.laterCast = laterCast[building.id];
      const sceneCast = [...new Set([
        ...(places[building.id]?.split(" ") || building.cast || []),
        ...(extraCast[building.id]?.split(" ") || []),
      ])];
      building.cast = arc.archipelago && building.map
        ? sceneCast.filter(key => byId.get(key)?.fullBody)
        : sceneCast;
      if (arc.id === "wano" && building.map?.endsWith("_orange.webp") && building.mapZones) {
        const offsets = [[0, 9], [-5, 12], [5, 13], [-9, 7], [9, 8], [0, 17]];
        building.mapPositions = building.cast.map((_, i) => {
          const zone = i % building.mapZones.length;
          const [x, y] = building.mapZones[zone];
          const [dx, dy] = offsets[Math.floor(i / building.mapZones.length) % offsets.length];
          return [Math.max(5, Math.min(95, x + dx)), Math.max(8, Math.min(93, y + dy)), zone];
        });
      }
      for (const key of [...building.cast, ...(building.laterCast || [])]) {
        const c = byId.get(key);
        if (c && !c.arcs.includes(arc.id)) c.arcs.push(arc.id);
      }
    }
  }
})();

// Complete Thriller Bark zombie membership and scene placement.
(() => {
  const roster = [
  {
    "key": "hildon_c444_596",
    "name": "Hildon",
    "group": "wild",
    "number": 21,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "hippo_gentleman_c451_604",
    "name": "Hippo Gentleman",
    "group": "wild",
    "number": 28,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_lola",
    "name": "Lola (Zombie)",
    "group": "wild",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "kumashi_c449_820",
    "name": "Kumashi",
    "group": "wild",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "inuppe_c451_656",
    "name": "Inuppe",
    "group": "wild",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "unigaro_c445_1519",
    "name": "Unigaro",
    "group": "wild",
    "number": 42,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "mocdonald_c445_963",
    "name": "MocDonald",
    "group": "wild",
    "number": 115,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "cerberus_c444_190",
    "name": "Cerberus",
    "group": "wild",
    "number": 82,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_risky_brothers",
    "name": "Risky Brothers (Zombies)",
    "group": "wild",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_penguin_zombie_duo",
    "name": "Penguin Zombie Duo",
    "group": "wild",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_27",
    "name": "Zombie 27",
    "group": "wild",
    "number": 27,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_28",
    "name": "Zombie 28",
    "group": "wild",
    "number": 28,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      28,
      29,
      128
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_36",
    "name": "Zombie 36",
    "group": "wild",
    "number": 36,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      36,
      38
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_36_b",
    "name": "Zombie 36 (B)",
    "group": "wild",
    "number": 36,
    "variant": "B",
    "animeOnly": false,
    "numberAliases": [
      31,
      36,
      96
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_37",
    "name": "Zombie 37",
    "group": "wild",
    "number": 37,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_38",
    "name": "Zombie 38",
    "group": "wild",
    "number": 38,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_43",
    "name": "Zombie 43",
    "group": "wild",
    "number": 43,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_50_anime",
    "name": "Zombie 50 (Anime)",
    "group": "wild",
    "number": 50,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_52",
    "name": "Zombie 52",
    "group": "wild",
    "number": 52,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_52_b",
    "name": "Zombie 52 (B)",
    "group": "wild",
    "number": 52,
    "variant": "B",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_55",
    "name": "Zombie 55",
    "group": "wild",
    "number": 55,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_60_anime",
    "name": "Zombie 60 (Anime)",
    "group": "wild",
    "number": 60,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_61",
    "name": "Zombie 61",
    "group": "wild",
    "number": 61,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_63",
    "name": "Zombie 63",
    "group": "wild",
    "number": 63,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_69",
    "name": "Zombie 69",
    "group": "wild",
    "number": 69,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_83",
    "name": "Zombie 83",
    "group": "wild",
    "number": 83,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_159",
    "name": "Zombie 159",
    "group": "wild",
    "number": 159,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      151,
      153
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_154",
    "name": "Zombie 154",
    "group": "wild",
    "number": 154,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_193",
    "name": "Zombie 193",
    "group": "wild",
    "number": 193,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_204",
    "name": "Zombie 204",
    "group": "surprise",
    "number": 204,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_217",
    "name": "Zombie 217",
    "group": "surprise",
    "number": 217,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      207,
      217
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_260",
    "name": "Zombie 260",
    "group": "surprise",
    "number": 260,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_329",
    "name": "Zombie 329",
    "group": "surprise",
    "number": 329,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_353_anime",
    "name": "Zombie 353 (Anime)",
    "group": "surprise",
    "number": 353,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_401_anime",
    "name": "Zombie 401 (Anime)",
    "group": "soldier",
    "number": 401,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_405",
    "name": "Zombie 405",
    "group": "soldier",
    "number": 405,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_408",
    "name": "Zombie 408",
    "group": "soldier",
    "number": 408,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_409",
    "name": "Zombie 409",
    "group": "soldier",
    "number": 409,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_413",
    "name": "Zombie 413",
    "group": "soldier",
    "number": 413,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_415",
    "name": "Zombie 415",
    "group": "soldier",
    "number": 415,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_417",
    "name": "Zombie 417",
    "group": "soldier",
    "number": 417,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_420",
    "name": "Zombie 420",
    "group": "soldier",
    "number": 420,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_422",
    "name": "Zombie 422",
    "group": "soldier",
    "number": 422,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_426_anime",
    "name": "Zombie 426 (Anime)",
    "group": "soldier",
    "number": 426,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_437",
    "name": "Zombie 437",
    "group": "soldier",
    "number": 437,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_466",
    "name": "Zombie 466",
    "group": "soldier",
    "number": 466,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_468",
    "name": "Zombie 468",
    "group": "soldier",
    "number": 468,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_476",
    "name": "Zombie 476",
    "group": "soldier",
    "number": 476,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_483",
    "name": "Zombie 483",
    "group": "soldier",
    "number": 483,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_501",
    "name": "Zombie 501",
    "group": "soldier",
    "number": 501,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      105
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_518",
    "name": "Zombie 518",
    "group": "soldier",
    "number": 518,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_521",
    "name": "Zombie 521",
    "group": "soldier",
    "number": 521,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      521,
      524
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_522",
    "name": "Zombie 522",
    "group": "soldier",
    "number": 522,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_529",
    "name": "Zombie 529",
    "group": "soldier",
    "number": 529,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_563",
    "name": "Zombie 563",
    "group": "soldier",
    "number": 563,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_578_anime",
    "name": "Zombie 578 (Anime)",
    "group": "soldier",
    "number": 578,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_584",
    "name": "Zombie 584",
    "group": "soldier",
    "number": 584,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_597",
    "name": "Zombie 597",
    "group": "soldier",
    "number": 597,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_597_anime",
    "name": "Zombie 597 (Anime)",
    "group": "soldier",
    "number": 597,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_606",
    "name": "Zombie 606",
    "group": "soldier",
    "number": 606,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_616",
    "name": "Zombie 616",
    "group": "soldier",
    "number": 616,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_620",
    "name": "Zombie 620",
    "group": "soldier",
    "number": 620,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_629",
    "name": "Zombie 629",
    "group": "soldier",
    "number": 629,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_638",
    "name": "Zombie 638",
    "group": "soldier",
    "number": 638,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_638_anime",
    "name": "Zombie 638 (Anime)",
    "group": "soldier",
    "number": 638,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_655_754_anime",
    "name": "Zombies 655 và 754 (Anime)",
    "group": "soldier",
    "number": 655,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_660_anime",
    "name": "Zombie 660 (Anime)",
    "group": "soldier",
    "number": 660,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_681",
    "name": "Zombie 681",
    "group": "soldier",
    "number": 681,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_687_anime",
    "name": "Zombie 687 (Anime)",
    "group": "soldier",
    "number": 687,
    "variant": "Anime",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_696",
    "name": "Zombie 696",
    "group": "soldier",
    "number": 696,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_730",
    "name": "Zombie 730",
    "group": "soldier",
    "number": 730,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_741",
    "name": "Zombie 741",
    "group": "soldier",
    "number": 741,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_767",
    "name": "Zombie 767",
    "group": "soldier",
    "number": 767,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_824",
    "name": "Zombie 824",
    "group": "general",
    "number": 824,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      829,
      824
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_831",
    "name": "Zombie 831",
    "group": "general",
    "number": 831,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_847",
    "name": "Zombie 847",
    "group": "general",
    "number": 847,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_860",
    "name": "Zombie 860",
    "group": "general",
    "number": 860,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_876",
    "name": "Zombie 876",
    "group": "general",
    "number": 876,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [
      818,
      876
    ],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "buhichuck_c446_159",
    "name": "Buhichuck",
    "group": "surprise",
    "number": 298,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "rug_bear_c446_1281",
    "name": "Rug Bear",
    "group": "surprise",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "wall_zombie_c452_1559",
    "name": "Wall Zombie",
    "group": "surprise",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "jack_in_the_box_c448_675",
    "name": "Jack-in-the-Box",
    "group": "surprise",
    "number": 256,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "victoria_cindry_c468_1544",
    "name": "Victoria Cindry",
    "group": "soldier",
    "number": 400,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "gyoro_c449_546",
    "name": "Gyoro",
    "group": "soldier",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "nin_c449_1057",
    "name": "Nin",
    "group": "soldier",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "bao_c449_70",
    "name": "Bao",
    "group": "soldier",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "shimotsuki_ryuma_c1023_1361",
    "name": "Ryuma (Zombie)",
    "group": "general",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "jigoro_c452_699",
    "name": "Jigoro",
    "group": "general",
    "number": 850,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tararan_c452_1450",
    "name": "Tararan",
    "group": "general",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "captain_john",
    "name": "John (Zombie)",
    "group": "general",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_gill_bastar",
    "name": "Gill Bastar (Zombie)",
    "group": "general",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_zombie_ganzui",
    "name": "Ganzui (Zombie)",
    "group": "general",
    "number": 889,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "oars_c456_1077",
    "name": "Oars",
    "group": "special",
    "number": 900,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_spider_mice",
    "name": "Spider Mice",
    "group": "other",
    "number": null,
    "variant": "",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_dressing_zombie",
    "name": "Zombie thay đồ · Chưa rõ tên",
    "group": "other",
    "number": null,
    "variant": "Số hiệu chưa rõ",
    "animeOnly": false,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  },
  {
    "key": "tb_pre_and_tea",
    "name": "Pre and Tea",
    "group": "other",
    "number": null,
    "variant": "",
    "animeOnly": true,
    "numberAliases": [],
    "source": "https://onepiece.fandom.com/wiki/Zombies"
  }
];
  const arc = window.ONEPIECE_ARCS.find(a => a.id === "thriller_bark");
  const byId = new Map(window.ONEPIECE_CHARACTERS.map(c => [c.key,c]));
  const sceneGroups = {
    wild: ["dead_forest", "perona_garden"],
    surprise: ["thriller_mansion", "perona_room"],
    soldier: ["graveyard_huts", "mast_castle", "hogback_lab"],
    general: ["ryuma_tower", "mast_castle"],
    special: ["mast_castle"],
    other: ["thriller_mansion", "perona_garden"],
  };
  const counts = {};
  // The source roster does not rate anonymous zombies, so use a consistent
  // game-only tier by zombie class instead of showing a question-mark badge.
  const zombieClassRatings = {
    wild:     { rank:"D+", group:"D", stats:[36,35,27,25,39,29], order:70 },
    surprise: { rank:"C",  group:"C", stats:[45,43,34,33,49,38], order:60 },
    soldier:  { rank:"C+", group:"C", stats:[57,55,48,46,60,44], order:55 },
    general:  { rank:"B",  group:"B", stats:[72,74,62,64,80,58], order:45 },
    special:  { rank:"S-", group:"S", stats:[95,92,88,90,94,87], order:20 },
    other:    { rank:"D+", group:"D", stats:[38,36,30,33,43,31], order:72 },
  };
  for (const row of roster) {
    const c = byId.get(row.key);
    c.zombie = row;
    if (c.rank === "?" || c.rankGroup === "?") {
      const rating = zombieClassRatings[row.group] || zombieClassRatings.other;
      const stats = rating.stats.slice();
      const powerScore = Math.round(stats.reduce((sum, value) => sum + value, 0) / stats.length);
      const rankMod = rating.rank.endsWith("+") ? "+" : rating.rank.endsWith("-") ? "-" : "";
      Object.assign(c, {
        rank: rating.rank,
        rankGroup: rating.group,
        rankMod,
        rankOrder: rating.order,
        stats,
        powerScore,
      });
      for (const stage of c.evolutions || []) {
        if (stage.rank === "?" || !stage.rank) {
          Object.assign(stage, { rank: rating.rank, rankGroup: rating.group, stats: stats.slice(), powerScore });
        }
      }
    }
    if (!c.arcs.includes("thriller_bark")) c.arcs.push("thriller_bark");
    const scenes = sceneGroups[row.group];
    const index = counts[row.group] || 0;
    counts[row.group] = index + 1;
    const place = arc.locations.find(p => p.id === scenes[index % scenes.length]);
    if (!place.cast.includes(c.key)) place.cast.push(c.key);
  }
  // These zombie forms belong at the locations where their shadows fought.
  for (const [id, keys] of Object.entries({
    mast_castle: ["gyoro_c449_546", "nin_c449_1057", "bao_c449_70", "tb_zombie_gill_bastar", "tb_zombie_ganzui"],
    thriller_mansion: ["buhichuck_c446_159", "rug_bear_c446_1281", "wall_zombie_c452_1559", "jack_in_the_box_c448_675"],
    perona_garden: ["tb_zombie_lola", "inuppe_c451_656", "hippo_gentleman_c451_604", "tb_zombie_risky_brothers", "tb_penguin_zombie_duo"],
    dead_forest: ["unigaro_c445_1519", "mocdonald_c445_963", "cerberus_c444_190"],
    hogback_lab: ["jigoro_c452_699", "inuppe_c451_656", "victoria_cindry_c468_1544"],
  })) {
    const place = arc.locations.find(p => p.id === id);
    for (const key of keys) if (!place.cast.includes(key)) place.cast.push(key);
  }
  window.THRILLER_ZOMBIES = roster;
})();
