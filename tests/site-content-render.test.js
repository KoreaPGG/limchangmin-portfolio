const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const defaultsSource = fs.readFileSync("site-content.js", "utf8");
const siteSource = fs.readFileSync("site.js", "utf8");

async function render(page, savedContent, works = [], preferredLanguage = "en", aboutContent = null, pressContent = null, testState = {}) {
  const app = { innerHTML: "" };
  const image = { addEventListener() {} };
  const videoPlayer = {
    addEventListener() {},
    style: { removeProperty() {}, setProperty() {} },
  };
  const videoStatus = { textContent: "" };
  const hero = { classList: { add() {}, remove() {} } };
  const backgroundVideo = {
    clientWidth: 1280,
    clientHeight: 832,
    style: { setProperty() {} },
    closest: () => hero,
    getAttribute: (name) => name === "src" ? backgroundVideo.src || null : null,
    addEventListener() {},
    load() {},
    play: async () => {},
  };
  const retryButton = { addEventListener() {}, hidden: true };
  const dialog = {
    querySelector: () => image,
    addEventListener() {},
  };
  const videoDialog = {
    querySelector: (selector) => selector === ".video-lightbox-player" ? videoPlayer : videoStatus,
    addEventListener() {},
    style: { removeProperty() {} },
  };
  const window = {
    portfolioWorks: works,
    addEventListener() {},
    worksStore: {
      configured: true,
      assetPath: (path) => `/assets/${path}`,
      list: async () => works,
      getContent: async (key) => {
        if (key === "about" && page !== "about" && page !== "contact") return aboutContent;
        if (key === "press" && page === "about") return pressContent;
        return key === (page === "work" ? "exhibition" : page === "contact" ? "about" : page) ? savedContent : null;
      },
    },
  };
  const context = vm.createContext({
    window,
    URL,
    sessionStorage: {
      getItem: (key) => key === "home-video" ? testState.previousBackgroundVideo || null : null,
      setItem: (key, value) => {
        if (key === "home-video") testState.selectedBackgroundVideo = value;
      },
    },
    IntersectionObserver: class {
      observe() {}
    },
    console: { error() {}, warn() {} },
    localStorage: { getItem: () => preferredLanguage, setItem() {} },
    document: {
      documentElement: { classList: { add() {} } },
      body: { dataset: { page } },
      querySelector: (selector) => ({
        "#app": app,
        ".work-lightbox": dialog,
        ".video-lightbox": videoDialog,
        ".hero-video": backgroundVideo,
        ".hero-retry": retryButton,
      })[selector],
      querySelectorAll: () => [],
    },
  });
  vm.runInContext(defaultsSource, context);
  vm.runInContext(siteSource, context);
  await new Promise(setImmediate);
  return app.innerHTML;
}

test("About renders saved text as escaped content", async () => {
  const window = { portfolioWorks: [] };
  const context = vm.createContext({ window });
  vm.runInContext(defaultsSource, context);
  const about = window.portfolioContentDefaults.about;
  const html = await render("about", {
    ...about,
    name: "<script>not markup</script>",
    biography: ["A & B"],
  });

  assert.match(html, /<h1>&lt;script&gt;not markup&lt;\/script&gt;<\/h1>/);
  assert.match(html, /<p>A &amp; B<\/p>/);
});

test("Press ignores unsafe saved URLs while keeping the item title", async () => {
  const window = { portfolioWorks: [] };
  const context = vm.createContext({ window });
  vm.runInContext(defaultsSource, context);
  const press = window.portfolioContentDefaults.press;
  const html = await render("press", {
    ...press,
    items: [{ title: "Unsafe link", date: "2026", url: "javascript:alert(1)" }],
  });

  const item = html.match(/<li class="press-item">[\s\S]*?<\/li>/)?.[0];
  assert.ok(item);
  assert.match(item, /Unsafe link/);
  assert.doesNotMatch(item, /href=/);
});

test("Press renders newest items first across supported date formats", async () => {
  const html = await render("press", {
    items: [
      { title: "Older item", date: "2018. 03. 15", url: "https://example.com/old" },
      { title: "Newer item", date: "2026-05-08", url: "https://example.com/new" },
      { title: "Undated item", date: "date unknown", url: "https://example.com/unknown" },
    ],
  });

  assert.ok(html.indexOf("Newer item") < html.indexOf("Older item"));
  assert.ok(html.indexOf("Older item") < html.indexOf("Undated item"));
});

test("Press normalizes date display while keeping the flat list", async () => {
  const html = await render("press", {
    items: [
      { title: "Earlier year", date: "2025-07-14", url: "https://example.com/2025" },
      { title: "Later year", date: "2026-05-08", url: "https://example.com/2026" },
    ],
  });

  assert.doesNotMatch(html, /press-year/);
  assert.match(html, /<ul class="press-list">/);
  assert.match(html, /<time datetime="2026-05-08">2026\. 05\. 08<\/time>/);
});

test("Press translates existing and custom titles while retaining untranslated originals", async () => {
  const window = {};
  vm.runInContext(defaultsSource, vm.createContext({ window }));
  const original = window.portfolioContentDefaults.press.items[1];
  const saved = { items: [
    { title: original.title, date: original.date, url: original.url },
    { title: "새 기사", titleEn: 'New & "news"', date: "2025-01-01", url: "https://example.com" },
    { title: "번역 없는 기사", date: "2024-01-01", url: "https://example.com" },
  ] };
  const english = await render("about", null, [], "en", null, saved);
  const korean = await render("about", null, [], "ko", null, saved);
  assert.match(english, /Beyond the Window, Time Spent in the Landscape/);
  assert.match(english, />New &amp; &quot;news&quot;<\/a>/);
  assert.match(english, /lang="ko">번역 없는 기사<\/a>/);
  assert.match(korean, />새 기사<\/a>/);
  assert.match(korean, /data-en="New &amp; &quot;news&quot;" data-ko="새 기사"/);
  assert.ok(window.portfolioContentDefaults.press.items.every((item) => item.titleEn));
});

test("Work renders saved Exhibition Views captions as escaped text", async () => {
  const html = await render("work", {
    title: "Exhibition Views",
    items: [{ image: "exhibition/custom.webp", caption: "<img src=x>" }],
  });

  assert.match(html, /src="\/assets\/exhibition\/custom\.webp"/);
  assert.match(html, /alt="&lt;img src=x&gt;"/);
  assert.match(html, /<figcaption>&lt;img src=x&gt;<\/figcaption>/);
});

test("Work marks only videos and renders titles for both types of artwork", async () => {
  const html = await render("work", null, [
    { year: 2026, title: "Video work", image: "video.webp", video: "video.mp4" },
    { year: 2026, title: "Image work", image: "image.webp" },
  ]);
  const cards = [...html.matchAll(/<article class="work-card">([\s\S]*?)<\/article>/g)];
  assert.equal(cards.length, 2);
  assert.match(cards[0][1], /work-play-icon/);
  assert.match(cards[0][1], /<p>Video work<\/p>/);
  assert.doesNotMatch(cards[1][1], /work-play-icon/);
  assert.match(cards[1][1], /<p>Image work<\/p>/);
  assert.match(html, /class="lightbox-play" type="button" hidden data-en-label="Play video" data-ko-label="영상 재생">▶<\/button>/);
  assert.doesNotMatch(html, /class="lightbox-close"/);
  assert.match(html, /class="video-lightbox-close"/);
});

test("The header centers the artist name and splits uppercase navigation across both sides", async () => {
  const html = await render("about", {
    name: "Lim Changmin",
    biography: ["Lim Chang Min and Lim's works."],
  });
  assert.match(html, /<h1>LIM Changmin<\/h1>/);
  assert.match(html, /LIM Chang Min and LIM&#39;s works/);
  assert.match(html, /<nav class="primary-nav"[\s\S]*>[\s\S]*WORK[\s\S]*ABOUT[\s\S]*<\/nav>/);
  assert.match(html, /<a class="site-title" href="\/" aria-label="LIM CHANG-MIN home">LIM CHANG-MIN<\/a>/);
  assert.match(html, /<nav class="secondary-nav"[\s\S]*CONTACT[\s\S]*<\/nav>/);
  assert.equal((html.match(/href="\/contact\/"/g) || []).length, 1);
  assert.doesNotMatch(html.match(/<nav class="about-index"[\s\S]*?<\/nav>/)[0], /CONTACT/);
  const contact = await render("contact");
  assert.match(contact, /<h1 class="contact-heading">CONTACT<\/h1>/);
  assert.match(contact, /<video class="hero-video" autoplay muted loop playsinline preload="auto"/);
  assert.match(contact, /<p class="contact-name" aria-label="LIM CHANG-MIN"><span>LIM<\/span><span>CHANG-MIN<\/span><\/p>/);
  assert.match(contact, /href="mailto:nyapril@naver\.com"/);
});

test("Contact rotates its background instead of repeating the home background", async () => {
  const previousBackgroundVideo = "home-videos/work-003.mp4?v=4";
  const testState = { previousBackgroundVideo };

  await render("contact", null, [], "en", null, null, testState);

  assert.ok(testState.selectedBackgroundVideo);
  assert.notEqual(testState.selectedBackgroundVideo, previousBackgroundVideo);
});

test("About shows the saved Press list below Current and links to it from the index", async () => {
  const saved = { items: [
    { title: "Older", date: "2020-01-02", url: "javascript:alert(1)" },
    { title: "Newer & news", date: "2026-03-04", url: "https://example.com/news" },
  ] };
  const html = await render("about", null, [], "en", null, saved);
  const standalone = await render("press", saved);
  assert.match(html, /class="about-index"[\s\S]*href="#press">PRESS<\/a>/);
  assert.doesNotMatch(html, /href="#(?:exhibitions|current)"/);
  assert.match(html, /<section id="exhibitions"/);
  assert.match(html, /<section id="group-exhibitions" class="about-section"/);
  assert.match(html, /<section id="current"/);
  assert.match(html, /<section id="current" class="about-section current-section">[\s\S]*(?:학력|Education)[\s\S]*(?:현재 활동|Current)/);
  const snapOrder = ["about", "exhibitions", "group-exhibitions", "current", "press"]
    .map((id) => html.indexOf(`<section id="${id}"`));
  assert.ok(snapOrder.every((position, index) => position >= 0 && (index === 0 || snapOrder[index - 1] < position)));
  assert.equal((html.match(/<span class="about-snap-point"/g) || []).length, 5);
  assert.doesNotMatch(html, /nav-submenu|href="\/press\/"/);
  assert.ok(html.indexOf('id="current"') < html.indexOf('id="press"'));
  const list = html.match(/<ul class="press-list">[\s\S]*?<\/ul>/)?.[0];
  assert.ok(list);
  assert.equal(list, standalone.match(/<ul class="press-list">[\s\S]*?<\/ul>/)?.[0]);
  assert.ok(list.indexOf("Newer &amp; news") < list.indexOf("Older"));
  assert.doesNotMatch(list, /javascript:/);
});

test("Contact renders saved bilingual addresses and email from About content", async () => {
  const html = await render("contact", {
    contact: { email: "studio@example.test", addressKo: "서울 & 대구", addressEn: "Seoul & Daegu" },
  });
  assert.match(html, /href="mailto:studio@example\.test"/);
  assert.match(html, /data-en="Seoul &amp; Daegu" data-ko="서울 &amp; 대구"/);
  assert.match(html, /<div class="contact-layout">[\s\S]*INSTAGRAM[\s\S]*data-en="EMAIL"[\s\S]*data-en="ADDRESS"/);
  assert.equal((html.match(/studio@example\.test/g) || []).length, 2);
  assert.doesNotMatch(html, /class="site-footer"|class="footer-instagram"|class="footer-details"/);
  assert.match(html, /class="instagram-link"/);
  assert.match(html, /@lim_changmin_official/);
  const press = await render("press", null, [], "en", {
    contact: { email: "studio@example.test", addressKo: "서울 주소", addressEn: "Seoul address" },
  });
  assert.match(press, /href="mailto:studio@example\.test"/);
  assert.match(press, /class="footer-instagram"/);
  assert.match(press, /data-en="Seoul address" data-ko="서울 주소"/);
});

test("About defaults to Korean and respects an English preference", async () => {
  const korean = await render("about", null, [], null);
  const english = await render("about", null, [], "en");
  assert.match(korean, /임창민\(LIM Chang Min\)은 사진과 영상, 디지털 미디어를 기반으로/);
  assert.doesNotMatch(korean, /is a Korean media artist/);
  assert.match(english, /LIM Chang Min is a media artist and educator/);
});

test("About uses saved Korean text and does not present an unrelated default translation", async () => {
  const translated = await render("about", { biography: ["Custom biography"], biographyKo: ["사용자 소개"] }, [], "ko");
  assert.match(translated, /<p>사용자 소개<\/p>/);
  const untranslated = await render("about", { biography: ["Custom biography"] }, [], "ko");
  assert.match(untranslated, /한국어 소개가 준비되지 않아/);
  assert.match(untranslated, /<p lang="en">Custom biography<\/p>/);
  assert.doesNotMatch(untranslated, /임창민은 대한민국의 미디어 아티스트/);
});

test("About displays Korean exhibitions, education, and current content only in Korean mode", async () => {
  const korean = await render("about", null, [], "ko");
  const english = await render("about", null, [], "en");
  assert.match(korean, /주요 개인전/);
  assert.match(korean, /임창민전 \[Homage to 박동준 2026\]/);
  assert.match(korean, /미국 뉴욕시립대학교/);
  assert.match(korean, /<h2>현재 활동<\/h2>/);
  assert.match(korean, /영상애니메이션학과/);
  assert.match(korean, /수산관 103호/);
  assert.doesNotMatch(korean, /수잔홀/);
  assert.match(english, /Selected Solo Exhibitions/);
  assert.match(english, /Homage to Park Dong Jun 2026/);
  assert.match(english, /<h2>Current<\/h2>/);
});

test("About renders the supplied solo and group exhibition histories bilingually", async () => {
  const window = { portfolioWorks: [] };
  vm.runInContext(defaultsSource, vm.createContext({ window }));
  const { about } = window.portfolioContentDefaults;
  assert.equal(about.soloExhibitions.length, about.soloExhibitionsKo.length);
  assert.equal(about.groupExhibitions.length, about.groupExhibitionsKo.length);
  assert.ok(about.soloExhibitions.some(({ year }) => year === "2000"));
  assert.ok(about.soloExhibitionsKo.some(({ title }) => title.includes("Unsinkable Desire")));
  assert.ok(about.groupExhibitions.some(({ year }) => year === "2005"));
  assert.ok(about.groupExhibitionsKo.some(({ title }) => title.includes("청계천을 거닐다")));
  const english = await render("about", null, [], "en");
  assert.match(english, /The Book of Anxiety, Gyeongnam Art Museum/);
  assert.match(english, /A Walk Along Cheonggyecheon, Seoul Museum of Art/);
});

test("Custom About sections use saved translations or show a fallback notice", async () => {
  const html = await render("about", {
    soloExhibitions: [{ year: 2026, title: "Custom show" }],
    soloExhibitionsKo: [{ year: 2026, title: "맞춤 전시" }],
    current: [{ heading: "Custom role", lines: ["Custom office"] }],
  }, [], "ko");
  assert.match(html, /맞춤 전시/);
  assert.match(html, /한국어 번역이 준비되지 않아 영문으로 표시합니다/);
  assert.match(html, /<h3>Custom role<\/h3>/);
  assert.doesNotMatch(html.split('<h2 class="group-heading">')[0], /박동준을 기리며/);
});

test("Public pages request that browsers do not translate them", () => {
  for (const file of ["index.html", "work/index.html", "about/index.html", "press/index.html", "contact/index.html"]) {
    const html = fs.readFileSync(file, "utf8");
    assert.match(html, /<html[^>]*translate="no"/);
    assert.match(html, /<meta name="google" content="notranslate"/);
  }
});
