import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import { AlertCircle } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import { ShareButton } from "@/components/share-button";
import { ResourceMarkdown } from "@/components/bible-resources/resource-markdown";
import { normalizeSourceUrl } from "@/lib/bible-resources";
import NotFound from "@/pages/not-found";
import {
  getTeachingSeriesArticleSummary,
  loadTeachingSeriesArticle,
  TEACHING_SERIES,
  type TeachingSeriesArticleDetail,
  type TeachingSeriesId,
} from "@/data/teaching-series";

function TeachingSeriesArticle({ seriesId }: { seriesId: TeachingSeriesId }) {
  const { slug = "" } = useParams<{ slug: string }>();
  const match = getTeachingSeriesArticleSummary(seriesId, slug);
  const [article, setArticle] = useState<TeachingSeriesArticleDetail | null>(
    null,
  );
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!match) return;
    let active = true;
    setArticle(null);
    setError("");
    loadTeachingSeriesArticle(seriesId, match.article.slug)
      .then((data) => {
        if (active) setArticle(data);
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load this article.",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [seriesId, match?.article.slug]);

  const localLinks = useMemo(() => {
    const map = new Map<string, string>();
    for (const series of Object.values(TEACHING_SERIES)) {
      map.set(normalizeSourceUrl(series.basePath), series.basePath);
      for (const item of series.articles) {
        const href = `${series.basePath}/${item.slug}`;
        map.set(normalizeSourceUrl(href), href);
      }
    }
    return map;
  }, []);

  if (!match) {
    return <NotFound />;
  }

  const { series, article: summary, index } = match;
  const prev = index > 0 ? series.articles[index - 1] : null;
  const next =
    index < series.articles.length - 1 ? series.articles[index + 1] : null;

  return (
    <Layout>
      <div className="container mx-auto max-w-3xl px-5 py-8 sm:px-8 md:py-12">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            className="-ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link href={series.basePath}>
              <ChevronLabel direction="left" text={series.title} />
            </Link>
          </Button>
          <ShareButton
            title={`${summary.title} | ${series.title}`}
            text={`Read "${summary.title}" from ${series.title} on JesusOnline Follow.`}
            label="Share"
            className="h-9 border-warm-200 hover:bg-warm-50"
          />
        </div>

        <header className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-warm-700">
            {series.title} · {summary.number} of {series.articles.length}
          </p>
          <h1 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {summary.title}
          </h1>
          {summary.summary && (
            <p className="mt-3 text-lg font-medium text-warm-700">
              {summary.summary}
            </p>
          )}
          <div className="mt-5 h-1 w-16 rounded-full bg-warm-accent" />
        </header>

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
              href={`${series.basePath}/${prev.slug}`}
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Previous
              </span>
              <span className="mt-1 text-base font-bold text-navy">
                <ChevronLabel
                  direction="left"
                  text={`${prev.number}. ${prev.title}`}
                />
              </span>
            </Link>
          ) : (
            <Link
              href={series.basePath}
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Series overview
              </span>
              <span className="mt-1 text-base font-bold text-navy">
                <ChevronLabel direction="left" text={series.title} />
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={`${series.basePath}/${next.slug}`}
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Next
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text={`${next.number}. ${next.title}`} />
              </span>
            </Link>
          ) : (
            <Link
              href={series.basePath}
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Series complete
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text={`Back to ${series.title}`} />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </Layout>
  );
}

export function FaithArticlePage() {
  return <TeachingSeriesArticle seriesId="faith" />;
}

export function DiscipleTruthsArticlePage() {
  return <TeachingSeriesArticle seriesId="disciples-truths" />;
}

export function JesusTruthsArticlePage() {
  return <TeachingSeriesArticle seriesId="jesus-truths" />;
}
