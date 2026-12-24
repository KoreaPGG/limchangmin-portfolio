const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const adminSource = fs.readFileSync("admin.js", "utf8");

function createElement(value = "") {
  return {
    value,
    addEventListener() {},
    classList: { toggle() {} },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    replaceChildren() {},
  };
}

function createAdminContext(about = {}) {
  const elements = new Map([
    ["#login", createElement()],
    ["#editor", createElement()],
    ["#status", createElement()],
    ["#work-select", createElement()],
    ["#work-form", createElement()],
    ["#logout", createElement()],
    ["#delete-work", createElement()],
    ["#editor-tabs", createElement()],
    ["#work-panel", createElement()],
    ["#content-panel", createElement()],
    ["#content-page", createElement("about")],
    ["#content-form", createElement()],
    ["#content-fields", createElement()],
  ]);
  const fields = elements.get("#content-fields");
  fields.querySelector = () => ({ querySelectorAll: () => [] });

  const context = vm.createContext({
    URL,
    document: { querySelector: (selector) => elements.get(selector) },
    window: { worksStore: { configured: false }, portfolioContentDefaults: { about } },
    about,
  });
  vm.runInContext(adminSource, context);
  return context;
}

test("About keeps fixed profile fields when saving editable page content", async () => {
  const about = {
    name: "Lim Changmin",
    portrait: "profile-kept.jpg",
    headings: { navAbout: "about" },
    biography: ["Biography"],
    biographyKo: ["소개"],
    soloExhibitions: [],
    soloExhibitionsKo: [],
    groupExhibitions: [],
    groupExhibitionsKo: [],
    education: [],
    educationKo: [],
    current: [],
    currentKo: [],
  };
  const context = createAdminContext(about);

  const html = vm.runInContext('renderContentForm("about", about)', context);
  vm.runInContext("contentDrafts.about = about", context);
  const saved = await vm.runInContext('readPageContent("about")', context);

  assert.doesNotMatch(html, /data-setting="name"|data-file="portrait"|섹션 제목/);
  assert.equal(saved.name, about.name);
  assert.equal(saved.portrait, about.portrait);
  assert.equal(saved.headings.navAbout, about.headings.navAbout);
  assert.match(html, /소개 문단 \(한글\)/);
  assert.deepEqual(Array.from(saved.biographyKo), []);
});

test("Login hides raw invalid-credentials responses", () => {
  const context = createAdminContext();
  const friendly = vm.runInContext(
    'loginFailureMessage(new Error(\'요청 실패 (400): {"error_code":"invalid_credentials","msg":"Invalid login credentials"}\'))',
    context,
  );
  const other = vm.runInContext('loginFailureMessage(new Error("Failed to fetch"))', context);

  assert.equal(friendly, "로그인하지 못했습니다. 이메일과 비밀번호를 확인해주세요.");
  assert.equal(other, "로그인하지 못했습니다. Failed to fetch");
});

test("About saves the entered English and Korean biography paragraphs", async () => {
  const context = createAdminContext();
  const row = (value) => ({
    querySelector(selector) {
      return selector.includes('[data-setting="value"]') ? { value } : null;
    },
  });
  context.testLists = {
    biography: [row("English paragraph")],
    biographyKo: [row("한글 문단")],
  };
  vm.runInContext(`
    contentDrafts.about = {};
    contentFields.querySelector = (selector) => ({
      querySelectorAll: () => testLists[selector.match(/data-list="([^"]+)"/)[1]] || [],
    });
  `, context);

  const saved = await vm.runInContext('readPageContent("about")', context);
  assert.deepEqual(Array.from(saved.biography), ["English paragraph"]);
  assert.deepEqual(Array.from(saved.biographyKo), ["한글 문단"]);
});

test("About saves Korean exhibition, education, and current entries", async () => {
  const context = createAdminContext();
  const row = (fields) => ({
    querySelector(selector) {
      const key = selector.match(/data-setting="([^"]+)"/)?.[1];
      return key in fields ? { value: fields[key] } : null;
    },
  });
  context.testLists = {
    soloExhibitionsKo: [row({ year: "2026", title: "전시" })],
    groupExhibitionsKo: [row({ year: "2025", title: "그룹전" })],
    educationKo: [row({ value: "학력" })],
    currentKo: [row({ heading: "교수", lines: "계명대학교\n영상애니메이션학과" })],
  };
  vm.runInContext(`
    contentDrafts.about = {};
    contentFields.querySelector = (selector) => ({
      querySelectorAll: () => testLists[selector.match(/data-list="([^"]+)"/)[1]] || [],
    });
  `, context);

  const saved = await vm.runInContext('readPageContent("about")', context);
  assert.equal(saved.soloExhibitionsKo[0].title, "전시");
  assert.equal(saved.groupExhibitionsKo[0].title, "그룹전");
  assert.equal(saved.educationKo[0], "학력");
  assert.equal(saved.currentKo[0].heading, "교수");
  assert.deepEqual(Array.from(saved.currentKo[0].lines), ["계명대학교", "영상애니메이션학과"]);
});

test("Contact saves bilingual details without discarding About content", async () => {
  const context = createAdminContext();
  context.testFields = {
    contactEmail: "studio@example.test",
    contactAddressKo: "한글 주소",
    contactAddressEn: "English address",
  };
  vm.runInContext(`
    contentDrafts.about = { biography: ["Existing biography"] };
    contentFields.querySelector = (selector) => ({
      value: testFields[selector.match(/data-setting="([^"]+)"/)[1]],
    });
  `, context);
  const saved = await vm.runInContext('readPageContent("contact")', context);
  assert.equal(saved.biography[0], "Existing biography");
  assert.equal(saved.contact.email, "studio@example.test");
  assert.equal(saved.contact.addressKo, "한글 주소");
  assert.equal(saved.contact.addressEn, "English address");
  assert.equal(vm.runInContext('contentStorageKey("contact")', context), "about");
  context.testFields.contactEmail = "invalid";
  await assert.rejects(vm.runInContext('readPageContent("contact")', context), /이메일/);
});

test("Press editor displays and saves bilingual titles", async () => {
  const context = createAdminContext();
  context.window.pressEnglishTitle = (item) => item.titleEn || "Existing translation";
  context.testItem = { title: "원문", date: "2026-01-01", url: "https://example.com/" };
  const html = vm.runInContext('contentRow("press", testItem)', context);
  assert.match(html, /제목 \(영문\)/);
  assert.match(html, /Existing translation/);
  context.testFields = { title: "원문", titleEn: "English title", date: "2026-01-01", url: "https://example.com/" };
  vm.runInContext(`
    contentFields.querySelector = () => ({
      querySelectorAll: () => [{
        querySelector: (selector) => ({ value: testFields[selector.match(/data-setting="([^"]+)"/)[1]] }),
      }],
    });
  `, context);
  const saved = await vm.runInContext('readPageContent("press")', context);
  assert.equal(saved.items[0].title, "원문");
  assert.equal(saved.items[0].titleEn, "English title");
});
