import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { RELATIONSHIP_COLLECTIONS } from "../src/data/relationships-articles";
import { TOPIC_MENU_LINKS } from "../src/data/connect-with-god";

test("Relationships is included in the topic carousel menu pointing to /relationships", () => {
  const entry = TOPIC_MENU_LINKS.find((item) => item.label === "Relationships");
  assert.ok(entry);
  assert.equal(entry.href, "/relationships");
});

test("all 4 collections and 57 Relationships articles exist locally with zero links to Equip or external apps", () => {
  assert.deepEqual(
    RELATIONSHIP_COLLECTIONS.map(({ id, articles }) => ({ id, count: articles.length })),
    [
      { id: "attitudes-and-behavior", count: 12 },
      { id: "dating-and-courtship", count: 7 },
      { id: "marriage-gods-way", count: 20 },
      { id: "parenting", count: 18 },
    ],
  );
  const catalog = JSON.parse(
    readFileSync(new URL("../public/relationships/catalog.json", import.meta.url), "utf8"),
  );
  assert.equal(catalog.collections.length, 4);
  let total = 0;
  for (const col of RELATIONSHIP_COLLECTIONS) {
    for (const item of col.articles) {
      total++;
      const fileUrl = new URL(
        `../public/relationships/articles/${col.id}/${item.slug}.json`,
        import.meta.url,
      );
      assert.equal(existsSync(fileUrl), true, `Missing article file: ${col.id}/${item.slug}`);
      const data = JSON.parse(readFileSync(fileUrl, "utf8"));
      assert.equal(data.slug, item.slug);
      assert.ok(data.markdown.length > 300, `Unexpectedly short article: ${col.id}/${item.slug}`);
      assert.doesNotMatch(data.markdown, /equip\.jesusonline\.com/i, `${item.slug} links to Equip`);
      assert.doesNotMatch(data.markdown, /app\.jesusonline\.com/i, `${item.slug} links to app.jesusonline.com`);
    }
  }
  assert.equal(total, 57);
  for (const file of [
    "../src/pages/relationships.tsx",
    "../src/pages/relationships-article.tsx",
    "../src/data/relationships-articles.ts",
  ]) {
    const src = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(src, /equip\.jesusonline\.com/i, `${file} must not link to Equip`);
  }
});

test("/relationships and /relationships/:collection/:slug routes are wired in App.tsx and route-preloads.ts", () => {
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /<Route path="\/relationships" component=\{RelationshipsPage\} \/>/);
  assert.match(app, /<Route path="\/relationships\/:collection\/:slug" component=\{RelationshipsArticlePage\} \/>/);
  const preloads = readFileSync(new URL("../scripts/route-preloads.ts", import.meta.url), "utf8");
  assert.match(preloads, /relationships-article\.tsx/);
  assert.match(preloads, /relationships\.tsx/);
});
