const soloExhibitions = [
  { year: "2026", title: "Homage to Park Dong Jun 2026, Gallery Bundo, Daegu, Korea" },
  { year: "2025", title: "Eternal Seasons, The Trinity Gallery, Seoul, Korea" },
  { year: "2024", title: "Your Home Somewhere, POSCO THE SHARP Gallery, Seoul, Korea" },
  { year: "2024", title: "Time-Warp, Artrium Mori, Seongju, Korea" },
  { year: "2023", title: "Meditation of Time, DOT Museum, Busan, Korea" },
  { year: "2023", title: "Into a Time Frame, ARX Gallery, London, UK" },
  { year: "2022", title: "Silent Move, The Trinity Gallery, Seoul, Korea" },
  { year: "2021", title: "At the Moment, Artside Gallery, Seoul, Korea" },
  { year: "2021", title: "Listen to the Silence, SOUL Art Space, Busan, Korea" },
  { year: "2021", title: "LIM Chang Min Solo Exhibition, GS Caltex Yeulmaru Museum, Yeosu, Korea" },
  { year: "2020", title: "Borrowed Landscape, AB Gallery, Portland, USA" },
  { year: "2019", title: "Into a Time Frame, SOUL Art Space, Busan, Korea" },
  { year: "2019", title: "The Aesthetics of Slowness, Expo Art Gallery, Yeosu, Korea" },
];

const groupExhibitions = soloExhibitions.map((item) => ({ ...item }));
const soloExhibitionsKo = [
  "박동준을 기리며 2026, 갤러리분도, 대구, 대한민국",
  "영원한 계절, 더 트리니티 갤러리, 서울, 대한민국",
  "어딘가에 있는 당신의 집, 포스코 더샵갤러리, 서울, 대한민국",
  "타임 워프, 아트리움 모리, 성주, 대한민국",
  "시간의 명상, 닷 미술관, 부산, 대한민국",
  "시간의 틀 속으로, ARX 갤러리, 런던, 영국",
  "고요한 움직임, 더 트리니티 갤러리, 서울, 대한민국",
  "그 순간에, 아트사이드 갤러리, 서울, 대한민국",
  "침묵에 귀 기울이다, 소울아트스페이스, 부산, 대한민국",
  "임창민 개인전, GS칼텍스 예울마루 미술관, 여수, 대한민국",
  "차용된 풍경, AB 갤러리, 포틀랜드, 미국",
  "시간의 틀 속으로, 소울아트스페이스, 부산, 대한민국",
  "느림의 미학, 엑스포 아트 갤러리, 여수, 대한민국",
].map((title, index) => ({ year: soloExhibitions[index].year, title }));

window.portfolioContentDefaults = {
  exhibition: {
    title: "Exhibition Views",
    items: [
      { image: "exhibition/exhibition-01.webp", caption: "Jeju Museum of Art, 2021" },
      { image: "exhibition/exhibition-02.webp", caption: "George Rogers Park, 2020" },
      { image: "exhibition/exhibition-03.webp", caption: "Art Miami, view 06" },
      { image: "exhibition/exhibition-04.webp", caption: "Art Miami, view 07" },
      { image: "exhibition/exhibition-05.webp", caption: "Art Miami, view 08" },
      { image: "exhibition/exhibition-06.webp", caption: "Exhibition installation view" },
      { image: "exhibition/exhibition-07.webp", caption: "Abu Dhabi Art, 2018" },
      { image: "exhibition/exhibition-08.webp", caption: "Art fair installation, view 002" },
      { image: "exhibition/exhibition-09.webp", caption: "Art fair installation, view 004" },
      { image: "exhibition/exhibition-10.webp", caption: "Art fair installation, view 005" },
      { image: "exhibition/exhibition-11.webp", caption: "Art fair installation, view 006" },
      { image: "exhibition/exhibition-12.webp", caption: "Art fair installation, view 007" },
      { image: "exhibition/exhibition-13.webp", caption: "Artside Gallery, view 001" },
      { image: "exhibition/exhibition-14.webp", caption: "Artside Gallery, view 002" },
      { image: "exhibition/exhibition-15.webp", caption: "GS Caltex Yeulmaru Museum, view 001" },
      { image: "exhibition/exhibition-16.webp", caption: "GS Caltex Yeulmaru Museum, view 002" },
      { image: "exhibition/exhibition-17.webp", caption: "GS Caltex Yeulmaru Museum, view 003" },
      { image: "exhibition/exhibition-18.webp", caption: "GS Caltex Yeulmaru Museum, view 004" },
      { image: "exhibition/exhibition-19.webp", caption: "GS Caltex Yeulmaru Museum, view 005" },
      { image: "exhibition/exhibition-20.webp", caption: "Incheon International Airport installation" },
      { image: "exhibition/exhibition-21.webp", caption: "Exhibition overview" },
      { image: "exhibition/exhibition-22.webp", caption: "Jeju Museum of Art exhibition" },
      { image: "exhibition/exhibition-23.webp", caption: "POSCO THE SHARP Gallery, view 001" },
      { image: "exhibition/exhibition-24.webp", caption: "POSCO THE SHARP Gallery, view 002" },
      { image: "exhibition/exhibition-25.webp", caption: "POSCO THE SHARP Gallery, view 003" },
    ],
  },
  about: {
    name: "LIM Changmin",
    portrait: "profile.jpg",
    contact: {
      email: "nyapril@naver.com",
      addressKo: "대구광역시 남구 명덕로 104",
      addressEn: "104 Myeongdeok-ro, Nam-gu, Daegu, Korea",
    },
    biography: [
      "LIM Chang Min is a Korean media artist and Professor in the Department of Video & Animation at Keimyung University. His artistic practice explores the intersection of time, memory, landscape, and moving images through photography, video, and digital media.",
      "He has served as a juror for the Tashkent International Biennale in Uzbekistan, an executive committee member of the Gwangju Biennale, and a judge for the Korean National Assembly Video Content Awards. He was also a Visiting Professor at Portland State University in the United States.",
      "LIM's works have been exhibited at leading museums and institutions, including the National Museum of Modern and Contemporary Art, Korea (MMCA), Shanghai Museum of Contemporary Art (MoCA Shanghai), Seoul Museum of Art, and Daegu Art Museum. His works are included in museum and private collections and have been presented internationally in New York, Paris, Tokyo, Hong Kong, Dubai, Shanghai, London, and other cities.",
      "In recent years, he has collaborated with major organizations and corporations, including LG, ACE Bed, POSCO, GS Caltex, and Incheon International Airport, producing a wide range of public art and media art projects.",
    ],
    biographyKo: [
      "임창민은 대한민국의 미디어 아티스트이자 계명대학교 영상애니메이션학과 교수이다. 사진, 영상, 디지털 미디어를 통해 시간과 기억, 풍경과 움직이는 이미지가 만나는 지점을 탐구한다.",
      "우즈베키스탄 타슈켄트 국제비엔날레 심사위원, 광주비엔날레 실행위원, 대한민국 국회 영상콘텐츠대상 심사위원을 역임했으며, 미국 포틀랜드 주립대학교에서 방문교수로 활동했다.",
      "그의 작품은 국립현대미술관(MMCA), 상하이현대미술관(MoCA Shanghai), 서울시립미술관, 대구미술관 등 주요 미술관과 기관에서 전시되었다. 작품은 미술관과 개인 소장처에 소장되어 있으며, 뉴욕, 파리, 도쿄, 홍콩, 두바이, 상하이, 런던 등 세계 여러 도시에서 소개되었다.",
      "최근에는 LG, 에이스침대, 포스코, GS칼텍스, 인천국제공항 등 주요 기관 및 기업과 협업하여 다양한 공공미술과 미디어아트 프로젝트를 선보였다.",
    ],
    headings: {
      navAbout: "about",
      navExhibitions: "exhibitions",
      navCurrent: "current",
      soloExhibitions: "Selected Solo Exhibitions",
      groupExhibitions: "Selected Group Exhibitions",
      education: "Education",
      current: "Current",
    },
    soloExhibitions,
    soloExhibitionsKo,
    groupExhibitions,
    groupExhibitionsKo: soloExhibitionsKo.map((item) => ({ ...item })),
    education: [
      "MFA, Media Art Production, The City University of New York, USA",
      "MA, Art in Media, New York University, USA",
      "BFA, Fine Arts, Keimyung University, Republic of Korea",
    ],
    educationKo: [
      "미국 뉴욕시립대학교 미디어 아트 프로덕션 석사",
      "미국 뉴욕대학교 아트 인 미디어 석사",
      "대한민국 계명대학교 미술학 학사",
    ],
    current: [
      {
        heading: "Professor",
        lines: [
          "Department of Video & Animation",
          "College of Fine Arts, Keimyung University",
        ],
      },
      {
        heading: "Office",
        lines: [
          "Department of Video & Animation, College of Fine Arts (Susan Hall 103)",
          "Keimyung University 2139 Daemyeong-dong, Nam-gu, Daegu 42403, Korea",
        ],
      },
    ],
    currentKo: [
      {
        heading: "교수",
        lines: ["계명대학교 미술대학", "영상애니메이션학과"],
      },
      {
        heading: "연구실",
        lines: [
          "미술대학 영상애니메이션학과 (수산관 103호)",
          "대한민국 대구광역시 남구 대명동 2139, 계명대학교 (42403)",
        ],
      },
    ],
  },
  press: {
    items: [
      { title: "아리랑TV - [Arts Avenue 2018] Ep.11 - Into a Time Frame", titleEn: "Arirang TV - [Arts Avenue 2018] Ep.11 - Into a Time Frame", date: "2018. 03. 15", url: "https://youtu.be/mOYiATm2N_w?si=JEVk35p14BNXYN2n" },
      { title: "[문화요] 창 너머, 풍경에 머무는 시간 ❘ 갤러리분도 ‘임창민 전’", titleEn: "[Munhwayo] Beyond the Window, Time Spent in the Landscape | LIM Changmin at Gallery Bundo", date: "2026. 05. 08", url: "https://youtu.be/68AjGw-rsyA?si=X0Kb0ggDg1wiKaG_" },
      { title: "[MBN이 만난 작가] 사진과 영상을 결합하는 임창민 [MBN-i]", titleEn: "[Artists Meet MBN] LIM Changmin Combines Photography and Video [MBN-i]", date: "2021. 06. 11", url: "https://youtu.be/zq3z4SwZV1Y?si=zOLWzAtwN-2lDjFU" },
      { title: "더샵갤러리 STAY # 스페셜 아트 도슨트 강희", titleEn: "THE SHARP Gallery STAY # Special Art Docent Kang Hee", date: "2024. 03. 02", url: "https://youtu.be/0YSwA-OT2WA?si=g2UKSfvOtSi0cQyR" },
      { title: "TBC문화로 채움 - 미디어아트 작가 임창민", titleEn: "TBC Culture: Media Artist LIM Changmin", date: "2022. 12. 15", url: "https://www.youtube.com/watch?v=XeaYo-8HW-o" },
      { title: "임창민의 사진과 영상의 결합 / 월간 「사진예술」 (11월호)", titleEn: "LIM Changmin's Fusion of Photography and Video / Photography Art Monthly (November Issue)", date: "2021. 11. 24", url: "https://youtu.be/TrUgYU4q1F4?si=eJntszECJBEOCj45" },
      { title: "[전시 따라잡기] 임창민 개인전…갤러리분도 22일까지", titleEn: "[Exhibition Highlights] LIM Changmin Solo Exhibition at Gallery Bundo Through the 22nd", date: "2026.05.05", url: "https://www.idaegu.co.kr/news/articleView.html?idxno=547047" },
      { title: "사진과 동영상으로 빚어낸 정중동의 미학…homage to 박동준 2026_임창민 展", titleEn: "The Aesthetics of Movement in Stillness Through Photography and Video: Homage to Park Dong Jun 2026, LIM Changmin", date: "2026. 04. 27", url: "https://www.yeongnam.com/web/view.php?key=20260427029379416" },
      { title: "고요 속 흐름을 담다···미디어아티스트 임창민 ‘Homage to 박동준’展, 대구 갤러리분도서 개막", titleEn: "Capturing Flow Within Stillness: Media Artist LIM Changmin's Homage to Park Dong Jun Opens at Gallery Bundo, Daegu", date: "2026. 04. 15", url: "https://www.kbmaeil.com/article/20260415500542" },
      { title: "\"멈춰 있는 듯 흐르는 자연의 시간\"…임창민 '이터널 시즌즈'展", titleEn: "\"Nature's Time Flows as If Standing Still\": LIM Changmin's Eternal Seasons Exhibition", date: "2025. 07. 14", url: "https://www.news1.kr/life-culture/performance-exhibition/5844622" },
      { title: "세계 곳곳의 풍경, 한 화면에 엮인 영원한 계절의 사유, 미디어 아티스트 임창민 개인전《Eternal Seasons : INTO A TIME FRAME》展", titleEn: "Landscapes from Around the World and Reflections on Eternal Seasons in One Frame: LIM Changmin's Solo Exhibition Eternal Seasons: INTO A TIME FRAME", date: "2025. 07. 12", url: "https://www.ikoreanspirit.com/news/articleView.html?idxno=80743" },
      { title: "아트리움 모리, 미디어 아티스트 임창민 작가 개인전 'Time-warp' 개최", titleEn: "Artrium Mori Presents Media Artist LIM Changmin's Solo Exhibition Time-Warp", date: "2024. 07. 07", url: "https://www.yeongnam.com/web/view.php?key=20240703010000419" },
      { title: "성주 아트리움모리, 미디어 아티스트 임창민 개인전 ‘타임워프(Time-warp)’", titleEn: "Media Artist LIM Changmin's Solo Exhibition Time-Warp at Artrium Mori, Seongju", date: "2024. 07. 03", url: "https://www.imaeil.com/page/view/2024070312030394061" },
    ],
  },
};

window.pressEnglishTitle = (item) => {
  if (typeof item.titleEn === "string") return item.titleEn.trim();
  return window.portfolioContentDefaults.press.items.find((entry) => entry.title === item.title)?.titleEn || "";
};

window.resolveKoreanAbout = (saved, key) => {
  const defaults = window.portfolioContentDefaults.about;
  const koreanKey = `${key}Ko`;
  if (Array.isArray(saved?.[koreanKey])) return saved[koreanKey];
  if (!Array.isArray(saved?.[key])) return defaults[koreanKey];
  const normalize = (items) => JSON.stringify(items, (field, value) =>
    field === "year" ? String(value) : typeof value === "string" ? value.toLowerCase() : value);
  return normalize(saved[key]) === normalize(defaults[key]) ? defaults[koreanKey] : [];
};

window.sortPressItemsByDate = (items) => {
  const dateOrder = (value) => {
    const match = /^\s*(\d{4})\D+(\d{1,2})\D+(\d{1,2})\s*$/.exec(String(value ?? ""));
    if (!match) return 0;
    const [, year, month, day] = match.map(Number);
    if (month < 1 || month > 12 || day < 1 || day > 31) return 0;
    return year * 10000 + month * 100 + day;
  };

  return (Array.isArray(items) ? items : [])
    .map((item, index) => ({ item, index, date: dateOrder(item.date) }))
    .sort((a, b) => b.date - a.date || a.index - b.index)
    .map(({ item }) => item);
};
