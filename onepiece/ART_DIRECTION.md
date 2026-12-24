# Wano và Piepie

Ảnh được tạo bằng công cụ imagegen tích hợp. Map chính giữ nguyên. Mẫu cho submap là `assets/islands/orange_town.webp`, mẫu cho indoor là `assets/indoors/orange_circus.webp`.

## Bộ prompt

Các submap dùng chung hướng dẫn: “Match the reference Orange Town's hand inked linework, matte cel shaded broad colors, restrained texture, muted natural palette, and elevated oblique aerial camera showing roofs AND front walls. Reference is for style and camera ONLY. Completely replace its layout, architecture, terrain and objects with the requested scene. No horizon or sky, no 3D, no vertical view. Full bleed wide 16:9. No text, UI, markers, people or borders.”

Nội dung từng cảnh:

- Piepie: Sakkuri Town, coastal town with varied houses, a modest pie bakery, orchards and a small port.
- Ringo: landlocked snowy valley, Japanese houses, icy river, hillside cemetery and snowy pines.
- Hakumai: forested coast, Habu Port, Japanese ships, Oyakodon lumber factory and timber yards.
- Kibi: terraced rice paddies, thatched farmhouses, winding river, stone bridges and green hills.
- Hoa Đô: Edo streets and shops, Shogun castle on a flowering tree, red bridges and Ebisu Town.
- Kuri: Bakura Town, Amigasa Village, mountain hideout, river roads and blacksmith hut.
- Udon: rocky quarry, prison yard, sumo ring, guard towers, mine tracks, cranes and tunnels.
- Onigashima: horned skull rock, Japanese castle, wooden buildings, piers and rocky shores.
- Núi Phú Sĩ: snow capped mountain, cherry trees, torii, paths and descent to ancient Wano.

Indoor dùng chung hướng dẫn: “Match Orange Town reference's elevated oblique aerial camera, delicate ink outlines, matte cel shaded color shapes, restrained texture, and natural hand painted colors. Use reference only for linework and viewpoint, completely replace circus design and layout. Full bleed wide 16:9, no sky, no characters, no text, pins, UI or borders. No 3D render, no straight down floor plan, no dollhouse panels.”

Các cảnh indoor gồm võ đường Ringo, xưởng gỗ Hakumai, nhà nông Kibi và tiệm bánh Piepie.


## Thriller Bark

Ảnh tạo bằng công cụ imagegen tích hợp. Ảnh tham chiếu trực tiếp là `assets/islands/thriller_bark.webp`.

Prompt dùng chung

> Use the main Thriller Bark artwork directly as the style reference. Thin natural ink outlines, matte anime 2D broad cel-shaded color shapes, muted blue-grey green and purple tones, restrained texture, elevated oblique overhead camera showing floors and walls. Create a closer navigable local map with connected paths and visible walkable floor. No people, text, pins, interface, border, 3D rendering, eye-level landscape, thick cartoon outlines or shiny plastic.

Các cảnh được tạo riêng

- `dead_forest` (submaps) — Dead Forest, twisted leafless trees, winding earthy paths, spiderwebs, broken carriage and ruined gate, clear walking ground.
- `graveyard_huts` (submaps) — Thriller Bark graveyard, crooked gravestones, mausoleums, iron fences, narrow stone paths, dead trees.
- `thriller_mansion` (submaps) — Hogback's large Gothic cathedral mansion, pointed towers, stained windows, courtyard, moat and bridge, surrounding leafless forest.
- `mast_castle` (submaps) — Mast Mansion rising as central main mast, Gothic tower palace, enormous rigging and sail, long exterior stairway, lower freezer entrance.
- `hogback_lab` (submaps) — Roof-open upper-floor medical laboratory of Hogback in a Gothic mansion, surgical table, jars, cabinets, research desk, empty stitched mannequin under sheet, wide stone floor paths.
- `perona_garden` (submaps) — Perona Wonder Garden inside Mast Mansion, eerie whimsical hedge garden, animal statues and stuffed toys, fountain, winding paths, Gothic adjoining chambers.
- `perona_room` (submaps) — Perona private bedroom in Mast Mansion, gothic pink bed, stuffed bears, wardrobe, dressing table, parasol, couch, wide wooden floor walkways.
- `tb_escape_ship` (submaps) — Small escape ship of Thriller Bark Pirates, black sails, BAT figurehead, wooden deck, stern cabin, rope ladders, misty sea, ship seen completely from elevated aerial angle.
- `tb_former_ship` (submaps) — Earlier conventional wooden pirate sailing ship used by Moria crew in Hogback flashback, modest conventional hull and mast, deck and cabin, subdued sea fog. Restrained illustrative reconstruction, no invented grand castle.
- `tb_mansion_hall` (indoors) — Inside Hogback mansion, large Gothic dining hall, long dining table, fireplace with secret passage, eerie portraits, adjoining corridor, high-angle walkable stone floor.
- `tb_moria_hall` (indoors) — Moria dance hall inside Mast Mansion, towering gothic vaulted hall, large chair platform, checker stone floor, long stairs, drapery and chandeliers.
- `tb_hogback_lab` (indoors) — Inside Hogback medical research laboratory, surgical workbench, jars and shelves, equipment and sketches, stitched mannequin under sheet, adjoining office, broad floor aisles, no gore.
- `tb_perona_bedroom` (indoors) — Inside Perona gothic bedroom, pink canopy bed, stuffed bears, lace curtains, dressing table, umbrella rack and wardrobe, large floor between furniture.
- `tb_wedding_chapel` (indoors) — Mast Mansion wedding chapel, gothic stained glass, altar, rows of benches, candle stands, wide central aisle and side aisles.
- `tb_oars_freezer` (indoors) — Mast Mansion gigantic cold storage vault built for Oars, huge empty stone slab, heavy chain winches, ice coated walls, enormous door, metal catwalks, broad floor.
- `ryuma_tower` — Ruined upper roof and Gothic tower of Hogback's mansion, flat rooftop fighting area and damaged laboratory entrance.

Tàu cũ và cách sắp xếp chi tiết nội thất là bố cục minh họa. Các địa điểm liên kết theo tuyến dinh thự Hogback, Wonder Garden và Mast Mansion.

## Zombie Thriller Bark

Nguồn danh sách là https://onepiece.fandom.com/wiki/Zombies. Hồ sơ gồm 96 mục, với biến thể trùng số và anime được ghi riêng trong `c.zombie`. Mỗi mục đều có PNG toàn thân để dùng trên map, indoor và hồ sơ nhân vật.

Các PNG mới được tạo bằng imagegen tích hợp. Prompt chung yêu cầu toàn thân, nền trong suốt, nét anime 2D mảnh, màu phẳng của Thriller Bark và giữ hình thể dễ đọc ở kích thước sprite. Các zombie được đánh số không có mô tả tạo hình riêng trong roster nên dùng các biến thể zombie theo nhóm; ảnh là diễn giải minh họa, không khẳng định là khung hình nguyên tác. Hạng và chỉ số trong ứng dụng được ước lượng theo nhóm wild, surprise, soldier, general, special và other để không còn badge `?`; đây là chỉ số gameplay của app, không phải xếp hạng chính thức trong truyện.

Các mô tả dùng cho từng ảnh

- `hippo_gentleman_c451_604` — Hippo Gentleman (zombie 28), upright patchwork anthropomorphic hippopotamus zombie, gentleman attire, top hat, sword and shield, characteristic broad hippo muzzle.
- `inuppe_c451_656` — Inuppe, small patchwork penguin zombie with a bulldog muzzle and floppy bulldog ears, short penguin flippers and feet, Sanji-like curled eyebrow and annoyed expression.
- `unigaro_c445_1519` — Unigaro, Thriller Bark elderly scruffy unicorn zombie, single horn and stitched patchwork horse body, thin legs, awkward original One Piece comic appearance.
- `mocdonald_c445_963` — MocDonald zombie 115, elderly animated leafless tree with long humanlike nose and wide mouth in trunk, human hands projecting from branches, roots for feet, small shrub at root base.
- `buhichuck_c446_159` — Buhichuck zombie 298, pig-like hunting trophy zombie protruding out of an ornate wall-mounted frame, mounted pig head with expressive snout, entire frame visible, object creature not humanoid.
- `rug_bear_c446_1281` — Rug Bear, white bearskin rug zombie, flat spread-out hide with bear head raised and four stretched limbs, stitched seams, entire rug visible.
- `wall_zombie_c452_1559` — Wall Zombie, rectangular patchwork wall section with human face and two long humanlike arms attached, stitched material and stone surface, complete wall segment visible.
- `jack_in_the_box_c448_675` — Jack-in-the-Box zombie 256, stitched eerie cartoon clown emerging from an open decorated jack-in-the-box, entire box and clown visible.
- `gyoro_c449_546` — Gyoro, tiny soldier zombie, single large eye in an oval head, miniature samurai-style costume, sword on back, entire short stitched body.
- `nin_c449_1057` — Nin, tiny soldier zombie, triangular head and pink-red body coloring, archer equipped with simple bow and arrows, short stitched body.
- `bao_c449_70` — Bao, tiny soldier zombie, yellow body with bucket-shaped square head, superhero-like costume and cape, short stitched body.
- `jigoro_c452_699` — Jigoro zombie 850, long black hair, toothbrush mustache, missing front tooth, bandaged head with nails, little bird attached to back of head, thick neck, yellow slogan T-shirt, red-black stomach band, broad metal hip band with two holes, hairy bare legs black socks sandals, swords.
- `tb_zombie_lola` — Lola warthog zombie, large pink stitched warthog bride with broad bony mouth, two tusks, red lipstick, tattered off-white wedding gown and veil with gold shoulder plates and corset.
- `tb_zombie_risky_brothers` — Risky Brothers zombie forms, TWO small patchwork squirrel zombies standing together, long bushy tails, stitched fur bodies, entire duo visible.
- `tb_penguin_zombie_duo` — Penguin Zombie Duo, TWO small stitched black-and-white penguins standing together, one with bow tie and one with top hat, simple full-body animal zombie duo.
- `tb_spider_mice` — Spider Mice, three little grey patchwork mice with spider legs and mouse heads, stitched bodies, small skull-like insignia, entire small group visible.
- `gill_bastar_c1096_505` — Gill Bastar in his Thriller Bark GENERAL ZOMBIE form, exactly four arms, extra pair and hands wrapped in bandages, torn green trench coat, purple pants, black hat, face partly hidden by white bandages, four pistols.
- `ganzui_c1096_487` — Ganzui in Thriller Bark zombie 889 form, patchwork human upper torso on ELEPHANT lower body, missing left eye, missing two front teeth, bandages, heavy armor with number 889, sword and shield.

Gill Bastar và Ganzui dùng hồ sơ zombie riêng để giữ hồ sơ lúc sống. Các chỉ số chưa có dữ liệu của hồ sơ mới để dấu hỏi.
