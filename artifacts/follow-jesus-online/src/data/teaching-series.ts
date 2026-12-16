export type TeachingSeriesId = "faith" | "disciples-truths" | "jesus-truths";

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
    "subtitle": "Learn to trust God fully and believe Him for what only He can do.",
    "introParagraphs": [
      "Faith is more than positive thinking or wishful optimism. Biblical faith is confident trust in the character, promises, and power of God. Jesus repeatedly called His followers to believe God for the impossible—whether healing the sick, moving mountains, receiving provision, or seeing lives transformed. The disciples taught that faith is the essential response to the gospel and the ongoing way we live in dependence on the Father.",
      "In this collection you will explore what the Bible teaches about faith: its nature, its source, how it grows, and how it enables us to believe God for the impossible. Each of the series listed below is designed to help you (and those you equip) move from doubt or limited expectation to confident trust in God’s ability and willingness to act. These truths will strengthen your walk with Jesus and equip you to help others do the same.",
      "Whether you are facing a situation that seems impossible or simply want to grow in daily trust, these resources will anchor you in God’s Word and call you to believe Him more fully."
    ],
    "quote": {
      "text": "“‘If you can’?” said Jesus. “Everything is possible for one who believes.” Immediately the boy’s father exclaimed, “I do believe; help me overcome my unbelief!”",
      "reference": "Mark 9:23–24",
      "href": "/bible/Mark/9#verse-23"
    },
    "articlesHeading": "Explore These Series",
    "articlesSubtitle": "",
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
  "disciples-truths": {
    "id": "disciples-truths",
    "basePath": "/disciples-truths",
    "title": "Truths the Disciples Taught",
    "subtitle": "Discover the foundational truths the early disciples proclaimed and learn to live them out.",
    "introParagraphs": [
      "After Jesus’ resurrection and ascension, the disciples (apostles) faithfully taught what they had received from Him. Empowered by the Holy Spirit, they proclaimed the gospel, established the church, and wrote letters that unfold the implications of life in Christ. Their teaching centers on the finished work of Jesus, the reality of the new birth, the identity and calling of God’s people, and the power of the Spirit for holy living and mission.",
      "In this collection you will explore key truths the disciples taught in the book of Acts and the New Testament letters. Each of the series listed below is designed to help you (and those you equip) understand these apostolic teachings, see how they flow from the person and work of Jesus, and put them into practice in daily life. These truths form the foundation for a healthy church, a secure identity in Christ, and a fruitful walk with God.",
      "Whether you are growing in your own walk with Jesus or helping others take next steps in discipleship, these truths will ground you in the apostolic message and call you to live as a faithful follower of Christ."
    ],
    "quote": null,
    "articlesHeading": "Explore These Series",
    "articlesSubtitle": "",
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
    "subtitle": "Discover the life-changing words of Jesus and learn to live them out.",
    "introParagraphs": [
      "Jesus did not merely offer advice or a new set of rules. He announced that the kingdom of God had arrived in Him, called people to repent and believe the gospel, and showed what life under God’s rule looks like. His teachings cut to the heart—addressing love for God and neighbor, forgiveness, trust, prayer, true righteousness, and the cost of following Him. Above all, they point to Himself as the way, the truth, and the life.",
      "In this collection you will explore the central truths Jesus taught in the Gospels. Each of the series listed below is designed to help you (and those you equip) understand what Jesus said, see how it connects to who He is, and put it into practice by the power of the Holy Spirit. These are not abstract ideas; they are the foundation for new life in Christ, a transformed heart, and a life that reflects the character of the King.",
      "Whether you are growing in your own walk with Jesus or helping others take next steps in discipleship, these truths will anchor you in His word and call you to follow Him more closely."
    ],
    "quote": null,
    "articlesHeading": "Explore These Series",
    "articlesSubtitle": "",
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
