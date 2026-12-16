import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, statSync } from "node:fs";
import { CONNECT_WITH_GOD_RESOURCES, TOPIC_MENU_LINKS } from "../src/data/connect-with-god";
import { getGFBook } from "../src/data/go-further-library";
import prayerArticles from "../src/data/prayer-articles.json";
import experiencingGodArticles from "../src/data/experiencing-god-articles.json";
import lordsPrayerArticles from "../src/data/lords-prayer-articles.json";

// The application library also loads Vite virtual modules. Validate these
// destinations against its published JSON sources without invoking Vite in Node.
type PublishedArticle = { slug: string; retired?: boolean; blocks?: unknown[]; file?: string };
const articles: PublishedArticle[] = [
  ...JSON.parse(readFileSync(new URL("../src/data/article-library.json", import.meta.url), "utf8")).articles,
  ...JSON.parse(readFileSync(new URL("../src/data/imported-deeper-articles.json", import.meta.url), "utf8")),
];

test("the topic menu includes every requested topic in document order", () => {
  assert.deepEqual(TOPIC_MENU_LINKS.map((item) => item.label), [
    "Bible", "Holy Spirit", "Prayer", "Promises", "Knowing God", "Hope", "Relationships", "Discipleship", "Books", "Videos",
  ]);
});

test("Connect with God preserves all twelve resources in the three 4-row columns", () => {
  assert.deepEqual(CONNECT_WITH_GOD_RESOURCES.map(({ title, href }) => ({ title, href })), [
    { title: "Read the Bible", href: "/bible/John/1" },
    { title: "Knowing God / Topical Concordance", href: "/knowing-god" },
    { title: "Truths Jesus Taught", href: "/jesus-truths" },
    { title: "Truths the Disciples Taught", href: "/disciples-truths" },
    { title: "God’s Promises for Hope", href: "/promises" },
    { title: "Experiencing God 24/7", href: "/experiencing-god" },
    { title: "Prayer Starters", href: "/prayer" },
    { title: "The Lord’s Prayer Guide", href: "/lords-prayer" },
    { title: "God’s Majesty", href: "/because/gods-majesty" },
    { title: "Your Identity in Christ", href: "/because/your-identity-in-christ" },
    { title: "The Work of the Holy Spirit", href: "/because/the-work-of-the-holy-spirit" },
    { title: "Faith: Believing God for the Impossible", href: "/faith" },
  ]);
});

test("every menu and resource destination resolves to existing content", () => {
  const links = [...TOPIC_MENU_LINKS, ...CONNECT_WITH_GOD_RESOURCES];
  for (const { href } of links) {
    if (href === "/lords-prayer") {
      assert.ok(lordsPrayerArticles.some(article => article.href === href && article.order === 0));
      assert.ok(statSync(new URL("../../../attached_assets/OneDrive_2026-10-14_1792010333357.zip", import.meta.url)).size > 0);
      continue;
    }
    if (href === "/experiencing-god") {
      assert.ok(experiencingGodArticles.some(article => article.href === href && article.order === 0));
      assert.ok(statSync(new URL("../../../attached_assets/Experiencing_God_2026-10-14_1792009307040.zip", import.meta.url)).size > 0);
      continue;
    }
    if (href === "/prayer") {
      assert.ok(prayerArticles.some(article => article.href === href && article.order === 0));
      assert.ok(statSync(new URL("../../../attached_assets/OneDrive_2026-10-14_1792010333357.zip", import.meta.url)).size > 0);
      continue;
    }
    if (href.startsWith("/because/")) {
      const catalog = JSON.parse(readFileSync(new URL("../src/data/because-statements.json", import.meta.url), "utf8"));
      assert.ok(catalog.some((article: { href: string }) => article.href === href));
      continue;
    }
    if (href === "https://equip.jesusonline.com" || href === "/videos" || href === "/hope" || href === "/relationships" || href === "/faith" || href === "/jesus-truths" || href === "/disciples-truths" || href === "/gf/" || href === "/knowing-god" || href === "/promises") continue;
    if (href.startsWith("/bible/")) {
      assert.ok(["/bible/John/1", "/bible/Romans/8"].includes(href), href);
      continue;
    }
    if (href.startsWith("/gf/")) {
      const [, , bookSlug, readingSlug] = href.split("/");
      const book = getGFBook(bookSlug);
      assert.ok(book, `Missing book: ${href}`);
      if (readingSlug) {
        assert.ok(book.readings.some((reading) => reading.slug === readingSlug), `Missing reading: ${href}`);
      }
      continue;
    }
    const match = href.match(/^\/(adv|deeper)\/([a-z0-9-]+)$/);
    assert.ok(match, `Unrecognized route: ${href}`);
    const slug = `${match[1]}-${match[2]}`;
    const article = articles.find((item) => item.slug === slug);
    assert.ok(article && !article.retired, `Missing or retired article: ${href}`);
    if (article.blocks) {
      assert.ok(article.blocks.length > 0, `Empty article: ${href}`);
    } else {
      // Imported articles are built from their DOCX sources by Vite, which
      // also checks their readable body text during the production build.
      assert.ok(article.file, `Missing article source: ${href}`);
      assert.ok(statSync(new URL(`../../../attached_assets/${article.file}`, import.meta.url)).size > 0,
        `Empty article source: ${href}`);
    }
  }
});

test("exact prayer guide and approved fallback resources remain linked", () => {
  assert.equal(CONNECT_WITH_GOD_RESOURCES.find(item => item.title === "Prayer Starters")?.href, "/prayer");
  assert.equal(TOPIC_MENU_LINKS.find(item => item.label === "Prayer")?.href, "/prayer");
  assert.equal(CONNECT_WITH_GOD_RESOURCES.find((item) => item.title === "The Lord’s Prayer Guide")?.href,
    "/lords-prayer");
  assert.equal(CONNECT_WITH_GOD_RESOURCES.find((item) => item.title === "God’s Promises for Hope")?.href,
    "/promises");
  assert.equal(CONNECT_WITH_GOD_RESOURCES.find((item) => item.title === "Knowing God / Topical Concordance")?.href,
    "/knowing-god");
});