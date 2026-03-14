import type { Era } from "@/types";

export const ERAS: Era[] = [
  {
    id: "ancient-egypt",
    nameKo: "고대 이집트",
    nameEn: "Ancient Egypt",
    period: "3000 BC - 30 BC",
    emoji: "🏛️",
    description: "파라오와 피라미드의 시대",
    accentColor: "#d4a017",
    promptTemplate: `Setting: Ancient Egypt during the age of Pharaohs.
Scene elements: Pyramids of Giza, Nile river banks, massive stone temples with hieroglyphic walls, palm groves, desert landscape, obelisks.
Clothing: White linen garments, broad gold collar necklaces, kohl-lined eyes, pharaonic headdresses, gold jewelry, sandals.
Props: Papyrus scrolls, sacred ibis birds, golden sarcophagi, lotus flowers, hieroglyphic carvings.
Photo style: Shot as if a modern photographer traveled back in time with a high-end camera. Warm golden-hour lighting, rich warm tones, cinematic composition.`,
  },
  {
    id: "ancient-rome",
    nameKo: "고대 로마",
    nameEn: "Ancient Rome",
    period: "27 BC - 476 AD",
    emoji: "🏺",
    description: "로마 제국의 영광",
    accentColor: "#c4a882",
    promptTemplate: `Setting: Ancient Rome at the height of the Roman Empire.
Scene elements: Colosseum, Roman Forum, marble columned temples, aqueducts, cobblestone roads, grand villas with frescoed walls and fountains.
Clothing: Colorful togas and tunics with embroidered borders, golden laurel wreaths, leather sandals, bronze armor for soldiers, flowing stolas for women with jeweled fibula brooches.
Props: Roman coins, wine amphorae, olive branches, bronze shields, chariot wheels.
Photo style: Shot as if a modern photographer traveled back in time. Warm Mediterranean sunlight, rich earthy tones, cinematic depth of field. NOT a marble statue or sculpture.`,
  },
  {
    id: "joseon-dynasty",
    nameKo: "조선시대",
    nameEn: "Joseon Dynasty Korea",
    period: "1392 - 1897",
    emoji: "🏯",
    description: "선비와 한옥의 나라",
    accentColor: "#2d5a27",
    promptTemplate: `Setting: Joseon Dynasty Korea with traditional Korean architecture and culture.
Scene elements: Hanok houses with curved giwa tile roofs, Gyeongbokgung palace courtyards, Gwanghwamun gate, bamboo groves, lotus ponds, mountain landscapes with pine trees, Bukchon village streets.
Clothing: Hanbok - jeogori jackets with chima skirts for women, baji pants for men, dopo scholar robes, gat (horsehair) hats, binyeo hair pins, norigae ornaments, silk fabrics with delicate embroidery.
Props: Ink brushes and hanji paper, celadon pottery, wooden chests, folding screens with landscape paintings.
Photo style: Shot as if a modern photographer traveled back in time. Soft natural lighting, serene composition with negative space, muted earth tones and celadon greens.`,
  },
  {
    id: "renaissance",
    nameKo: "르네상스",
    nameEn: "Italian Renaissance",
    period: "1400 - 1600",
    emoji: "🎨",
    description: "예술과 과학의 부흥",
    accentColor: "#8b6914",
    promptTemplate: `Setting: Italian Renaissance Florence and Venice.
Scene elements: Domed basilicas like the Florence Cathedral, Palladian villas, loggia arcades, ornate fountains, Tuscan hills, artist workshops, palatial interiors with checkered marble floors.
Clothing: Doublets and hose for men, brocade gowns with puffed sleeves for women, velvet cloaks, berets, elaborate gold jewelry, ruffled collars, rich fabrics in deep reds and blues.
Props: Oil paintings on easels, marble sculptures in progress, compass and maps, leather-bound books, lutes, chalices of wine.
Photo style: Shot as if a modern photographer traveled back in time. Dramatic chiaroscuro lighting like a Caravaggio painting, rich warm tones, cinematic Renaissance atmosphere.`,
  },
  {
    id: "victorian-era",
    nameKo: "빅토리아 시대",
    nameEn: "Victorian Era England",
    period: "1837 - 1901",
    emoji: "🎩",
    description: "산업혁명과 영국의 황금기",
    accentColor: "#4a1942",
    promptTemplate: `Setting: Victorian-era London and English countryside.
Scene elements: Gothic Revival mansions, gaslit cobblestone streets, wrought iron fences, Big Ben clock tower, grand train stations with iron-and-glass roofs, ornate parlor rooms, botanical conservatories.
Clothing: Top hats and frock coats, waistcoats with pocket watches, bustle dresses with corsets, bonnets, parasols, white gloves, high collars, lace details.
Props: Leather-bound books, brass pocket watches, gas lamps, horse-drawn carriages, teapots and china cups, walking canes.
Photo style: Early photography aesthetic - sepia or muted tones, slight soft focus, studio portrait lighting. Like an authentic Victorian-era photograph with period-appropriate tonal quality.`,
  },
  {
    id: "japanese-colonial",
    nameKo: "일제강점기",
    nameEn: "Japanese Colonial Korea",
    period: "1910 - 1945",
    emoji: "📜",
    description: "저항과 독립운동의 시대",
    accentColor: "#5c4033",
    promptTemplate: `Setting: 1920s-1940s Korea under Japanese colonial rule (Gyeongseong/Seoul).
Scene elements: Japanese colonial government buildings alongside Korean traditional markets, old Seoul streetcar lines, Namdaemun area, brick schoolhouses, narrow alleyways, Japanese-style wooden houses next to hanok.
Clothing: Men in durumagi overcoats or early Western suits with fedora hats. Women in simplified hanbok or early modern Korean dress. Students in black school uniforms with round caps.
Props: Old newspapers, independence movement flags, worn books, streetcar tickets, wooden school desks.
Photo style: Vintage black-and-white or hand-tinted photograph. Aged film grain, sepia to muted tones, nostalgic and emotional documentary feel. Like an authentic 1930s photograph.`,
  },
  {
    id: "korea-1980s",
    nameKo: "1980년대 한국",
    nameEn: "1980s South Korea",
    period: "1980 - 1989",
    emoji: "📺",
    description: "민주화와 올림픽의 시대",
    accentColor: "#e53e3e",
    promptTemplate: `Setting: 1980s South Korea during democratization and Seoul Olympics era.
Scene elements: 1988 Seoul Olympic stadiums, early department stores, video rental shops, pojangmacha (street food tents), noraebang rooms, university campuses, arcade game rooms.
Clothing: Colorful padded jackets, college students in jeans and sneakers, protest headbands, Olympic tracksuits, big permed hair for women, oversized blazers with shoulder pads.
Props: VHS tapes, vinyl LP records, arcade game cabinets, Olympic torch, protest banners, early color TV sets, soju bottles at pojangmacha.
Photo style: 1980s analog film photography look - Kodak Gold or Fuji film colors, warm tones with slight color shifts, flash photography at night. Like a real candid photo from 1988 Seoul.`,
  },
  {
    id: "korea-1990s",
    nameKo: "1990년대 한국",
    nameEn: "1990s South Korea",
    period: "1990 - 1999",
    emoji: "💿",
    description: "X세대와 문화 폭발의 시대",
    accentColor: "#9f7aea",
    promptTemplate: `Setting: 1990s South Korea during the X-generation cultural explosion.
Scene elements: Apgujeong Rodeo Street boutiques, Hongdae busking streets, university areas (Sinchon), PC bang with CRT monitors, early convenience stores, noraebang rooms, video rental stores.
Clothing: Baggy jeans and crop tops, platform shoes, bucket hats, hip-hop fashion, school uniforms with loose socks, windbreakers, backwards caps, round sunglasses.
Props: CD players and jewel cases, pagers, early cell phones, Seo Taiji posters, film cameras, cassette tapes, skateboard.
Photo style: 1990s disposable camera or compact film camera aesthetic - flash photography, slightly washed-out colors, candid snapshot feel. Like a real photo from a 1990s Korean youth magazine.`,
  },
  {
    id: "retro-1980s",
    nameKo: "1980s 레트로",
    nameEn: "1980s Retro Synthwave",
    period: "1980 - 1989",
    emoji: "🕹️",
    description: "네온과 신스웨이브의 시대",
    accentColor: "#ff00ff",
    promptTemplate: `Setting: 1980s neon retro-futurism and synthwave world.
Scene elements: Miami Vice-style neon Art Deco buildings, arcade game cabinets, palm-lined boulevards at sunset, neon-lit shopping malls, boombox-era street corners, chrome sports cars.
Clothing: Leather jackets, neon windbreakers, leg warmers, headbands, aviator sunglasses, Members Only jackets, high-top sneakers, neon spandex.
Props: Boomboxes, neon signs, VHS tapes, cassette walkmans, Rubik's cubes, laser disc, DeLorean car.
Photo style: Shot with dramatic neon lighting - hot pink, electric blue, purple gradients. Cinematic night photography with neon reflections on wet streets. Like a high-end 1980s fashion editorial photograph.`,
  },
  {
    id: "cyberpunk-seoul",
    nameKo: "미래 서울",
    nameEn: "Cyberpunk Future Seoul",
    period: "2077+",
    emoji: "🤖",
    description: "네온과 기술의 미래 서울",
    accentColor: "#00e5ff",
    promptTemplate: `Setting: Cyberpunk futuristic Seoul in 2077.
Scene elements: Mega-tower versions of Lotte World Tower and Namsan Tower, floating hanok-inspired sky platforms, holographic Korean billboards, neon-lit Myeongdong alleyways stacked vertically, futuristic Gwanghwamun gate with energy shields, flying vehicles over Han River.
Clothing: Techwear with LED hanbok-inspired patterns, cybernetic augmentations, transparent visors with Korean HUD displays, armored jackets with traditional Korean embroidery, holographic norigae accessories.
Props: Holographic hangul displays, AR interfaces, hovering drones, neon Korean signage, futuristic soju bottles, AI-powered pojangmacha.
Photo style: Cinematic cyberpunk photography - high contrast neon lighting (cyan, magenta, purple), rain-slicked reflections, dramatic depth of field. Like a scene from a big-budget Korean sci-fi film.`,
  },
];

export function getEraById(id: string): Era | undefined {
  return ERAS.find((era) => era.id === id);
}
