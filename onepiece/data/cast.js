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

  // Characters associated with the place across the story, not a single scene.
  // Keep the later time period separate from the childhood cast.
  const laterCast = { partys_bar: ["makino_c1_881", "makino_s_child_c614_882", "woop_slap_c1_1579"] };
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
    bighorn_village: "dalton_c132_351 vivi usopp tamachibi_c134_1443",
    alubarna_palace: "vivi nefertari_cobra_c142_1037 pell_c155_1121 karoo_c109_745 igaram_c106_645 terracotta_c213_1459 chaka_c155_195 nefertari_titi_c215_1039",
    rain_dinners: "crocodile robin smoker luffy vivi nami zoro",
    cricket_house: "cricket luffy usopp masira_c219_905 shoujou_c226_1374 south_bird_jaya",
    mock_village: "bellamy blackbeard luffy zoro nami sarquiss_c222_1316 roshio_c222_1273",
    ark_maxim: "enel nami luffy sanji usopp",
    angel_village: "conis_c239_321 gan_fall_c237_481 luffy nami",
    shandia_huts: "wyper kamakiri_c249_735 aisa_c249_15 raki_c249_1225",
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
    owl_library: "saul robin",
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
    cocoa_weed: "dalton_c132_351 chopper kureha",
    clock_tower: "pell_c155_1121 vivi luffy nami zoro sanji",
    yuba_oasis: "toto_c163_1486 koza_c163_810 vivi luffy",
    nanohana_port: "ace smoker tashigi luffy vivi",
    tropical_hotel: "bellamy blackbeard luffy nami zoro",
    knock_up: "cricket luffy nami usopp",
    giant_jack: "luffy nami enel wyper zoro nola_c255_1067",
    shandora_ruins: "robin wyper enel kalgara_c286_733 mont_blanc_noland_c286_979",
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
    yggdrasil_tree: "hajrudin_c706_551 gerd_c866_501 dorry brogy luffy usopp",
    aurust_castle: "loki shamrock gunko",
    walrus_school: "ripley_c1134_1252 saul robin",
    western_village_b: "jarul gaban ripley_c1134_1252 dorry brogy",
    land_of_gods: "road_c898_1256 luffy nami zoro usopp sanji chopper",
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
  for (const arc of window.ONEPIECE_ARCS) {
    for (const building of arc.buildings) {
      if (laterCast[building.id]) building.laterCast = laterCast[building.id];
      building.cast = places[building.id].split(" ");
      for (const key of [...building.cast, ...(building.laterCast || [])]) {
        const c = byId.get(key);
        if (c && !c.arcs.includes(arc.id)) c.arcs.push(arc.id);
      }
    }
  }
})();
