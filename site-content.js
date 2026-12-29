const soloExhibitionEntries = [
  ["2026", "임창민전 [Homage to 박동준 2026], 대구", "LIM Chang Min: Homage to Park Dong Jun 2026, Daegu, Korea"],
  ["2025", "Eternal Seasons, 더 트리니티 갤러리, 서울", "Eternal Seasons, The Trinity Gallery, Seoul, Korea"],
  ["2024", "어딘가의 당신의 집, 포스코 더샵 갤러리, 서울", "Your Home Somewhere, POSCO THE SHARP Gallery, Seoul, Korea"],
  ["2024", "Time-Warp, 아트리움 모리, 성주", "Time-Warp, Artrium Mori, Seongju, Korea"],
  ["2023", "시간의 사색, 디오티미술관, 부산", "Meditation on Time, DOT Museum, Busan, Korea"],
  ["2023", "Into a Time Frame: Lim Chang Min, ARX Gallery, 런던", "Into a Time Frame: Lim Chang Min, ARX Gallery, London, UK"],
  ["2022", "SILENT MOVE, 더 트리니티 갤러리, 서울", "SILENT MOVE, The Trinity Gallery, Seoul, Korea"],
  ["2021", "At the Moment, 아트사이드갤러리, 서울", "At the Moment, Artside Gallery, Seoul, Korea"],
  ["2021", "Listen to the Silence, 소올아트스페이스, 부산", "Listen to the Silence, SOUL Art Space, Busan, Korea"],
  ["2021", "임창민전, GS칼텍스 예울마루 미술관, 여수", "LIM Chang Min Solo Exhibition, GS Caltex Yeulmaru Museum, Yeosu, Korea"],
  ["2020", "Borrowed Landscape, AB Gallery, 포틀랜드", "Borrowed Landscape, AB Gallery, Portland, USA"],
  ["2019", "Into a Time Frame, 소올아트스페이스, 부산", "Into a Time Frame, SOUL Art Space, Busan, Korea"],
  ["2019", "느림의 미학, 여수세계박람회 한국관, 엑스포아트갤러리, 여수", "The Aesthetics of Slowness, Korea Pavilion, Yeosu Expo, Expo Art Gallery, Yeosu, Korea"],
  ["2018", "Winter Frame, 신세계갤러리, 광주", "Winter Frame, Shinsegae Gallery, Gwangju, Korea"],
  ["2018", "임창민 초대전, 현대백화점 H갤러리, 대구", "LIM Chang Min: Invitational Exhibition, Hyundai Department Store H Gallery, Daegu, Korea"],
  ["2018", "To Somewhere, 수에뇨339, 서울", "To Somewhere, Sueno339, Seoul, Korea"],
  ["2018", "Into a Time Frame, LG 사이언스파크, 서울", "Into a Time Frame, LG Science Park, Seoul, Korea"],
  ["2017", "Into a Time Frame Series, 갤러리분도, 대구", "Into a Time Frame Series, Gallery Bundo, Daegu, Korea"],
  ["2017", "임창민전, Gallery LEE & BAE, 부산", "LIM Chang Min Solo Exhibition, Gallery LEE & BAE, Busan, Korea"],
  ["2017", "Lim Chang Min Solo Show, Art Central, 홍콩", "Lim Chang Min Solo Show, Art Central, Hong Kong"],
  ["2016", "Into a Time Frame, Space B, 대구", "Into a Time Frame, Space B, Daegu, Korea"],
  ["2015", "시간적 형태, Museum of Contemporary Art Shanghai (MoCA Shanghai), 상하이", "Temporal Forms, Museum of Contemporary Art Shanghai (MoCA Shanghai), Shanghai, China"],
  ["2014", "임창민전, 갤러리분도, 대구", "LIM Chang Min Solo Exhibition, Gallery Bundo, Daegu, Korea"],
  ["2011", "기억공작소_임창민전, 봉산문화회관, 대구", "Memory Workshop: LIM Chang Min, Bongsan Cultural Center, Daegu, Korea"],
  ["2003", "갤러리 룩스 기획 초대 개인전_Out of Control, 갤러리 룩스, 서울", "Gallery Lux Invitational Solo Exhibition: Out of Control, Gallery Lux, Seoul, Korea"],
  ["2000", "Unsinkable Desire, 80 Washington East Gallery, 뉴욕", "Unsinkable Desire, 80 Washington East Gallery, New York, USA"],
];

const groupExhibitionEntries = [
  ["2025", "여수국제미술제 《파편의 섬: 해상도(海上圖) 365》, 여수", "Yeosu International Art Festival, Island of Fragments: 365 Days of Seascapes, Yeosu, Korea"],
  ["2025", "그림으로 마음 이음전, 인당미술관, 대구", "Connecting Hearts Through Art, Indang Museum, Daegu, Korea"],
  ["2024", "Space of Meditation (임창민·황선태 2인전), 더 트리니티, 그랜드 하얏트, 서울", "Space of Meditation, a two-person exhibition with Lim Chang Min and Hwang Sun-tae, The Trinity, Grand Hyatt, Seoul, Korea"],
  ["2024", "시간의 풍경전, 뮤즈세움 갤러리, 울산", "Landscapes of Time, Muse Seum Gallery, Ulsan, Korea"],
  ["2023", "회화 아닌 Not Paintings, 대구미술관, 대구", "Not Paintings, Daegu Art Museum, Daegu, Korea"],
  ["2023", "초월시공, 갤러리 그림손, 서울", "Transcending Time and Space, Gallery Grimson, Seoul, Korea"],
  ["2023", "아트바캉스: 오아시스, 대전신세계갤러리, 대전", "Art Vacance: Oasis, Daejeon Shinsegae Gallery, Daejeon, Korea"],
  ["2022", "DIGITAL STORY, 국립현대미술관, 청주", "DIGITAL STORY, National Museum of Modern and Contemporary Art, Cheongju, Korea"],
  ["2022", "오늘의 풍경, 2022 아트랩범어 기획전, 아트랩범어, 대구", "Today's Landscape, 2022 Art Lab Beomeo Curated Exhibition, Art Lab Beomeo, Daegu, Korea"],
  ["2021", "Post Modernity: Modernity, 제주도립미술관, 제주", "Post Modernity: Modernity, Jeju Museum of Art, Jeju, Korea"],
  ["2021", "Far-off Memories, POSCO Gallery, 포항", "Far-off Memories, POSCO Gallery, Pohang, Korea"],
  ["2021", "Connected Worlds, 경남도립미술관, 창원", "Connected Worlds, Gyeongnam Art Museum, Changwon, Korea"],
  ["2020", "시간을 담은 풍경, 신세계갤러리, 대구", "Landscapes Holding Time, Shinsegae Gallery, Daegu, Korea"],
  ["2020", "꿈의 색, 꿈의 빛, 어울아트센터, 대구", "Colors of Dreams, Light of Dreams, Eoul Art Center, Daegu, Korea"],
  ["2019", "그리하여 마음이 깊어짐을 느낍니다, 사비나미술관, 서울", "And Thus I Feel My Heart Deepening, Savina Museum of Contemporary Art, Seoul, Korea"],
  ["2019", "불안의 서, 경남도립미술관, 창원", "The Book of Anxiety, Gyeongnam Art Museum, Changwon, Korea"],
  ["2019", "일상의 경계, 디오티미술관, 부산", "The Boundaries of Everyday Life, DOT Museum, Busan, Korea"],
  ["2019", "Daily Landscape, 분도갤러리+에이스에비뉴, 대구", "Daily Landscape, Gallery Bundo + ACE Avenue, Daegu, Korea"],
  ["2019", "MOVEMENT, 갤러리 그림손, 서울", "MOVEMENT, Gallery Grimson, Seoul, Korea"],
  ["2019", "100 Movies 100 Artists전, 롯데에비뉴엘아트홀, 서울", "100 Movies 100 Artists, Lotte Avenuel Art Hall, Seoul, Korea"],
  ["2018", "ARTSIDE with SIMONE MICHELI, 아트사이드갤러리, 서울", "ARTSIDE with SIMONE MICHELI, Artside Gallery, Seoul, Korea"],
  ["2018", "과거의 미래-마스터피스전, 갤러리나우, 서울", "Future of the Past: Masterpieces, Gallery Now, Seoul, Korea"],
  ["2018", "익숙하거나, 혹은 낯선, 교보아트스페이스, 서울", "Familiar, or Perhaps Unfamiliar, Kyobo Art Space, Seoul, Korea"],
  ["2018", "차경전, 이천시립월전미술관, 이천", "Borrowed Scenery, Icheon Woljeon Museum of Art, Icheon, Korea"],
  ["2018", "(평창올림픽기념) 강원, 더 스토리, 강릉아트센터, 강릉", "Gangwon: The Story, in Commemoration of the PyeongChang Olympics, Gangneung Arts Center, Gangneung, Korea"],
  ["2018", "재단 출범 전시 ‘행복 줌’, 어울아트센터, 대구", "Foundation Launch Exhibition: A Zoom of Happiness, Eoul Art Center, Daegu, Korea"],
  ["2018", "백화점(百畵店)전, 양주시립장욱진미술관, 양주", "Department Store (百畵店), Yangju Chang Ucchin Museum of Art, Yangju, Korea"],
  ["2018", "기억정원, 자갈마당 아트스페이스, 대구", "Garden of Memory, Jagalma-dang Art Space, Daegu, Korea"],
  ["2017", "모든 것을 기억하는 물, 제주 김창열미술관, 제주", "Water That Remembers Everything, Jeju Kim Tschang-Yeul Museum, Jeju, Korea"],
  ["2017", "Think Different, Live Different, JJ중정갤러리, 서울", "Think Different, Live Different, JJ Joongjung Gallery, Seoul, Korea"],
  ["2017", "바람(風), 광주신세계갤러리, 광주", "Wind, Gwangju Shinsegae Gallery, Gwangju, Korea"],
  ["2017", "Ever Green Ever Blue, 더 트리니티 & 메트로 갤러리", "Ever Green Ever Blue, The Trinity & Metro Gallery"],
  ["2016", "Dubai Photo Exhibition, Dubai Design District, 두바이", "Dubai Photo Exhibition, Dubai Design District, Dubai, UAE"],
  ["2016", "To Be Continued, Museum of Contemporary Art Shanghai (MoCA Shanghai), 상하이", "To Be Continued, Museum of Contemporary Art Shanghai (MoCA Shanghai), Shanghai, China"],
  ["2016", "ACT 페스티벌, 국립아시아문화전당, 광주", "ACT Festival, Asia Culture Center, Gwangju, Korea"],
  ["2016", "아트바캉스전, 광주신세계갤러리, 광주", "Art Vacance, Gwangju Shinsegae Gallery, Gwangju, Korea"],
  ["2016", "빛의 바다전, 인천신세계갤러리, 인천", "Sea of Light, Incheon Shinsegae Gallery, Incheon, Korea"],
  ["2016", "디지털산수인, 포항시립미술관, 포항", "Digital Landscape: Sansuin, Pohang Museum of Steel Art, Pohang, Korea"],
  ["2015", "강정현대미술제, 디아크, 대구", "Gangjeong Contemporary Art Festival, The ARC, Daegu, Korea"],
  ["2015", "현대미술박물관에 스며들다, 경기도박물관, 경기도", "Infiltrating the Museum of Contemporary Art, Gyeonggi Provincial Museum, Gyeonggi-do, Korea"],
  ["2014", "감성미디어전 Mind Space, 클레이아크미술관, 김해", "Emotional Media: Mind Space, Clayarch Gimhae Museum, Gimhae, Korea"],
  ["2014", "광주국제미디어페스티벌, 미래의 빛 Light of the Future, 광주문화재단", "Gwangju International Media Festival: Light of the Future, Gwangju Cultural Foundation, Gwangju, Korea"],
  ["2014", "이야기하는 사물, 광주신세계갤러리", "Speaking Objects, Gwangju Shinsegae Gallery, Gwangju, Korea"],
  ["2013", "GIFT FROM PRESENT, 서울스퀘어 미디어캔버스, 서울", "GIFT FROM PRESENT, Seoul Square Media Canvas, Seoul, Korea"],
  ["2013", "Better than Universe, 대구예술발전소, 대구", "Better than Universe, Daegu Art Factory, Daegu, Korea"],
  ["2013", "배종헌·임창민 2인전, 봉산문화예술회관, 대구", "Two-person exhibition with Bae Jong-heon and Lim Chang Min, Bongsan Cultural Center, Daegu, Korea"],
  ["2013", "예술, 창조공간에 들다, 대구문화예술회관, 대구", "Art Enters a Creative Space, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2012", "실험적 프로젝트, 대구예술발전소, 대구", "Experimental Project, Daegu Art Factory, Daegu, Korea"],
  ["2012", "삶+소통 2012: 영상예술의 도시-대구, 국립대구박물관, 대구", "Life + Communication 2012: Daegu, City of Moving Image Art, Daegu National Museum, Daegu, Korea"],
  ["2012", "한기숙갤러리 개관 10주년 특별전, 한기숙갤러리, 대구", "10th Anniversary Exhibition, Han Ki-sook Gallery, Daegu, Korea"],
  ["2012", "현대 미디어 아트전, 대안공간 스페이스가창, 대구", "Contemporary Media Art, Alternative Space Space Gachang, Daegu, Korea"],
  ["2012", "Smart Media Art전, 국민아트갤러리, 서울", "Smart Media Art, Kookmin Art Gallery, Seoul, Korea"],
  ["2012", "Dartist전, 대구미술관, 대구", "Dartist, Daegu Art Museum, Daegu, Korea"],
  ["2011", "Digital Artexmoda, 경북대학교 미술관, 대구", "Digital Artexmoda, Kyungpook National University Art Museum, Daegu, Korea"],
  ["2011", "파라테크놀로지, 포항시립미술관, 포항", "Paratechnology, Pohang Museum of Steel Art, Pohang, Korea"],
  ["2011", "Cityscape of Daegu, 국립대구박물관, 대구", "Cityscape of Daegu, Daegu National Museum, Daegu, Korea"],
  ["2011", "Now in Daegu 2011, 2011 세계육상경기 기념 특별전시장, 대구", "Now in Daegu 2011, Special Exhibition for the 2011 World Athletics Championships, Daegu, Korea"],
  ["2011", "Trans-, Trans-, Transition: A detour to Paju City, 메이크샵아트스페이스, 파주", "Trans-, Trans-, Transition: A Detour to Paju City, Makeshop Art Space, Paju, Korea"],
  ["2011", "Another Landscape, 봉산문화예술회관, 대구", "Another Landscape, Bongsan Cultural Center, Daegu, Korea"],
  ["2010", "창조공동체를 위하여전, 서울산업대학교 100주년 기념관갤러리, 서울", "For a Creative Community, Seoul National University of Science and Technology Centennial Gallery, Seoul, Korea"],
  ["2010", "Digital Artexmoda, 경북대학교 미술관, 대구", "Digital Artexmoda, Kyungpook National University Art Museum, Daegu, Korea"],
  ["2009", "청년미술프로젝트, KT&G 특별전시장, 대구", "Young Artists Project, KT&G Special Exhibition Hall, Daegu, Korea"],
  ["2009", "미술 사람을 보다전, 봉산문화회관, 대구", "Art Looks at People, Bongsan Cultural Center, Daegu, Korea"],
  ["2009", "Deconstruction vs. Construction, 김영섭화랑, 서울", "Deconstruction vs. Construction, Kim Young-seop Gallery, Seoul, Korea"],
  ["2008", "Colorful Convergence, 경북대학교 미술관, 대구", "Colorful Convergence, Kyungpook National University Art Museum, Daegu, Korea"],
  ["2007", "Le Monde New Media Art Exhibition, 베아트센터, 경기도", "Le Monde New Media Art Exhibition, BeArt Center, Gyeonggi-do, Korea"],
  ["2007", "현대조각과 뉴미디어전, 의정부 예술의전당, 의정부", "Contemporary Sculpture and New Media, Uijeongbu Arts Center, Uijeongbu, Korea"],
  ["2007", "대구국제뉴미디어아트페스티벌, 대구문화예술회관, 대구", "Daegu International New Media Art Festival, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2007", "오픈 스튜디오 페스티벌, 대구 봉산문화회관, 대구", "Open Studio Festival, Bongsan Cultural Center, Daegu, Korea"],
  ["2007", "무_로부터 From Nothingness, 대구문화예술회관, 대구", "From Nothingness, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2006", "대한민국 청년비엔날레, 대구문화예술회관, 대구", "Korea Young Artists Biennale, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2006", "뉴프론티어전: 시민예술_영상, 행위, 월곡공원, 대구", "New Frontier: Citizen Art—Video and Performance, Wolgok Park, Daegu, Korea"],
  ["2006", "대구국제뉴미디어아트페스티벌, 대구문화예술회관, 대구", "Daegu International New Media Art Festival, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2006", "SPECTRUM Light전, 성남아트센터, 분당", "SPECTRUM Light, Seongnam Arts Center, Bundang, Korea"],
  ["2006", "미술관 페스티벌, 서울시립미술관, 서울", "Museum Festival, Seoul Museum of Art, Seoul, Korea"],
  ["2006", "Navigate전, 대구문화예술회관, 대구", "Navigate, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2006", "Daegu Contemporary Art Exhibition, 대구시민회관 전시실, 대구", "Daegu Contemporary Art Exhibition, Daegu Civic Center Exhibition Hall, Daegu, Korea"],
  ["2006", "Seoul remains, 인사동 선아트센터, 서울", "Seoul Remains, Sun Art Center, Insadong, Seoul, Korea"],
  ["2005", "문예진흥기금 공모 선정작가 초대전, 대구문화예술회관, 대구", "Selected Artists Invitational Exhibition, Arts Council Korea Grant Program, Daegu Culture and Arts Center, Daegu, Korea"],
  ["2005", "청계천을 거닐다전, 서울시립미술관, 서울", "A Walk Along Cheonggyecheon, Seoul Museum of Art, Seoul, Korea"],
  ["2005", "A Parallel History-2005 시안미술관 특별전, 시안미술관, 대구", "A Parallel History 2005, Special Exhibition, Sian Museum of Art, Daegu, Korea"],
  ["2005", "30 YEARS MESSAGE전, 대구문화예술회관, 대구", "30 YEARS MESSAGE, Daegu Culture and Arts Center, Daegu, Korea"],
];

const toExhibitions = (entries, titleIndex) => entries.map(([year, ...titles]) => ({
  year,
  title: titles[titleIndex],
}));
const soloExhibitions = toExhibitions(soloExhibitionEntries, 1);
const soloExhibitionsKo = toExhibitions(soloExhibitionEntries, 0);
const groupExhibitions = toExhibitions(groupExhibitionEntries, 1);
const groupExhibitionsKo = toExhibitions(groupExhibitionEntries, 0);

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
    name: "LIM CHANG-MIN",
    portrait: "profile.jpg",
    contact: {
      email: "nyapril@naver.com",
      addressKo: "대구광역시 남구 명덕로 104",
      addressEn: "104 Myeongdeok-ro, Nam-gu, Daegu, Korea",
    },
    biography: [
      "LIM Chang Min is a media artist and educator whose practice explores the relationships between time and memory, and space and landscape through photography, video, and digital media. By combining still photographs with moving images, he has developed visual narratives where reality and representation, static landscapes, and the passage of time intersect. He is particularly attentive to the temporality and layers of memory embedded in everyday spaces, and continues to expand the formal possibilities of photography and video as distinct media.",
      "His work has been presented at major museums and institutions in Korea and abroad, including the National Museum of Modern and Contemporary Art, Korea (MMCA), MoCA Shanghai, the Seoul Museum of Art, and the Daegu Art Museum. He has exhibited in cities around the world, including New York, Paris, Tokyo, Hong Kong, Dubai, Shanghai, and London. His works are held in museum and private collections in Korea and internationally.",
      "In recent years, he has collaborated with major companies and public institutions, including LG, ACE BED, POSCO, GS Caltex, and Incheon International Airport, on public art and media art projects using photography, video, and digital media.",
      "Alongside his artistic practice, he has served as a juror for the Tashkent International Biennale and the Korea National Assembly Video Content Awards, and as an advisory committee member for the Gwangju Biennale. He was a Visiting Professor at Portland State University in the United States. He is currently a professor in the Department of Video & Animation at Keimyung University, continuing his creative and educational work exploring the relationships between art and technology, image and time.",
    ],
    biographyKo: [
      "임창민(Lim Chang Min)은 사진과 영상, 디지털 미디어를 기반으로 시간과 기억, 공간과 풍경의 관계를 탐구하는 미디어 아티스트이자 교육자이다. 정지된 사진과 움직이는 이미지의 결합을 통해 현실과 재현, 정적 풍경과 시간의 흐름이 교차하는 시각적 서사를 구축해 왔다. 특히 일상적인 공간에 내재된 시간성과 기억의 층위에 주목하며, 사진과 영상이라는 서로 다른 매체의 조형적 가능성을 확장하는 작업을 지속하고 있다.",
      "그의 작품은 국립현대미술관(MMCA), 상하이현대미술관(MoCA Shanghai), 서울시립미술관, 대구미술관 등 국내외 주요 미술관과 기관에서 소개되었다. 뉴욕, 파리, 도쿄, 홍콩, 두바이, 상하이, 런던 등 세계 여러 도시에서 전시를 개최했으며, 작품은 국내외 미술관 및 개인 컬렉션에 소장되어 있다.",
      "최근에는 LG, 에이스침대, 포스코, GS칼텍스, 인천국제공항 등 주요 기업 및 공공기관과 협업하며 사진과 영상, 디지털 미디어를 활용한 공공미술 및 미디어아트 프로젝트를 진행해 왔다.",
      "작가로서의 활동과 더불어 타슈켄트 국제비엔날레 심사위원, 광주비엔날레 자문위원, 대한민국 국회 영상콘텐츠대상 심사위원 등을 역임했으며, 미국 포틀랜드 주립대학교(Portland State University) 방문교수로 활동했다. 현재 계명대학교 영상애니메이션과 교수로 재직하며 예술과 기술, 이미지와 시간의 관계를 탐구하는 창작 및 교육 활동을 이어가고 있다.",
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
    groupExhibitionsKo,
    education: [
      "MFA, Media Art Production, The City University of New York, USA",
      "MFA, Studio Art, New York University, USA",
      "BFA, College of Fine Arts, Keimyung University, Korea",
    ],
    educationKo: [
      "미국 뉴욕시립대학교 미디어아트 프로덕션 석사",
      "미국 뉴욕대학교 스튜디오아트 석사",
      "계명대학교 미술대학 학사",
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
