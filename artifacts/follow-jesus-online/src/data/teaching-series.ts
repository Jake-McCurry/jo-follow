export type TeachingSeriesId = "faith" | "disciple-truths" | "jesus-truths";

export interface TeachingSeriesArticleSummary {
  number: number;
  slug: string;
  title: string;
  summary: string;
}

export interface TeachingSeriesQuote {
  text: string;
  reference: string;
  href: string;
}

export interface TeachingSeriesConfig {
  id: TeachingSeriesId;
  basePath: string;
  title: string;
  subtitle: string;
  introParagraphs: readonly string[];
  quote: TeachingSeriesQuote | null;
  articlesHeading: string;
  articlesSubtitle: string;
  closingHeading: string;
  closingParagraphs: readonly string[];
  closingQuote: TeachingSeriesQuote | null;
  articles: readonly TeachingSeriesArticleSummary[];
}

export interface TeachingSeriesArticleDetail {
  seriesId: TeachingSeriesId;
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  markdown: string;
}

export const TEACHING_SERIES: Record<TeachingSeriesId, TeachingSeriesConfig> = {
  "faith": {
    "id": "faith",
    "basePath": "/faith",
    "title": "Faith: Believing God for the Impossible",
    "subtitle": "Walking through the life of honest, dependent faith",
    "introParagraphs": [
      "Faith for the impossible is not reserved for the few “super” saints. It is available to all who dare to believe and trust in the One who is worthy of their everything. Faith is honest dependence on the God who is able, present, and faithful in every circumstance. The father’s cry in the passage above (Mark 9:24)—“I do believe; help me overcome my unbelief!”—captures the heart of this series. He had enough faith to come to Jesus, yet he also carried doubt and fear. He brought both to Jesus, and Jesus acted.",
      "This series, “Faith: Believing God for the Impossible”, explores what that kind of faith looks like and how it is lived out. It begins by what it is, then traces how believers rest in God’s character, hold to His Word, take the next step, cooperate with the Spirit, stand against opposition, and grow in persevering dependence. Faith is not a demand for perfect certainty before God will work. It is the willingness to bring the trust we have and the unbelief that remains to Him, to keep our eyes on Him, and to take the next step He indicates."
    ],
    "quote": {
      "text": "“‘If you can’?” said Jesus. “Everything is possible for one who believes.” Immediately the boy’s father exclaimed, “I do believe; help me overcome my unbelief!”",
      "reference": "Mark 9:23–24",
      "href": "/bible/Mark/9#verse-23"
    },
    "articlesHeading": "What This Series Covers (10 Articles)",
    "articlesSubtitle": "The articles below walk through the life of faith.",
    "closingHeading": "An Invitation",
    "closingParagraphs": [
      "Wherever you are in your spiritual journey—whether faith feels strong, mixed, or barely present—the invitation is the same as long as you are willing to cry out like the father in Mark 9:24. Bring what you have to Jesus. Ask Him to help what is weak. Keep your eyes on Him. Take the next step. He is sufficient.",
      "The articles ahead are offered to encourage that kind of honest, dependent faith—believing God for the impossible in any circumstance."
    ],
    "closingQuote": null,
    "articles": [
      {
        "number": 1,
        "slug": "what-is-faith",
        "title": "What Is Faith?",
        "summary": "From Natural Faith to Spiritual Faith"
      },
      {
        "number": 2,
        "slug": "the-honest-cry-of-faith",
        "title": "The Honest Cry of Faith",
        "summary": "“I Believe; Help My Unbelief”"
      },
      {
        "number": 3,
        "slug": "stepping-out-on-his-word",
        "title": "Stepping Out on His Word",
        "summary": "Peter on the Water"
      },
      {
        "number": 4,
        "slug": "faith-rests-on-who-god-is",
        "title": "Faith Rests on Who God Is",
        "summary": "Trusting the Character of God"
      },
      {
        "number": 5,
        "slug": "holding-to-his-promises-by-faith",
        "title": "Holding to His Promises by Faith",
        "summary": "Faith Anchored in the Promise Maker and Promise Keeper"
      },
      {
        "number": 6,
        "slug": "daily-dependence-for-the-next-step",
        "title": "Daily Dependence for the Next Step",
        "summary": "Trusting God for Progressive, Next-Step Guidance"
      },
      {
        "number": 7,
        "slug": "the-holy-spirit-s-role-in-faith",
        "title": "The Holy Spirit’s Role in Faith",
        "summary": "Cooperating with the Spirit in Faith Challenges"
      },
      {
        "number": 8,
        "slug": "the-adversary-s-opposition-to-faith",
        "title": "The Adversary’s Opposition to Faith",
        "summary": "Taking Up the Shield of Faith Against His Schemes"
      },
      {
        "number": 9,
        "slug": "faith-s-supernatural-resources",
        "title": "Faith’s Supernatural Resources",
        "summary": "Living by Faith Through the Spirit’s Resources"
      },
      {
        "number": 10,
        "slug": "growing-in-faith",
        "title": "Growing in Faith",
        "summary": "How Faith Matures Through Dependence"
      }
    ]
  },
  "disciple-truths": {
    "id": "disciple-truths",
    "basePath": "/disciple-truths",
    "title": "Walking It Out: Truths the Disciples Taught",
    "subtitle": "A Ten-Day Devotional Series — How to Live as a Follower of Jesus",
    "introParagraphs": [
      "Jesus called people to follow Him. The apostles then showed the church how to walk that life out day by day in the power of the Holy Spirit. Their letters are full of practical truth about living as ordinary believers who belong to Christ—putting off the old, putting on the new, walking by the Spirit, loving one another, and staying faithful until He returns.",
      "This ten-day series gathers the central truths the disciples taught about Christian living. Each day includes full passages from the New English Translation (NET), a brief reflection, a practical response, and a prayer. The aim is not merely to understand these principles, but to walk them out in daily life."
    ],
    "quote": null,
    "articlesHeading": "Ten-Day Devotional Series",
    "articlesSubtitle": "Full Scripture passages, reflection, practical response, and prayer for each day.",
    "closingHeading": "Walking It Out Together",
    "closingParagraphs": [
      "As you move through the ten days, ask the Lord to make these truths real in you—so that your life increasingly reflects the One you follow."
    ],
    "closingQuote": null,
    "articles": [
      {
        "number": 1,
        "slug": "day-1-walk-by-the-spirit",
        "title": "Day 1: Walk by the Spirit",
        "summary": "The Christian life is lived by the Spirit, not by the flesh."
      },
      {
        "number": 2,
        "slug": "day-2-put-off-the-old-put-on-the-new",
        "title": "Day 2: Put Off the Old, Put On the New",
        "summary": "Believers are to lay aside the old self and actively put on the new self created in God’s image."
      },
      {
        "number": 3,
        "slug": "day-3-be-transformed-by-the-renewing-of-your-mind",
        "title": "Day 3: Be Transformed by the Renewing of Your Mind",
        "summary": "Transformation comes through the renewing of the mind, discerning God’s will."
      },
      {
        "number": 4,
        "slug": "day-4-abide-in-christ",
        "title": "Day 4: Abide in Christ",
        "summary": "Fruitfulness and strength come from remaining in vital union with Jesus."
      },
      {
        "number": 5,
        "slug": "day-5-overcome-by-faith",
        "title": "Day 5: Overcome by Faith",
        "summary": "Victory over the world comes through faith in Jesus and the testimony of His finished work."
      },
      {
        "number": 6,
        "slug": "day-6-love-one-another",
        "title": "Day 6: Love One Another",
        "summary": "Love for one another is the mark of those who know God and the practical expression of the new life in Christ."
      },
      {
        "number": 7,
        "slug": "day-7-count-it-all-joy",
        "title": "Day 7: Count It All Joy",
        "summary": "Trials are the context in which faith is tested and maturity is produced."
      },
      {
        "number": 8,
        "slug": "day-8-confess-and-walk-in-holiness",
        "title": "Day 8: Confess and Walk in Holiness",
        "summary": "Believers keep short accounts with God and pursue holiness as the holy ones who have been called by a holy God."
      },
      {
        "number": 9,
        "slug": "day-9-be-a-faithful-steward",
        "title": "Day 9: Be a Faithful Steward",
        "summary": "Everything we have received is a gift to be used faithfully for the good of others and the glory of God."
      },
      {
        "number": 10,
        "slug": "day-10-live-in-light-of-his-return",
        "title": "Day 10: Live in Light of His Return",
        "summary": "The certainty of Christ’s return shapes how believers live, love, and pursue holiness."
      }
    ]
  },
  "jesus-truths": {
    "id": "jesus-truths",
    "basePath": "/jesus-truths",
    "title": "Truths Jesus Taught",
    "subtitle": "A Collection of Devotional Series",
    "introParagraphs": [
      "Jesus did not leave His message scattered or unclear. He taught with authority about the Kingdom of God, the response He requires, the life of His followers, and His own identity and mission. These nine short series gather the main truths He taught so that we can hear Him clearly, respond with faith, and live as His disciples. Each series is designed for personal reflection or group study, with full Scripture passages, practical responses, and prayer."
    ],
    "quote": null,
    "articlesHeading": "The Nine Series",
    "articlesSubtitle": "Choose a devotional series to explore what Jesus taught and how to live it out.",
    "closingHeading": "Following the Words of Jesus",
    "closingParagraphs": [
      "Together these series provide a clear, biblical path from hearing the words of Jesus to responding with faith and living as His disciple."
    ],
    "closingQuote": null,
    "articles": [
      {
        "number": 1,
        "slug": "kingdom-of-god",
        "title": "Kingdom of God",
        "summary": "Explores what the Kingdom is, how it is both present and future, how people enter it, and what life under the King’s rule looks like."
      },
      {
        "number": 2,
        "slug": "repentance-faith-and-new-birth",
        "title": "Repentance, Faith, and New Birth",
        "summary": "Shows that entrance into the Kingdom requires turning from self, trusting Jesus, and receiving the new life that only He can give."
      },
      {
        "number": 3,
        "slug": "love-for-god-and-neighbor",
        "title": "Love for God and Neighbor",
        "summary": "Unfolds the two greatest commandments and the new commandment to love one another as Jesus has loved us."
      },
      {
        "number": 4,
        "slug": "discipleship-and-following-him",
        "title": "Discipleship and Following Him",
        "summary": "Calls us to count the cost, take up the cross daily, abide in Christ, serve in humility, and make disciples."
      },
      {
        "number": 5,
        "slug": "righteousness-the-heart-and-the-sermon-on-the-mount",
        "title": "Righteousness, the Heart, and the Sermon on the Mount",
        "summary": "Describes the transformed character and inward righteousness that mark those who belong to the Kingdom."
      },
      {
        "number": 6,
        "slug": "prayer-forgiveness-and-dependence",
        "title": "Prayer, Forgiveness, and Dependence",
        "summary": "Teaches us how to pray, how to forgive, and how to replace worry with trust in the Father’s care."
      },
      {
        "number": 7,
        "slug": "wealth-stewardship-and-priorities",
        "title": "Wealth, Stewardship, and Priorities",
        "summary": "Warns against greed, calls us to store up treasure in heaven, and shows what faithful stewardship looks like."
      },
      {
        "number": 8,
        "slug": "judgment-mercy-and-the-last-things",
        "title": "Judgment, Mercy, and the Last Things",
        "summary": "Presents the certainty of judgment, the heart of God’s mercy, and the call to live ready for the return of the King."
      },
      {
        "number": 9,
        "slug": "his-own-identity-and-mission",
        "title": "His Own Identity and Mission",
        "summary": "Focuses on who Jesus claimed to be and why He came—to seek and save the lost, to give His life as a ransom, and to offer eternal life to all who believe."
      }
    ]
  }
};

export function getTeachingSeries(id: string): TeachingSeriesConfig | undefined {
  return Object.hasOwn(TEACHING_SERIES, id)
    ? TEACHING_SERIES[id as TeachingSeriesId]
    : undefined;
}

export function getTeachingSeriesArticleSummary(
  seriesId: TeachingSeriesId,
  slug: string,
): { series: TeachingSeriesConfig; article: TeachingSeriesArticleSummary; index: number } | undefined {
  const series = TEACHING_SERIES[seriesId];
  const index = series.articles.findIndex((a) => a.slug === slug);
  if (index < 0) return undefined;
  return { series, article: series.articles[index], index };
}

export async function loadTeachingSeriesArticle(
  seriesId: TeachingSeriesId,
  slug: string,
): Promise<TeachingSeriesArticleDetail> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const res = await fetch(
    `${base}/series/${encodeURIComponent(seriesId)}/${encodeURIComponent(slug)}.json`,
  );
  if (!res.ok) {
    throw new Error(`Unable to load article (${res.status}).`);
  }
  return (await res.json()) as TeachingSeriesArticleDetail;
}
