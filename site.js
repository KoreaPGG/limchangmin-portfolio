const instagramUrl =
  "https://www.instagram.com/lim_changmin_official?igsh=Njd5ajR2eG5kZDli&igsi=Njd5ajR2eG5kZDli";

let works = [...window.portfolioWorks].sort((a, b) => b.year - a.year);

const page = document.body.dataset.page || "home";
const app = document.querySelector("#app");
if (page === "about") document.documentElement.classList.add("about-snap-scroll");
let siteContent = window.portfolioContentDefaults;
let language = "ko";
try {
  language = localStorage.getItem("portfolio-language") === "en" ? "en" : "ko";
} catch (error) {
  console.warn("Unable to read the selected language.", error);
}
const assetPath = (filename) => window.worksStore ? window.worksStore.assetPath(filename) : `/assets/${filename}`;
const pagePath = (name) => `/${name}/`;
const emailPath = (email) => `mailto:${encodeURIComponent(email).replace("%40", "@")}`;
const artistName = (value) => String(value).replace(/\bLim(?=\s+Chang\s*Min\b|['’]s\b)/gi, "LIM");
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);
const safeExternalUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
};

function instagramIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5"></rect>
    <circle cx="12" cy="12" r="4"></circle>
    <circle class="instagram-dot" cx="18" cy="6" r="1"></circle>
  </svg>`;
}

function header() {
  const active = page === "home" ? "" : page;
  return `<header class="site-header${["home", "contact"].includes(page) ? " site-header--hero" : ""}${page === "contact" ? " site-header--contact" : ""}">
    <div class="header-left">
      <a class="site-title" href="/" aria-label="LIM Changmin home">LIM Changmin</a>
      <nav class="primary-nav" aria-label="Main navigation">
        <a href="${pagePath("work")}"${active === "work" ? ' aria-current="page"' : ""} data-label="WORK"><span>WORK</span></a>
        <a href="${pagePath("about")}"${active === "about" ? ' aria-current="page"' : ""}${active === "press" ? ' class="nav-parent-active"' : ""} data-label="ABOUT"><span>ABOUT</span></a>
        <a href="${pagePath("contact")}"${active === "contact" ? ' aria-current="page"' : ""} data-label="CONTACT"><span>CONTACT</span></a>
      </nav>
    </div>
    <div class="header-right">
      <a class="instagram-link" href="${instagramUrl}" target="_blank" rel="noreferrer" aria-label="Instagram">${instagramIcon()}</a>
      <div class="language-switch" role="group" aria-label="Language">
        <button type="button" data-language="ko" lang="ko">KR</button><span aria-hidden="true">/</span><button type="button" data-language="en" lang="en">EN</button>
      </div>
    </div>
  </header>`;
}

function footer() {
  const { email, addressEn, addressKo } = siteContent.about.contact;
  return `<footer class="site-footer">
    <a class="footer-instagram" href="${instagramUrl}" target="_blank" rel="noreferrer" aria-label="Instagram">
      ${instagramIcon()}
    </a>
    <div class="footer-details">
      <a href="${instagramUrl}" target="_blank" rel="noreferrer">@lim_changmin_official</a>
      <p data-en="${escapeHtml(addressEn)}" data-ko="${escapeHtml(addressKo)}"></p>
      <a href="${escapeHtml(emailPath(email))}">${escapeHtml(email)}</a>
    </div>
  </footer>`;
}

function renderHome() {
  return `<main class="hero" aria-label="LIM Changmin">
    <video class="hero-video" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
    <div class="hero-skeleton" aria-hidden="true"></div>
    <button class="hero-retry" type="button" hidden data-en="PLAY BACKGROUND VIDEO" data-ko="배경 영상 재생"></button>
  </main>`;
}

function renderWork() {
  const worksByYear = works.reduce((groups, work, index) => {
    if (!groups.has(work.year)) groups.set(work.year, []);
    groups.get(work.year).push({ ...work, index });
    return groups;
  }, new Map());
  const yearSections = [...worksByYear]
    .map(
      ([year, yearWorks]) => `<section class="work-year" aria-labelledby="year-${year}">
        <h2 id="year-${year}">${year}</h2>
        <div class="work-grid">${yearWorks
          .map(
            ({ title, image, video, previewScale, index }) => `<article class="work-card">
              <button class="work-image-button${video ? " work-image-button--video" : ""}" type="button" data-work-index="${index}" data-en-label="View artwork: ${escapeHtml(title)}" data-ko-label="작품 보기: ${escapeHtml(title)}">
                ${video
                  ? `<video class="work-video-preview" data-src="${escapeHtml(assetPath(video))}"${previewScale ? ` style="--preview-scale: ${Number(previewScale)}"` : ""} muted loop playsinline preload="none" aria-hidden="true"></video><span class="work-video-skeleton" aria-hidden="true"></span>`
                  : `<img src="${escapeHtml(assetPath(image))}" alt="${escapeHtml(title)}" loading="${index < 4 ? "eager" : "lazy"}" decoding="async" />`}
                ${video ? '<span class="work-play-icon" aria-hidden="true">▶</span>' : ""}
              </button>
              <p>${escapeHtml(title)}</p>
            </article>`,
          )
          .join("")}</div>
      </section>`,
    )
    .join("");
  const exhibition = siteContent.exhibition;
  const exhibitionGallery = (Array.isArray(exhibition.items) ? exhibition.items : [])
    .map(
      ({ image, caption }) => `<figure class="exhibition-photo">
        <img src="${escapeHtml(assetPath(image))}" alt="${escapeHtml(caption)}" loading="lazy" decoding="async" />
        <figcaption>${escapeHtml(caption)}</figcaption>
      </figure>`,
    )
    .join("");

  return `<main class="work-page page-content">
    <div class="works-by-year" aria-label="Selected works, organized by year">${yearSections}</div>
    <section class="exhibition-gallery" aria-labelledby="exhibition-gallery-title">
      <h2 id="exhibition-gallery-title">${escapeHtml(exhibition.title)}</h2>
      <div class="exhibition-grid">${exhibitionGallery}</div>
    </section>
    <dialog class="work-lightbox" aria-label="Artwork viewer">
      <div class="lightbox-image-container">
        <img class="lightbox-image" alt="" />
        <button class="lightbox-play" type="button" hidden data-en-label="Play video" data-ko-label="영상 재생">▶</button>
      </div>
    </dialog>
    <dialog class="video-lightbox" aria-label="Work video">
      <video class="video-lightbox-player" controls playsinline preload="none"></video>
      <button class="video-lightbox-close" type="button" data-en-label="Close video" data-ko-label="영상 닫기">×</button>
      <p class="video-lightbox-status" aria-live="polite"></p>
    </dialog>
  </main>`;
}

function exhibitionList(items) {
  const groups = new Map();
  (Array.isArray(items) ? items : []).forEach(({ year, title }) => {
    const key = String(year || "");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(title);
  });
  return `<div class="exhibition-list">${Array.from(groups, ([year, entries]) => `
    <div class="exhibition-year">
      <h3>${escapeHtml(year)}</h3>
      <ul>${entries.map((entry) => `<li>${escapeHtml(artistName(entry))}</li>`).join("")}</ul>
    </div>`).join("")}</div>`;
}

function renderAbout() {
  const about = siteContent.about;
  const headings = about.headings;
  return `<main class="about-layout page-content">
    <nav class="about-index" aria-label="About sections">
      <a href="#about">${escapeHtml(headings.navAbout)}</a>
      <a href="#press">PRESS</a>
    </nav>
    <div class="about-content">
      <span class="about-snap-point" aria-hidden="true"></span>
      <section id="about" class="about-intro">
        <img class="portrait" src="${escapeHtml(assetPath(about.portrait || "profile.jpg"))}" alt="Portrait of ${escapeHtml(artistName(about.name))}" />
        <h1>${escapeHtml(artistName(about.name))}</h1>
        <div class="biography">${renderBiography()}</div>
      </section>
      <div class="about-exhibitions-content">${renderAboutExhibitions()}</div>
    </div>
    <section id="press" class="about-section about-press" aria-labelledby="about-press-heading">
      <span class="about-snap-point" aria-hidden="true"></span>
      <h2 id="about-press-heading">PRESS</h2>
      ${renderPressList()}
    </section>
  </main>`;
}

function localizedAboutItems(key, renderItems) {
  const about = siteContent.about;
  const english = Array.isArray(about[key]) ? about[key] : [];
  const korean = Array.isArray(about[`${key}Ko`]) ? about[`${key}Ko`] : [];
  const missingTranslation = language === "ko" && korean.length === 0 && english.length > 0;
  const items = language === "ko" && korean.length ? korean : english;
  return `${missingTranslation ? '<p>한국어 번역이 준비되지 않아 영문으로 표시합니다.</p><div lang="en">' : ""}${renderItems(items)}${missingTranslation ? "</div>" : ""}`;
}

function renderAboutExhibitions() {
  const headings = siteContent.about.headings;
  return `<span class="about-snap-point" aria-hidden="true"></span>
    <section id="exhibitions" class="about-section">
      <span id="history"></span>
      <h2>${escapeHtml(language === "ko" ? "주요 개인전" : headings.soloExhibitions)}</h2>
      ${localizedAboutItems("soloExhibitions", exhibitionList)}
    </section>
    <span class="about-snap-point" aria-hidden="true"></span>
    <section id="group-exhibitions" class="about-section">
      <h2 class="group-heading">${escapeHtml(language === "ko" ? "주요 그룹전" : headings.groupExhibitions)}</h2>
      ${localizedAboutItems("groupExhibitions", exhibitionList)}
    </section>
    <span class="about-snap-point" aria-hidden="true"></span>
    <section id="current" class="about-section current-section">
      <div class="education-block">
      <h2>${escapeHtml(language === "ko" ? "학력" : headings.education)}</h2>
      ${localizedAboutItems("education", (items) => `<ul>${items.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}</ul>`)}
      </div>
      <div class="about-current-content">${renderAboutCurrent()}</div>
    </section>`;
}

function renderAboutCurrent() {
  const heading = language === "ko" ? "현재 활동" : siteContent.about.headings.current;
  return `<h2>${escapeHtml(heading)}</h2>
    ${localizedAboutItems("current", (items) => `<div class="current-grid">${items.map(({ heading, lines }) => `
      <div>
        <h3>${escapeHtml(heading)}</h3>
        ${(Array.isArray(lines) ? lines : []).map((line) => `<p>${escapeHtml(line)}</p>`).join("")}
      </div>`).join("")}</div>`)}`;
}

function renderBiography() {
  const about = siteContent.about;
  const english = Array.isArray(about.biography) ? about.biography : [];
  const korean = Array.isArray(about.biographyKo) ? about.biographyKo : [];
  const missingTranslation = language === "ko" && korean.length === 0 && english.length > 0;
  const paragraphs = language === "ko" && korean.length ? korean : english;
  return `${missingTranslation ? '<p>한국어 소개가 준비되지 않아 영문으로 표시합니다.</p>' : ""}${paragraphs.map((paragraph) => `<p${missingTranslation ? ' lang="en"' : ""}>${escapeHtml(artistName(paragraph))}</p>`).join("")}`;
}

function renderContact() {
  const { email, addressEn, addressKo } = siteContent.about.contact;
  return `<main class="contact-page hero page-content">
    <video class="hero-video" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
    <div class="hero-skeleton" aria-hidden="true"></div>
    <div class="contact-layout">
      <div class="contact-intro">
        <h1 class="contact-heading">CONTACT</h1>
        <p class="contact-name" aria-label="LIM changmin"><span>LIM</span><span>changmin</span></p>
      </div>
      <div class="contact-details">
        <p><span>INSTAGRAM</span><a href="${instagramUrl}" target="_blank" rel="noreferrer">@lim_changmin_official</a></p>
        <p><span data-en="EMAIL" data-ko="이메일"></span><a href="${escapeHtml(emailPath(email))}">${escapeHtml(email)}</a></p>
        <p><span data-en="ADDRESS" data-ko="주소"></span><span data-en="${escapeHtml(addressEn)}" data-ko="${escapeHtml(addressKo)}"></span></p>
      </div>
    </div>
    <button class="hero-retry" type="button" hidden data-en="PLAY BACKGROUND VIDEO" data-ko="배경 영상 재생"></button>
  </main>`;
}

function renderPressList() {
  const items = window.sortPressItemsByDate(siteContent.press.items)
    .map((item) => {
      const { title, date, url } = item;
      const englishTitle = window.pressEnglishTitle(item);
      const titleAttributes = `data-en="${escapeHtml(englishTitle || title)}" data-ko="${escapeHtml(title)}"${englishTitle ? "" : ' lang="ko"'}`;
      const displayTitle = escapeHtml(language === "en" && englishTitle ? englishTitle : title);
      const safeUrl = safeExternalUrl(url);
      const parts = /^\s*(\d{4})\D+(\d{1,2})\D+(\d{1,2})\s*$/.exec(String(date ?? ""));
      const isoDate = parts ? `${parts[1]}-${parts[2].padStart(2, "0")}-${parts[3].padStart(2, "0")}` : "";
      const displayDate = parts
        ? `${parts[1]}. ${parts[2].padStart(2, "0")}. ${parts[3].padStart(2, "0")}`
        : escapeHtml(date);
      return `<li class="press-item">
        ${safeUrl ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noreferrer" ${titleAttributes}>${displayTitle}</a>` : `<span ${titleAttributes}>${displayTitle}</span>`}
        ${parts ? `<time datetime="${isoDate}">${displayDate}</time>` : `<time>${displayDate}</time>`}
      </li>`;
    }).join("");
  return `<ul class="press-list">${items}</ul>`;
}

function renderPress() {
  return `<main class="press-page page-content">${renderPressList()}</main>`;
}

const pageContent = {
  home: renderHome,
  work: renderWork,
  about: renderAbout,
  press: renderPress,
  contact: renderContact,
};

function applyLanguage() {
  document.documentElement.lang = language;
  const biography = document.querySelector(".biography");
  if (biography) biography.innerHTML = renderBiography();
  const exhibitions = document.querySelector(".about-exhibitions-content");
  if (exhibitions) exhibitions.innerHTML = renderAboutExhibitions();
  const current = document.querySelector(".about-current-content");
  if (current) current.innerHTML = renderAboutCurrent();
  document.querySelectorAll("[data-en][data-ko]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  document.querySelectorAll("[data-en-label][data-ko-label]").forEach((element) => {
    element.setAttribute("aria-label", element.dataset[`${language}Label`]);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function initializeAboutSnapScroll() {
  const updateAboutHeaderOffset = () => {
    const headerHeight = document.querySelector(".site-header")?.offsetHeight ?? 0;
    document.documentElement.style?.setProperty("--about-header-height", `${headerHeight}px`);
    document.documentElement.style?.setProperty("--about-snap-offset", `${headerHeight + 16}px`);
  };
  updateAboutHeaderOffset();
  window.addEventListener("resize", updateAboutHeaderOffset, { passive: true });

  let releasedPoint = null;
  const releaseAboutSnapPoint = () => {
    const points = [...document.querySelectorAll(".about-snap-point")];
    const snapOffset = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--about-snap-offset")) || 34;
    const currentPoint = points.find((point) => Math.abs(point.getBoundingClientRect().top - snapOffset) < 10);
    if (!currentPoint) return false;
    releasedPoint = currentPoint;
    document.documentElement.classList.add("about-snap-scroll--released");
    return true;
  };
  window.addEventListener("wheel", (event) => {
    if (event.deltaY && releaseAboutSnapPoint()) {
      event.preventDefault();
      window.scrollBy({ top: event.deltaY, behavior: "instant" });
    }
  }, { passive: false });

  window.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key) || !releaseAboutSnapPoint()) return;
    event.preventDefault();
    if (event.key === "Home") window.scrollTo({ top: 0, behavior: "instant" });
    else if (event.key === "End") window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    else {
      const direction = ["ArrowUp", "PageUp"].includes(event.key) ? -1 : 1;
      const distance = ["PageDown", "PageUp", " "].includes(event.key) ? window.innerHeight * 0.9 : 40;
      window.scrollBy({ top: direction * distance, behavior: "instant" });
    }
  });

  let lastTouchY = 0;
  let touchReleasedSnap = false;
  window.addEventListener("touchstart", (event) => {
    lastTouchY = event.touches[0]?.clientY ?? 0;
    touchReleasedSnap = false;
  }, { passive: true });
  window.addEventListener("touchmove", (event) => {
    if (touchReleasedSnap) return;
    const touchY = event.touches[0]?.clientY ?? lastTouchY;
    if (Math.abs(touchY - lastTouchY) <= 6 || !releaseAboutSnapPoint()) return;
    event.preventDefault();
    window.scrollBy({ top: lastTouchY - touchY, behavior: "instant" });
    lastTouchY = touchY;
    touchReleasedSnap = true;
  }, { passive: false });
  window.addEventListener("touchend", () => {
    touchReleasedSnap = false;
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const releaseDistance = Math.max(220, window.innerHeight * 0.4);
    const snapOffset = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--about-snap-offset")) || 34;
    if (releasedPoint && Math.abs(releasedPoint.getBoundingClientRect().top - snapOffset) > releaseDistance) {
      document.documentElement.classList.remove("about-snap-scroll--released");
      releasedPoint = null;
    }
  }, { passive: true });
}

function mergeContent(defaults, saved) {
  if (Array.isArray(defaults)) return Array.isArray(saved) ? saved : defaults;
  if (defaults && typeof defaults === "object") {
    const source = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    return Object.fromEntries(Object.entries(defaults).map(([key, value]) => [key, mergeContent(value, source[key])]));
  }
  return typeof saved === typeof defaults ? saved : defaults;
}

async function initializeSite() {
  const loadErrors = [];
  if (window.worksStore?.configured && ["work", "about", "press", "contact"].includes(page)) {
    if (page === "work") {
      try {
        works = await window.worksStore.list();
      } catch (error) {
        console.error("Unable to load updated works.", error);
        loadErrors.push("최신 작업물을 불러오지 못했습니다.");
        works = [];
      }
    }

    const contentKeys = page === "work" ? ["exhibition", "about"] : ["about", "press"].includes(page) ? ["press", "about"] : ["about"];
    await Promise.all(contentKeys.map(async (contentKey) => {
      try {
        const savedContent = await window.worksStore.getContent(contentKey);
        if (savedContent) {
          siteContent = {
            ...siteContent,
            [contentKey]: mergeContent(siteContent[contentKey], savedContent),
          };
          if (contentKey === "about") {
            for (const key of ["biography", "soloExhibitions", "groupExhibitions", "education", "current"]) {
              siteContent.about[`${key}Ko`] = window.resolveKoreanAbout(savedContent, key);
            }
          }
        }
      } catch (error) {
        console.error(`Unable to load the ${contentKey} page content.`, error);
        loadErrors.push("페이지 내용을 불러오지 못했습니다. 기본 내용을 표시합니다.");
      }
    }));
  }
  app.innerHTML = `${header()}${loadErrors.map((error) => `<p role="alert">${escapeHtml(error)}</p>`).join("")}${(pageContent[page] || renderHome)()}${["home", "contact"].includes(page) ? "" : footer()}`;
  applyLanguage();
  if (page === "about") initializeAboutSnapScroll();
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      language = button.dataset.language;
      try {
        localStorage.setItem("portfolio-language", language);
      } catch (error) {
        console.warn("Unable to save the selected language.", error);
      }
      applyLanguage();
    });
  });

if (["home", "contact"].includes(page)) {
  // Content bounds in 480×270 frames, excluding borders baked into the videos.
  const homeVideos = [
    { source: "home-videos/work-003.mp4?v=4", bounds: [45, 3, 391, 264] },
    { source: "home-videos/work-005.mp4?v=4", bounds: [36, 8, 412, 250] },
    { source: "home-videos/work-045.mp4?v=4", bounds: [42, 2, 397, 266] },
    { source: "home-videos/work-016.mp4?v=4", bounds: [39, 2, 403, 268] },
    { source: "home-videos/work-065.mp4?v=4", bounds: [37, 0, 406, 270] },
  ];
  const video = document.querySelector(".hero-video");
  const hero = video.closest(".hero");
  const retry = document.querySelector(".hero-retry");
  let lastVideo;
  let currentVideo;

  function updateVideoScale() {
    const [left, top, width, height] = currentVideo.bounds;
    const aspectRatio = video.clientWidth / video.clientHeight;
    const visibleWidth = Math.min(480, 270 * aspectRatio);
    const visibleHeight = Math.min(270, 480 / aspectRatio);
    const halfContentWidth = Math.min(240 - left, left + width - 240) - 1;
    const halfContentHeight = Math.min(135 - top, top + height - 135) - 1;
    const scale = Math.max(1, visibleWidth / (2 * halfContentWidth), visibleHeight / (2 * halfContentHeight));
    video.style.setProperty("--hero-video-scale", scale);
  }

  function playVideo() {
    const source = video.getAttribute("src");
    video.play().catch((error) => {
      if (video.getAttribute("src") !== source) return;
      console.error("Unable to play the home background video.", error);
      retry.hidden = false;
    });
  }

  function chooseVideo() {
    try {
      lastVideo = sessionStorage.getItem("home-video") || lastVideo;
    } catch (error) {
      console.warn("Unable to read the previous home video.", error);
    }

    const previousVideo = homeVideos.find(({ source }) => source === lastVideo);
    const choices = page === "contact" && previousVideo
      ? [previousVideo]
      : homeVideos.filter(({ source }) => source !== lastVideo);
    currentVideo = choices[Math.floor(Math.random() * choices.length)];
    lastVideo = currentVideo.source;
    try {
      sessionStorage.setItem("home-video", lastVideo);
    } catch (error) {
      console.warn("Unable to remember the home video.", error);
    }

    retry.hidden = true;
    hero.classList.remove("hero--video-ready");
    updateVideoScale();
    video.src = assetPath(lastVideo);
    video.load();
    playVideo();
  }

  retry.addEventListener("click", playVideo);
  video.addEventListener("playing", () => {
    hero.classList.add("hero--video-ready");
    retry.hidden = true;
  });
  video.addEventListener("error", () => {
    if (video.currentSrc) {
      console.error("Unable to load the home background video.", video.error);
      retry.hidden = false;
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) chooseVideo();
  });
  window.addEventListener("resize", updateVideoScale);
  chooseVideo();
}

if (page === "work") {
  const dialog = document.querySelector(".work-lightbox");
  const image = dialog.querySelector(".lightbox-image");
  const playButton = dialog.querySelector(".lightbox-play");
  const videoDialog = document.querySelector(".video-lightbox");
  const videoPlayer = videoDialog.querySelector(".video-lightbox-player");
  const videoStatus = videoDialog.querySelector(".video-lightbox-status");
  let activeIndex = 0;

  const previewObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target: preview, isIntersecting }) => {
      preview.classList.remove("is-playing");
      if (isIntersecting) {
        preview.classList.add("is-loading");
        const source = preview.dataset.src;
        preview.muted = true;
        preview.src = source;
        preview.play().catch((error) => {
          if (preview.getAttribute("src") === source) {
            console.error(`Unable to play work preview "${source}".`, error);
          }
        });
      } else {
        preview.classList.remove("is-loading");
        preview.pause();
        preview.removeAttribute("src");
        preview.load();
      }
    });
  });
  document.querySelectorAll(".work-video-preview").forEach((preview) => {
    preview.addEventListener("playing", () => {
      preview.classList.remove("is-loading");
      preview.classList.add("is-playing");
    });
    previewObserver.observe(preview);
  });

  function showWork(index) {
    activeIndex = (index + works.length) % works.length;
    const work = works[activeIndex];
    image.src = assetPath(work.image);
    image.alt = work.title;
    playButton.hidden = !work.video;
  }

  document.querySelectorAll("[data-work-index]").forEach((button) => {
    button.addEventListener("click", () => {
      showWork(Number(button.dataset.workIndex));
      dialog.showModal();
    });
  });

  playButton.addEventListener("click", () => {
    const work = works[activeIndex];
    videoStatus.textContent = "";
    videoPlayer.src = assetPath(work.video);
    videoPlayer.poster = assetPath(work.image);
    videoDialog.showModal();
    videoPlayer.load();
    videoPlayer.play().catch((error) => {
      console.error(`Unable to start video for "${work.title}".`, error);
      videoStatus.textContent = language === "ko" ? "재생을 시작하지 못했습니다. 영상의 재생 버튼을 눌러주세요." : "Unable to start playback. Please use the video controls.";
    });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    if (event.key === "ArrowLeft") showWork(activeIndex - 1);
    if (event.key === "ArrowRight") showWork(activeIndex + 1);
  });

  videoDialog.addEventListener("click", (event) => {
    if (event.target === videoDialog || event.target.closest(".video-lightbox-close")) videoDialog.close();
  });
  videoPlayer.addEventListener("loadedmetadata", () => {
    if (videoPlayer.videoWidth && videoPlayer.videoHeight) {
      videoDialog.style.setProperty("--video-aspect-ratio", videoPlayer.videoWidth / videoPlayer.videoHeight);
    }
  });
  videoDialog.addEventListener("close", () => {
    videoPlayer.pause();
    videoPlayer.removeAttribute("src");
    videoPlayer.removeAttribute("poster");
    videoDialog.style.removeProperty("--video-aspect-ratio");
    videoPlayer.load();
    videoStatus.textContent = "";
  });
  videoPlayer.addEventListener("error", () => {
    if (videoPlayer.currentSrc) videoStatus.textContent = language === "ko" ? "영상을 불러오지 못했습니다." : "Unable to load the video.";
  });
}
}

initializeSite();
