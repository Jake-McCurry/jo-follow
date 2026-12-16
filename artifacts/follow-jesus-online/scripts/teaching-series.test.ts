import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { TEACHING_SERIES } from "../src/data/teaching-series";

test("all three teaching series have the expected article counts and local JSON files", () => {
  const expected: Record<string, number> = {
    faith: 10,
    "disciples-truths": 10,
    "jesus-truths": 9,
  };
  for (const [id, count] of Object.entries(expected)) {
    const series = TEACHING_SERIES[id as keyof typeof TEACHING_SERIES];
    assert.ok(series, `Missing series ${id}`);
    assert.equal(series.articles.length, count, `${id} article count`);
    for (const item of series.articles) {
      const fileUrl = new URL(`../public/series/${id}/${item.slug}.json`, import.meta.url);
      assert.equal(existsSync(fileUrl), true, `Missing ${id}/${item.slug}.json`);
      const data = JSON.parse(readFileSync(fileUrl, "utf8"));
      assert.equal(data.slug, item.slug);
      assert.ok(data.markdown.length > 300, `Unexpectedly short article: ${id}/${item.slug}`);
      assert.doesNotMatch(data.markdown, /equip\.jesusonline\.com/i);
      assert.doesNotMatch(data.markdown, /app\.jesusonline\.com/i);
    }
  }
  assert.equal(existsSync(new URL("../public/series/images/faith-1-1.png", import.meta.url)), true);
  assert.equal(existsSync(new URL("../public/series/images/faith-10-1.png", import.meta.url)), true);
});

test("/faith, /disciples-truths, and /jesus-truths routes are wired in App.tsx and route-preloads.ts", () => {
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  for (const route of [
    "/faith",
    "/faith/:slug",
    "/disciples-truths",
    "/disciples-truths/:slug",
    "/jesus-truths",
    "/jesus-truths/:slug",
  ]) {
    assert.ok(app.includes(`<Route path="${route}"`), `Missing route ${route}`);
  }
  const preloads = readFileSync(new URL("../scripts/route-preloads.ts", import.meta.url), "utf8");
  assert.match(preloads, /teaching-series-article\.tsx/);
  assert.match(preloads, /teaching-series\.tsx/);
});
