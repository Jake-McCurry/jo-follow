export interface HopeArticleSummary {
  number: number;
  slug: string;
  title: string;
  videoId: string | null;
}

export interface HopeArticleDetail extends HopeArticleSummary {
  markdown: string;
}

export const HOPE_ARTICLES: readonly HopeArticleSummary[] = [
  { number: 1, slug: "god-in-times-of-crisis", title: "God in Times of Crisis", videoId: "cIATt88b_MM" },
  { number: 2, slug: "god-is-greater-than-you-think", title: "God Is Greater Than You Think", videoId: "j6NDvGvLgDU" },
  { number: 3, slug: "god-loves-you-more-than-you-know", title: "God Loves You More Than You Know", videoId: "xM-SlFmGQps" },
  { number: 4, slug: "god-will-fulfill-his-promises-to-you", title: "God Will Fulfill His Promises to You", videoId: "WQpQlkFMwgk" },
  { number: 5, slug: "god-is-dependable", title: "God Is Dependable", videoId: "SsEQ8L5RoLM" },
  { number: 6, slug: "god-is-always-with-you", title: "God Is Always With You", videoId: "wgUGXg91NPg" },
  { number: 7, slug: "god-promises-good-out-of-bad", title: "God Promises Good Out of Bad", videoId: "bjnBFHzL-Hw" },
  { number: 8, slug: "god-has-blessed-you-today", title: "God Has Blessed You Today", videoId: "qTMh6RkueNw" },
  { number: 9, slug: "god-provides-for-you-daily", title: "God Provides for Today", videoId: "bVm3Zm5Xv1A" },
  { number: 10, slug: "god-has-a-good-plan-for-you", title: "God Has a Good Plan for You", videoId: "VpqNXJVi6NY" },
  { number: 11, slug: "god-guides-your-steps", title: "God Guides Your Steps", videoId: "Pu5ta7Bl648" },
  { number: 12, slug: "god-responds-to-prayer", title: "God Responds to Prayer", videoId: "RnamB7uZn4M" },
  { number: 13, slug: "gods-help-is-on-the-way", title: "God's Help Is On The Way", videoId: "Z4oCJS7dvu4" },
  { number: 14, slug: "god-offers-supernatural-power", title: "God Offers Supernatural Power", videoId: "FXSnt4LeW1U" },
  { number: 15, slug: "god-offers-supernatural-freedom", title: "God Offers Supernatural Freedom", videoId: "Efoi9DlbNQo" },
  { number: 16, slug: "god-offers-supernatural-peace", title: "God Offers Supernatural Peace", videoId: "AXVd8O3MI84" },
  { number: 17, slug: "journey-time-with-god", title: "Journey Time with God", videoId: null },
  { number: 18, slug: "growing-in-tough-times", title: "Growing in Tough Times", videoId: "QE1p8oMHTfk" },
];

export function getHopeArticleSummary(slug: string): HopeArticleSummary | undefined {
  return HOPE_ARTICLES.find((article) => article.slug === slug);
}

export async function loadHopeArticle(slug: string): Promise<HopeArticleDetail> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const res = await fetch(`${base}/hope/articles/${encodeURIComponent(slug)}.json`);
  if (!res.ok) {
    throw new Error(`Unable to load article (${res.status}).`);
  }
  return (await res.json()) as HopeArticleDetail;
}
