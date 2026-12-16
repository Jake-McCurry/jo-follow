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
  getRelationshipArticleSummary,
  loadRelationshipArticle,
  RELATIONSHIP_COLLECTIONS,
  type RelationshipArticleDetail,
} from "@/data/relationships-articles";

const EXTRA_LOCAL_LINKS = [
  "/videos/playlists/5-steps-to-break-destructive-behavior",
  "/relationships",
];

export function RelationshipsArticlePage() {
  const { collection: collectionId = "", slug = "" } = useParams<{
    collection: string;
    slug: string;
  }>();
  const match = getRelationshipArticleSummary(collectionId, slug);
  const [article, setArticle] = useState<RelationshipArticleDetail | null>(null);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!match) return;
    let active = true;
    setArticle(null);
    setError("");
    loadRelationshipArticle(match.collection.id, match.article.slug)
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
  }, [match?.collection.id, match?.article.slug]);

  const localLinks = useMemo(() => {
    const map = new Map<string, string>();
    for (const col of RELATIONSHIP_COLLECTIONS) {
      for (const item of col.articles) {
        const href = `/relationships/${col.id}/${item.slug}`;
        map.set(normalizeSourceUrl(href), href);
      }
    }
    for (const href of EXTRA_LOCAL_LINKS) {
      map.set(normalizeSourceUrl(href), href);
    }
    return map;
  }, []);

  if (!match) {
    return <NotFound />;
  }

  const { collection, article: summary, index } = match;
  const prev = index > 0 ? collection.articles[index - 1] : null;
  const next =
    index < collection.articles.length - 1
      ? collection.articles[index + 1]
      : null;
  const collectionIndex = RELATIONSHIP_COLLECTIONS.findIndex(
    (c) => c.id === collection.id,
  );
  const nextCollection =
    collectionIndex >= 0 && collectionIndex < RELATIONSHIP_COLLECTIONS.length - 1
      ? RELATIONSHIP_COLLECTIONS[collectionIndex + 1]
      : null;

  return (
    <Layout>
      <div className="container mx-auto max-w-3xl px-5 py-8 sm:px-8 md:py-12">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Button
            asChild
            variant="ghost"
            className="-ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link href="/relationships">
              <ChevronLabel
                direction="left"
                text="Building Healthy Relationships"
              />
            </Link>
          </Button>
          <ShareButton
            title={`${summary.title} | ${collection.title}`}
            text={`Read "${summary.title}" from ${collection.title} on JesusOnline Follow.`}
            label="Share"
            className="h-9 border-warm-200 hover:bg-warm-50"
          />
        </div>

        <header className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-warm-700">
            {collection.title} · Article {summary.number} of{" "}
            {collection.articles.length}
          </p>
          <h1 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
            {summary.title}
          </h1>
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
              href={`/relationships/${collection.id}/${prev.slug}`}
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Previous article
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
              href="/relationships"
              className="flex flex-col rounded-xl border border-card-border bg-card p-5 shadow-sm transition-all hover:border-warm-300 hover:bg-warm-50/50"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                All collections
              </span>
              <span className="mt-1 text-base font-bold text-navy">
                <ChevronLabel
                  direction="left"
                  text="Building Healthy Relationships"
                />
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={`/relationships/${collection.id}/${next.slug}`}
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Next article
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text={`${next.number}. ${next.title}`} />
              </span>
            </Link>
          ) : nextCollection ? (
            <Link
              href={`/relationships/${nextCollection.id}/${nextCollection.articles[0].slug}`}
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Next collection
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text={nextCollection.title} />
              </span>
            </Link>
          ) : (
            <Link
              href="/relationships"
              className="flex flex-col rounded-xl border border-t-4 border-card-border border-t-warm-accent bg-navy p-5 text-white shadow-sm transition-all hover:bg-navy/95 sm:items-end sm:text-right"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                Explore more
              </span>
              <span className="mt-1 text-base font-bold text-white">
                <ChevronLabel text="All Relationship Resources" />
              </span>
            </Link>
          )}
        </nav>
      </div>
    </Layout>
  );
}
