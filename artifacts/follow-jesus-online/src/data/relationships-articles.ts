export interface RelationshipArticleSummary {
  number: number;
  slug: string;
  title: string;
}

export interface RelationshipCollection {
  id: string;
  title: string;
  description: string;
  cta: string;
  articles: readonly RelationshipArticleSummary[];
}

export interface RelationshipArticleDetail extends RelationshipArticleSummary {
  collectionId: string;
  markdown: string;
}

export const RELATIONSHIP_COLLECTIONS: readonly RelationshipCollection[] = [
  {
    "id": "attitudes-and-behavior",
    "title": "Attitudes and Behavior",
    "description": "Guide believers toward transformed attitudes and godly behavior. Topics include pride vs. humility, fear vs. faith, anger vs. forgiveness, purity, contentment, honesty, and more.",
    "cta": "Browse Attitudes & Behavior",
    "articles": [
      {
        "number": 1,
        "slug": "change-attitudes-and-behavior",
        "title": "Change Attitudes and Behavior"
      },
      {
        "number": 2,
        "slug": "dealing-with-behavior-problems",
        "title": "Dealing with Behavior Problems"
      },
      {
        "number": 3,
        "slug": "pride-vs-humility",
        "title": "Pride vs. Humility"
      },
      {
        "number": 4,
        "slug": "fear-vs-faith",
        "title": "Fear vs. Faith"
      },
      {
        "number": 5,
        "slug": "anger-vs-forgiveness",
        "title": "Anger vs. Forgiveness"
      },
      {
        "number": 6,
        "slug": "overindulgence-vs-moderation",
        "title": "Overindulgence vs. Moderation"
      },
      {
        "number": 7,
        "slug": "immorality-vs-purity",
        "title": "Immorality vs. Purity"
      },
      {
        "number": 8,
        "slug": "dissatisfaction-vs-contentment",
        "title": "Dissatisfaction vs. Contentment"
      },
      {
        "number": 9,
        "slug": "deceit-vs-honesty",
        "title": "Deceit vs. Honesty"
      },
      {
        "number": 10,
        "slug": "divisiveness-disturbing-the-peace",
        "title": "Divisiveness vs. Harmony"
      },
      {
        "number": 11,
        "slug": "rebellion-vs-obedience",
        "title": "Rebellion vs. Obedience"
      },
      {
        "number": 12,
        "slug": "irresponsibility-vs-diligence",
        "title": "Irresponsibility vs. Diligence"
      }
    ]
  },
  {
    "id": "dating-and-courtship",
    "title": "Dating and Courtship",
    "description": "Discover God’s best for finding a soul mate. Seven practical chapters from Soul Mates by God cover starting with yourself, taking the next step, examining motives, making wise decisions, and avoiding common traps.",
    "cta": "Browse Dating & Courtship",
    "articles": [
      {
        "number": 1,
        "slug": "discover-gods-best-for-you",
        "title": "Discover God’s Best for You"
      },
      {
        "number": 2,
        "slug": "it-starts-with-me",
        "title": "It Starts with Me"
      },
      {
        "number": 3,
        "slug": "the-next-step",
        "title": "The Next Step"
      },
      {
        "number": 4,
        "slug": "wrong-motives",
        "title": "Wrong Motives"
      },
      {
        "number": 5,
        "slug": "poor-decision-making",
        "title": "Poor Decision-making"
      },
      {
        "number": 6,
        "slug": "pursue-oneness-potential",
        "title": "Pursue “Oneness” Potential"
      },
      {
        "number": 7,
        "slug": "avoid-the-type-trap",
        "title": "Avoid the “Type” Trap"
      }
    ]
  },
  {
    "id": "marriage-gods-way",
    "title": "Marriage God’s Way",
    "description": "Teach couples biblical principles for a healthy marriage. Twenty topics cover cultivating marriage, communication, leadership, forgiveness, respect, partnership, and building a solid foundation.",
    "cta": "Browse Marriage God’s Way",
    "articles": [
      {
        "number": 1,
        "slug": "how-to-cultivate-marriage",
        "title": "How to Cultivate Marriage"
      },
      {
        "number": 2,
        "slug": "building-harmony-in-marriage",
        "title": "Building Harmony in Marriage"
      },
      {
        "number": 3,
        "slug": "are-you-and-your-spouse-not-getting-along",
        "title": "Are You and Your Spouse Not Getting Along?"
      },
      {
        "number": 4,
        "slug": "a-solid-foundation",
        "title": "A Solid Foundation"
      },
      {
        "number": 5,
        "slug": "spirit-filled-marriage",
        "title": "Spirit-Filled Marriage"
      },
      {
        "number": 6,
        "slug": "who-is-the-leader",
        "title": "Who is the Leader?"
      },
      {
        "number": 7,
        "slug": "marriage-gods-way",
        "title": "Marriage God’s Way"
      },
      {
        "number": 8,
        "slug": "good-communication",
        "title": "Good Communication"
      },
      {
        "number": 9,
        "slug": "marriage-partnership",
        "title": "Marriage Partnership"
      },
      {
        "number": 10,
        "slug": "an-inner-life-for-a-healthy-marriage",
        "title": "An Inner Life for a Healthy Marriage"
      },
      {
        "number": 11,
        "slug": "marriage-boundaries",
        "title": "Marriage Boundaries"
      },
      {
        "number": 12,
        "slug": "like-minded-marriage",
        "title": "Like-Minded Marriage"
      },
      {
        "number": 13,
        "slug": "escaping-difficult-situations",
        "title": "Escaping Difficult Situations"
      },
      {
        "number": 14,
        "slug": "competing-spouses",
        "title": "Competing Spouses"
      },
      {
        "number": 15,
        "slug": "the-need-for-forgiveness",
        "title": "The Need for Forgiveness"
      },
      {
        "number": 16,
        "slug": "its-the-little-things",
        "title": "It’s the Little Things"
      },
      {
        "number": 17,
        "slug": "the-need-for-respect",
        "title": "The Need for Respect"
      },
      {
        "number": 18,
        "slug": "the-need-for-repentance",
        "title": "The Need for Repentance"
      },
      {
        "number": 19,
        "slug": "when-independence-is-bad",
        "title": "When Independence is Bad"
      },
      {
        "number": 20,
        "slug": "great-expectations",
        "title": "Great Expectations"
      }
    ]
  },
  {
    "id": "parenting",
    "title": "Parenting",
    "description": "Practical help for raising children God’s way. Eighteen topics cover building a healthy family, parents with power, discipline with love, setting limits, modeling behavior, honoring parents, and more.",
    "cta": "Browse Parenting Resources",
    "articles": [
      {
        "number": 1,
        "slug": "how-to-build-a-healthy-family",
        "title": "How to Build a Healthy Family"
      },
      {
        "number": 2,
        "slug": "parents-with-power",
        "title": "Parents with Power"
      },
      {
        "number": 3,
        "slug": "modeling-behavior-for-children",
        "title": "Modeling Behavior for Children"
      },
      {
        "number": 4,
        "slug": "honoring-parents",
        "title": "Honoring Parents"
      },
      {
        "number": 5,
        "slug": "im-not-having-fun-yet",
        "title": "I’m Not Having Fun Yet!"
      },
      {
        "number": 6,
        "slug": "discipline-with-love-and-conviction",
        "title": "Discipline with Love and Conviction"
      },
      {
        "number": 7,
        "slug": "setting-limits",
        "title": "Setting Limits"
      },
      {
        "number": 8,
        "slug": "the-truth-about-consequences",
        "title": "The Truth about Consequences"
      },
      {
        "number": 9,
        "slug": "helping-kids-live-within-limits",
        "title": "Helping Kids Live Within Limits"
      },
      {
        "number": 10,
        "slug": "expect-respect-from-your-children",
        "title": "Expect Respect from Your Children"
      },
      {
        "number": 11,
        "slug": "enforcing-boundaries-with-children",
        "title": "Enforcing Boundaries with Children"
      },
      {
        "number": 12,
        "slug": "setting-reasonable-limits-for-kids",
        "title": "Setting Reasonable Limits for Kids"
      },
      {
        "number": 13,
        "slug": "cooperative-parenthood",
        "title": "Cooperative Parenthood"
      },
      {
        "number": 14,
        "slug": "four-building-blocks-for-raising-children",
        "title": "Four Building Blocks for Raising Children"
      },
      {
        "number": 15,
        "slug": "everyone-wanting-their-own-way",
        "title": "Everyone Wanting Their Own Way"
      },
      {
        "number": 16,
        "slug": "damaging-comparisons",
        "title": "Damaging Comparisons"
      },
      {
        "number": 17,
        "slug": "a-mother-daughter-battle",
        "title": "A Mother-Daughter Battle"
      },
      {
        "number": 18,
        "slug": "act-like-a-parent",
        "title": "Act Like a Parent!"
      }
    ]
  }
];

export function getRelationshipCollection(collectionId: string): RelationshipCollection | undefined {
  return RELATIONSHIP_COLLECTIONS.find((c) => c.id === collectionId);
}

export function getRelationshipArticleSummary(
  collectionId: string,
  slug: string,
): { collection: RelationshipCollection; article: RelationshipArticleSummary; index: number } | undefined {
  const collection = getRelationshipCollection(collectionId);
  if (!collection) return undefined;
  const index = collection.articles.findIndex((a) => a.slug === slug);
  if (index < 0) return undefined;
  return { collection, article: collection.articles[index], index };
}

export async function loadRelationshipArticle(
  collectionId: string,
  slug: string,
): Promise<RelationshipArticleDetail> {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const res = await fetch(
    `${base}/relationships/articles/${encodeURIComponent(collectionId)}/${encodeURIComponent(slug)}.json`,
  );
  if (!res.ok) {
    throw new Error(`Unable to load article (${res.status}).`);
  }
  return (await res.json()) as RelationshipArticleDetail;
}
