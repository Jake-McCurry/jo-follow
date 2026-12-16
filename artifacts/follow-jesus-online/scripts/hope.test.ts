import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { HOPE_ARTICLES } from "../src/data/hope-articles";
import { TOPIC_MENU_LINKS } from "../src/data/connect-with-god";

test("Hope sits between Knowing God and Books in the topic carousel menu", () => {
  const labels = TOPIC_MENU_LINKS.map((item) => item.label);
  const knowingGodIndex = labels.indexOf("Knowing God");
  const hopeIndex = labels.indexOf("Hope");
  const booksIndex = labels.indexOf("Books");
  assert.ok(knowingGodIndex >= 0);
  assert.equal(hopeIndex, knowingGodIndex + 1);
  assert.ok(booksIndex > hopeIndex);
  assert.equal(TOPIC_MENU_LINKS[hopeIndex].href, "/hope");
});

test("all 18 Hope in Times of Crisis articles exist locally with zero links to Equip or external apps", () => {
  assert.equal(HOPE_ARTICLES.length, 18);
  const catalog = JSON.parse(
    readFileSync(new URL("../public/hope/catalog.json", import.meta.url), "utf8"),
  );
  assert.equal(catalog.articles.length, 18);
  for (const item of HOPE_ARTICLES) {
    const fileUrl = new URL(`../public/hope/articles/${item.slug}.json`, import.meta.url);
    assert.equal(existsSync(fileUrl), true, `Missing article file: ${item.slug}`);
    const data = JSON.parse(readFileSync(fileUrl, "utf8"));
    assert.equal(data.slug, item.slug);
    assert.ok(data.markdown.length > 500, `Unexpectedly short article: ${item.slug}`);
    assert.doesNotMatch(data.markdown, /equip\.jesusonline\.com/i, `${item.slug} links to Equip`);
    assert.doesNotMatch(data.markdown, /app\.jesusonline\.com/i, `${item.slug} links to app.jesusonline.com`);
  }
  for (const file of ["../src/pages/hope.tsx", "../src/pages/hope-article.tsx", "../src/data/hope-articles.ts"]) {
    const src = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(src, /equip\.jesusonline\.com/i, `${file} must not link to Equip`);
  }
});

test("/hope and /hope/:slug routes are wired in App.tsx and route-preloads.ts", () => {
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /<Route path="\/hope" component=\{HopePage\} \/>/);
  assert.match(app, /<Route path="\/hope\/:slug" component=\{HopeArticlePage\} \/>/);
  const preloads = readFileSync(new URL("../scripts/route-preloads.ts", import.meta.url), "utf8");
  assert.match(preloads, /hope-article\.tsx/);
  assert.match(preloads, /hope\.tsx/);
});
