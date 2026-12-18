import { Link, useRoute } from "wouter";
import { ChevronsRight } from "lucide-react";
import { Layout } from "@/components/layout";
import { ShareButton } from "@/components/share-button";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/not-found";

type XPType = "received" | "rededicated" | "believer" | "did-not-pray";

interface XPQuestion {
  title: string;
  href: string;
}

interface XPTopic {
  title: string;
  description: string;
  href: string;
}

const STANDARD_QUESTIONS: readonly XPQuestion[] = [
  {
    title: "What does it mean that Jesus now lives within me?",
    href: "/adv/begin-the-adventure",
  },
  {
    title: "Who am I now that I belong to Jesus?",
    href: "/adv/your-new-identity-christ",
  },
  {
    title: "How can I be sure that I’m going to heaven?",
    href: "/adv/citizen-of-heaven",
  },
  {
    title: "What kind of power does God give me?",
    href: "/adv/the-holy-spirit",
  },
  {
    title: "How do I really get to know Jesus?",
    href: "/xp/know-Jesus",
  },
];

const DID_NOT_PRAY_QUESTIONS: readonly XPQuestion[] = [
  {
    title: "What would it mean if Jesus lived within me?",
    href: "/adv/begin-the-adventure",
  },
  {
    title: "Who would I become if I belonged to Jesus?",
    href: "/adv/your-new-identity-christ",
  },
  {
    title: "How can anyone be sure they’re going to heaven?",
    href: "/adv/citizen-of-heaven",
  },
  {
    title: "What kind of power does God offer people?",
    href: "/adv/the-holy-spirit",
  },
  {
    title: "How do I really get to know Jesus?",
    href: "/xp/know-Jesus",
  },
];

const EXPLORE_MORE_TOPICS: readonly XPTopic[] = [
  {
    title: "Watch: God’s Vision for Your Life",
    description: "See the purpose God has for you.",
    href: "/videos/Gods-Vision",
  },
  {
    title: "Begin the Adventure",
    description: "A 7-day journey to start strong",
    href: "/adv/begin-the-adventure",
  },
  {
    title: "Connect with God",
    description: "Discover practical ways to walk with God",
    href: "/connect-with-god",
  },
  {
    title: "Hope in Times of Crisis",
    description: "Real hope when life feels overwhelming",
    href: "/hope",
  },
  {
    title: "Successful Relationships",
    description: "Biblical help for attitudes, dating, marriage, & parenting",
    href: "/relationships",
  },
];

const XP_CONTENT: Record<
  XPType,
  {
    title: string;
    subtitle: string;
    questions: readonly XPQuestion[];
    contactText: string;
    contactHeading?: string;
  }
> = {
  received: {
    title: "Welcome to God’s Family!",
    subtitle: "You’ve taken the most important step.",
    questions: STANDARD_QUESTIONS,
    contactText:
      "If a question or concern is on your heart, you’re welcome to share it.",
  },
  rededicated: {
    title: "Welcome Back",
    subtitle: "You rededicated your life to Jesus.",
    questions: STANDARD_QUESTIONS,
    contactText:
      "If something is weighing on you or you simply want help taking the next step, you’re welcome to share it.",
  },
  believer: {
    title: "You’re Already a Believer",
    subtitle: "Practical help to live your faith",
    questions: STANDARD_QUESTIONS,
    contactText:
      "If you have a question or would like help finding the right resource, feel free to reach out.",
  },
  "did-not-pray": {
    title: "Still Thinking It Through?",
    subtitle: "It’s OK to take your time.",
    questions: DID_NOT_PRAY_QUESTIONS,
    contactHeading: "We’re here to answer your questions.",
    contactText:
      "If something is on your mind or you would simply like help finding the right resource, feel free to reach out.",
  },
};

export function XPPage() {
  const [match, params] = useRoute("/xp/:type");

  if (!match || !params?.type) return <NotFound />;

  const type = params.type as XPType;
  const content = Object.hasOwn(XP_CONTENT, type) ? XP_CONTENT[type] : undefined;

  if (!content) return <NotFound />;

  const knowJesusHref = `/xp/know-Jesus?${new URLSearchParams({ journey: type }).toString()}`;

  return (
    <Layout>
      <div
        data-testid="xp-page"
        className="container mx-auto max-w-3xl px-5 py-8 sm:px-8 md:py-11"
      >
        {/* Header Section */}
        <header className="mb-9 text-center animate-in slide-in-from-bottom-4 duration-700">
          <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-warm-accent" />
          <h1 className="mb-3 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {content.title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-warm-700 sm:text-xl">
            {content.subtitle}
          </p>
        </header>

        {/* Questions You May Be Asking */}
        <section
          aria-labelledby="xp-questions-heading"
          className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both"
        >
          <h2
            id="xp-questions-heading"
            className="mb-4 text-2xl font-bold text-navy sm:text-3xl"
          >
            Questions You May Be Asking
          </h2>
          <ol className="divide-y divide-warm-200 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
            {content.questions.map((question, index) => {
              const href =
                question.href === "/xp/know-Jesus" ? knowJesusHref : question.href;
              return (
                <li key={question.title}>
                  <Link
                    href={href}
                    data-testid={`xp-question-${index + 1}`}
                    className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-warm-50 focus-visible:bg-warm-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0095FF]"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warm-100 text-sm font-bold tabular-nums text-navy ring-1 ring-warm-300/70 transition-colors group-hover:bg-warm-accent group-hover:text-white group-hover:ring-warm-accent"
                    >
                      {index + 1}
                    </span>
                    <span className="text-base font-semibold leading-snug text-navy group-hover:text-warm-800 sm:text-lg">
                      {question.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Explore More Helpful Topics */}
        <section
          aria-labelledby="xp-topics-heading"
          className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both"
        >
          <h2
            id="xp-topics-heading"
            className="mb-4 text-2xl font-bold text-navy sm:text-3xl"
          >
            Explore More Helpful Topics
          </h2>
          <ul className="divide-y divide-warm-200 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
            {EXPLORE_MORE_TOPICS.map((topic, index) => (
              <li key={topic.title}>
                <Link
                  href={topic.href}
                  data-testid={`xp-topic-${index + 1}`}
                  className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-warm-50 focus-visible:bg-warm-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0095FF]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E6F5FF] text-[#004E8A] ring-1 ring-[#99D6FF] transition-colors group-hover:bg-[#006BB3] group-hover:text-white group-hover:ring-[#006BB3]"
                  >
                    <ChevronsRight className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-base font-bold leading-snug text-navy group-hover:text-[#004E8A] sm:text-lg">
                      {topic.title}
                    </div>
                    <p className="mt-0.5 text-sm leading-snug text-muted-foreground">
                      {topic.description}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Share bar */}
        <div className="mb-8 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground sm:flex-row">
          <span>Want to come back easily later?</span>
          <ShareButton
            title={content.title}
            text={`I found this helpful: ${content.title} - Follow Jesus Online`}
            label="Save or Send this page"
            variant="secondary"
            className="w-full border-none bg-warm-100 text-warm-900 hover:bg-warm-200 sm:w-auto"
          />
        </div>

        {/* Support CTA */}
        <div className="mx-auto max-w-3xl rounded-2xl border border-card-border bg-card p-8 text-center text-foreground shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both md:p-10">
          <h2 className="mb-4 text-2xl font-bold">
            {content.contactHeading ?? "We’re Here If You Need Anything"}
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            {content.contactText}
          </p>
          <Button asChild size="lg" variant="warm" className="shadow-md">
            <Link href="/message">Send a Message</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
