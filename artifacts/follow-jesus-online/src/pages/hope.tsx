import { Link } from "wouter";
import { BookOpen, PlayCircle, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import { HOPE_ARTICLES } from "@/data/hope-articles";

export function HopePage() {
  const scrollToArticles = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("hope-articles");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Layout>
      <div className="container mx-auto max-w-4xl px-5 py-8 sm:px-8 md:py-12">
        <div className="mb-6">
          <Button
            asChild
            variant="ghost"
            className="-ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link href="/">
              <ChevronLabel direction="left" text="Back to start" />
            </Link>
          </Button>
        </div>

        <header className="mb-10 text-center">
          <h1 className="mb-3 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Hope in Times of Crisis
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-warm-700 sm:text-xl">
            Biblical hope that holds when life feels overwhelming
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-warm-accent" />
        </header>

        <section className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">
          <p>
            When trouble comes—whether sudden crisis, lingering pain, unanswered
            prayer, or deep disappointment—God does not leave you alone. He is
            present, He keeps His promises, and He offers real hope that is
            stronger than your circumstances.
          </p>

          <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
            <p className="text-lg leading-relaxed">
              “The LORD Himself goes before you; He will be with you. He will
              never leave you or forsake you. Do not be afraid or discouraged.”
            </p>
            <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
              —{" "}
              <Link
                href="/bible/Deuteronomy/31#verse-8"
                className="underline underline-offset-4 hover:text-navy"
              >
                Deuteronomy 31:8
              </Link>
            </footer>
          </blockquote>

          <p>
            These free resources from JesusOnline Ministries are designed to
            help you (and those you care about) find solid, biblical hope for
            life’s hardest seasons. Each short article and video points you back
            to who God is and what He has promised.
          </p>
        </section>

        <section
          aria-labelledby="hope-collection-heading"
          className="mt-12"
        >
          <h2
            id="hope-collection-heading"
            className="mb-6 text-center text-2xl font-bold text-navy sm:text-3xl"
          >
            Explore the Full Resource Collection
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-card-border bg-card p-6 shadow-sm">
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-100 text-warm-700">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">
                  Hope in Times of Crisis Articles
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Eighteen practical topics that prepare you with biblical hope
                  for life’s journey. Read the full set of articles anytime.
                </p>
              </div>
              <a
                href="#hope-articles"
                onClick={scrollToArticles}
                className="mt-5 inline-flex text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
              >
                <ChevronLabel text="Browse All Articles" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-card-border bg-card p-6 shadow-sm">
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-100 text-warm-700">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">
                  Hope in Times of Crisis Video Playlist
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Short, encouraging videos that walk through the same truths.
                  Ideal for personal encouragement or small-group use.
                </p>
              </div>
              <Link
                href="/videos/playlists/hope-in-times-of-crisis"
                className="mt-5 inline-flex text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
              >
                <ChevronLabel text="Watch the Playlist" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-card-border bg-card p-6 shadow-sm">
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-100 text-warm-700">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">
                  God’s Promises for Hope
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Anchor your heart in God’s specific promises when you need
                  hope. These verses point you to His faithfulness in every kind
                  of crisis.
                </p>
              </div>
              <Link
                href="/promises"
                className="mt-5 inline-flex text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
              >
                <ChevronLabel text="Read God’s Promises" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="hope-articles"
          aria-labelledby="hope-articles-heading"
          className="mt-14 scroll-mt-28"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="hope-articles-heading"
              className="text-2xl font-bold text-navy sm:text-3xl"
            >
              Articles (18 Topics)
            </h2>
            <p className="text-sm text-muted-foreground">
              Prepare with biblical hope in God for life’s journey.
            </p>
          </div>

          <ol className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
            {HOPE_ARTICLES.map((article) => (
              <li
                key={article.slug}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-warm-50/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warm-100 text-sm font-bold text-navy">
                    {article.number}
                  </span>
                  <Link
                    href={`/hope/${article.slug}`}
                    className="text-base font-bold text-navy hover:text-warm-700 sm:text-lg"
                  >
                    {article.title}
                  </Link>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-11 sm:pl-0">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-warm-200 hover:bg-warm-50"
                  >
                    <Link href={`/hope/${article.slug}`}>Read</Link>
                  </Button>
                  {article.videoId && (
                    <Button
                      asChild
                      size="sm"
                      variant="ghost"
                      className="text-warm-700 hover:bg-warm-50 hover:text-warm-800"
                    >
                      <Link
                        href={`/videos/playlists/hope-in-times-of-crisis?v=${article.videoId}`}
                      >
                        <PlayCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />
                        Video
                      </Link>
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-labelledby="where-to-find-hope-heading"
          className="mx-auto mt-14 max-w-3xl space-y-6 border-t border-border/60 pt-10 text-lg leading-relaxed text-foreground/90"
        >
          <h2
            id="where-to-find-hope-heading"
            className="text-2xl font-bold text-navy sm:text-3xl"
          >
            Where Can You Find Hope?
          </h2>
          <p>
            Hope is not wishful thinking. It is confident trust in the God who
            is always with you and who keeps His promises. Start with one of the
            resources above and let His Word speak into your situation today.
          </p>
          <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
            <p className="text-lg leading-relaxed">
              “Now may the God of hope fill you with all joy and peace as you
              believe in him, so that you may abound in hope by the power of the
              Holy Spirit.”
            </p>
            <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
              —{" "}
              <Link
                href="/bible/Romans/15#verse-13"
                className="underline underline-offset-4 hover:text-navy"
              >
                Romans 15:13
              </Link>
            </footer>
          </blockquote>
        </section>
      </div>
    </Layout>
  );
}
