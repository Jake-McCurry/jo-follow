import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { AlertCircle, PlayCircle } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import { ShareButton } from "@/components/share-button";
import { ResourceMarkdown } from "@/components/bible-resources/resource-markdown";
import { normalizeSourceUrl } from "@/lib/bible-resources";
import NotFound from "@/pages/not-found";
import {
  getHopeArticleSummary,
  HOPE_ARTICLES,
  loadHopeArticle,
  type HopeArticleDetail,
} from "@/data/hope-articles";

const EXTRA_LOCAL_LINKS = [
  "/videos/playlists/experience-gods-love",
  "/videos/playlists/hope-in-times-of-crisis",
  "/adv/begin-the-adventure",
  "/adv/the-holy-spirit",
  "/adv/living-a-life-of-purpose",
  "/adv/belonging-to-gods-family",
  "/promises",
];

export function HopeArticlePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const summary = getHopeArticleSummary(slug);
  const [article, setArticle] = useState<HopeArticleDetail | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!summary) return;
    let active = true;
    setArticle(null);
    setError("");
    loadHopeArticle(summary.slug)
      .then((data) => {
        if (active) setArticle(data);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load this article.");
        }
      });
    return () => {
      active = false;
    };
  }, [summary]);

  const localLinks = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of HOPE_ARTICLES) {
      const href = `/hope/${item.slug}`;
      map.set(normalizeSourceUrl(href), href);
    }
    for (const href of EXTRA_LOCAL_LINKS) {
      map.set(normalizeSourceUrl(href), href);
    }
    return map;
  }, []);

  if (!summary) {
    return <NotFound />;
  }

  const index = HOPE_ARTICLES.findIndex((item) => item.slug === summary.slug);
  const prev = index > 0 ? HOPE_ARTICLES[index - 1] : null;
  const next = index < HOPE_ARTICLES.length - 1 ? HOPE_ARTICLES[index + 1] : null;

  return (
    <Layout>
      <div className="container mx-auto max-w-3xl px-5 py-8 sm:px-8 md:py-12">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            className="-ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link href="/hope">
              <ChevronLabel direction="left" text="Hope in Times of Crisis" />
            </Link>
          </Button>
          <ShareButton
            title={`${summary.title} | Hope in Times of Crisis`}
            text={`Read "${summary.title}" from Hope in Times of Crisis on JesusOnline Follow.`}
            label="Share"
            className="h-9 border-warm-200 hover:bg-warm-50"
          />
        </div>

        <header className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-warm-700">
            Hope in Times of Crisis · Article {summary.number} of {HOPE_ARTICLES.length}
          </p>
          <h1 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {summary.title}
          </h1>
          <div className="mt-5 h-1 w-16 rounded-full bg-warm-accent" />
        </header>

        {summary.videoId && (
          <section aria-label="Summary video" className="mb-10">
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-card-border bg-card shadow-md">
              <iframe
                data-testid={`hope-video-${summary.videoId}`}
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${summary.videoId}?rel=0`}
                title={`${summary.title} — Summary Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
            <div className="mt-2.5 flex justify-end">
              <Link
                href={`/videos/playlists/hope-in-times-of-crisis?v=${summary.videoId}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
              >
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Open in Hope in Times of Crisis playlist
              </Link>
            </div>
          </section>
        )}

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center text-destructive"
          >
            <AlertCircle className="mx-auto mb-2 h-6 w-6" />
            <p className="font-semibold">{error}</p>
          </div>
        ) : !article ? (
          <div
            role="status"
            aria-live="polite"
            className="py-12 text-center text-muted-foreground"
          >
            Loading article…
          </div>
        ) : (
          <article className="rounded-2xl border border-card-border bg-card px-6 py-7 shadow-sm sm:px-10 sm:py-9">
            <ResourceMarkdown
              markdown={article.markdown}
              book={null}
              links={localLinks}
              survey={false}
            />
          </article>
        )}

        <nav
          aria-label="Article navigation"
          className="mt-10 grid grid-cols-1 gap-4 border-t border-border/60 pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={`/hope/${prev.slug}`}
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Previous article
              </span>
              <span className="mt-1 text-base font-bold text-navy">
                <ChevronLabel direction="left" text={`${prev.number}. ${prev.title}`} />
              </span>
            </Link>
          ) : (
            <Link
              href="/hope"
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Series overview
              </span>
              <span className="mt-1 text-base font-bold text-navy">
                <ChevronLabel direction="left" text="All Hope in Times of Crisis" />
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={`/hope/${next.slug}`}
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Next article
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text={`${next.number}. ${next.title}`} />
              </span>
            </Link>
          ) : (
            <Link
              href="/promises"
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Continue exploring
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text="God’s Promises for Hope" />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </Layout>
  );
}
