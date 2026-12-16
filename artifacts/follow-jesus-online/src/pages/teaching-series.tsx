import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import {
  TEACHING_SERIES,
  type TeachingSeriesId,
} from "@/data/teaching-series";

function TeachingSeriesHub({ seriesId }: { seriesId: TeachingSeriesId }) {
  const series = TEACHING_SERIES[seriesId];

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
            {series.title}
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-warm-700 sm:text-xl">
            {series.subtitle}
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-warm-accent" />
        </header>

        <section className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">
          {series.quote && (
            <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
              <p className="text-lg leading-relaxed">{series.quote.text}</p>
              <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
                —{" "}
                <Link
                  href={series.quote.href}
                  className="underline underline-offset-4 hover:text-navy"
                >
                  {series.quote.reference}
                </Link>
              </footer>
            </blockquote>
          )}

          {series.introParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>

        <section
          id="series-articles"
          aria-labelledby="series-articles-heading"
          className="mt-12 scroll-mt-28"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="series-articles-heading"
              className="text-2xl font-bold text-navy sm:text-3xl"
            >
              {series.articlesHeading}
            </h2>
            <p className="text-sm text-muted-foreground">
              {series.articlesSubtitle}
            </p>
          </div>

          <ol className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
            {series.articles.map((article) => (
              <li
                key={article.slug}
                className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-warm-50/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warm-100 text-sm font-bold text-navy">
                    {article.number}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={`${series.basePath}/${article.slug}`}
                      className="text-base font-bold text-navy hover:text-warm-700 sm:text-lg"
                    >
                      {article.title}
                    </Link>
                    {article.summary && (
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {article.summary}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center pl-11 sm:pl-0">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-warm-200 hover:bg-warm-50"
                  >
                    <Link href={`${series.basePath}/${article.slug}`}>
                      Read
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {series.closingParagraphs.length > 0 && (
          <section
            aria-labelledby="series-closing-heading"
            className="mx-auto mt-14 max-w-3xl space-y-6 border-t border-border/60 pt-10 text-lg leading-relaxed text-foreground/90"
          >
            <h2
              id="series-closing-heading"
              className="text-2xl font-bold text-navy sm:text-3xl"
            >
              {series.closingHeading}
            </h2>
            {series.closingParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {series.closingQuote && (
              <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
                <p className="text-lg leading-relaxed">
                  {series.closingQuote.text}
                </p>
                <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
                  —{" "}
                  <Link
                    href={series.closingQuote.href}
                    className="underline underline-offset-4 hover:text-navy"
                  >
                    {series.closingQuote.reference}
                  </Link>
                </footer>
              </blockquote>
            )}
          </section>
        )}
      </div>
    </Layout>
  );
}

export function FaithPage() {
  return <TeachingSeriesHub seriesId="faith" />;
}

export function DiscipleTruthsPage() {
  return <TeachingSeriesHub seriesId="disciples-truths" />;
}

export function JesusTruthsPage() {
  return <TeachingSeriesHub seriesId="jesus-truths" />;
}
