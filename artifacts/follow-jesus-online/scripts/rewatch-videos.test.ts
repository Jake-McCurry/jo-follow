import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { REWATCH_VIDEOS } from "../src/data/rewatch-videos";
import { VIDEO_PLAYLISTS } from "../src/data/video-playlists";

test("videos use the requested order and verified Total Life Discipleship IDs", () => {
  assert.deepEqual(REWATCH_VIDEOS.map(({ id, title }) => ({ id, title })), [
    { id: "SEg4a2xaJyw", title: "Jesus’ Resurrection and You" },
    { id: "XB7wGTnYeaE", title: "The Gift of Heaven" },
    { id: "psw_5rn9WFY", title: "God’s Vision" },
    { id: "56GWpb0F2qU", title: "Personal Transformation" },
    { id: "Wq2g9GTgc_Q", title: "Eternal Impact" },
  ]);
});

test("published transcripts include their full text, without unrelated response forms", () => {
  for (const video of REWATCH_VIDEOS.slice(0, 2)) {
    assert.ok(video.transcript);
    assert.ok(video.transcript.blocks.length > 20);
    const text = video.transcript.blocks.map((block) => block.text).join("\n");
    assert.ok(text.length > 5000);
    assert.match(text, /Dear Lord Jesus/);
    assert.doesNotMatch(text, /What is your response\?|comment box below|<[^>]+>/);
    assert.match(video.transcript.sourceUrl ?? "", /^https:\/\/app\.jesusonline\.com\/post\//);
  }
});

test("all three supplied scripts are matched to their videos, not related study articles", () => {
  const headings = [
    "Total Life Discipleship Requires God’s Vision",
    "Total Life Discipleship Involves Personal Transformation",
    "Total Life Discipleship Results in Eternal Impact",
  ];
  for (const [index, video] of REWATCH_VIDEOS.slice(2).entries()) {
    assert.ok(video.transcript);
    assert.match(video.transcript.sourceDocument ?? "", /^Total_Life_Discipleship_Overview_Videos_.*\.docx$/);
    assert.equal(video.transcript.sourceHeading, headings[index]);
    assert.equal(video.transcript.blocks[0].text, headings[index]);
    assert.ok(video.transcript.blocks.length >= 15);
    assert.ok(video.transcript.blocks.map(block => block.text).join("\n").length > 2000);
  }
});

test("rewatch page is removed and /rewatch redirects to /videos", () => {
  assert.equal(existsSync(new URL("../src/pages/rewatch.tsx", import.meta.url)), false);
  assert.equal(existsSync(new URL("../src/pages/videos.tsx", import.meta.url)), true);
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /<Route path="\/rewatch"><Redirect to="\/videos" replace \/><\/Route>/);
  assert.match(app, /<Route path="\/rewatch\/"><Redirect to="\/videos" replace \/><\/Route>/);
  assert.match(app, /<Route path="\/videos"><VideosPage \/><\/Route>/);
  const worker = readFileSync(new URL("../src/worker.ts", import.meta.url), "utf8");
  assert.match(worker, /url\.pathname === "\/rewatch"[\s\S]*Response\.redirect\(new URL\(`\/videos\$\{url\.search\}`, url\), 301\)/);
  const layout = readFileSync(new URL("../src/components/layout.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(layout, /href="\/rewatch"/);
  assert.match(layout, /href="\/videos"/);
});

test("all six video playlists are hosted natively on Follow with zero links to equip.jesusonline.com", () => {
  assert.deepEqual(
    VIDEO_PLAYLISTS.map(({ slug, title, videos }) => ({ slug, title, count: videos.length })),
    [
      { slug: "hope-in-times-of-crisis", title: "Hope in Times of Crisis", count: 17 },
      { slug: "life-in-the-spirit", title: "Life In The Spirit", count: 16 },
      { slug: "7-habits-deeper-relationship-with-god", title: "7 Habits For A Deeper Relationship with God", count: 8 },
      { slug: "experience-gods-love", title: "Experience God's Love", count: 5 },
      { slug: "5-steps-to-break-destructive-behavior", title: "5 Steps to Break Destructive Behavior", count: 1 },
      { slug: "total-life-discipleship-kingdom-perspective", title: "Total Life Discipleship - Kingdom Perspective", count: 8 },
    ],
  );
  for (const playlist of VIDEO_PLAYLISTS) {
    for (const video of playlist.videos) {
      assert.match(video.id, /^[A-Za-z0-9_-]{11}$/, `${playlist.slug}: ${video.id}`);
      assert.ok(video.title.trim().length > 0);
    }
  }
  for (const file of ["../src/pages/videos.tsx", "../src/pages/video-playlist.tsx", "../src/data/video-playlists.ts"]) {
    const src = readFileSync(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(src, /equip\.jesusonline\.com/i, `${file} must not link to equip.jesusonline.com`);
  }
  const app = readFileSync(new URL("../src/App.tsx", import.meta.url), "utf8");
  assert.match(app, /<Route path="\/videos\/playlists\/:slug" component=\{VideoPlaylistPage\} \/>/);
});