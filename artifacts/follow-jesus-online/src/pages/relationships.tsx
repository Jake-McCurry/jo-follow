import { Link } from "wouter";
import { Heart, HeartHandshake, Home, ShieldCheck } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import { RELATIONSHIP_COLLECTIONS } from "@/data/relationships-articles";

const COLLECTION_ICONS = {
  "attitudes-and-behavior": ShieldCheck,
  "dating-and-courtship": Heart,
  "marriage-gods-way": HeartHandshake,
  parenting: Home,
} as const;

export function RelationshipsPage() {
  const scrollToCollection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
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
            Building Healthy Relationships
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-warm-700 sm:text-xl">
            Practical biblical help for attitudes, dating, marriage, and parenting
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-warm-accent" />
        </header>

        <section className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/90">
          <p>
            Healthy relationships begin with a transformed heart. God cares about
            how we treat one another—at home, in dating, in marriage, and with
            our children. These resources give clear, biblical guidance for
            building relationships that honor Him and bless others.
          </p>

          <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
            <p className="text-lg leading-relaxed">
              “Love one another. As I have loved you, so you must love one
              another. By this everyone will know that you are my disciples, if
              you love one another.”
            </p>
            <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
              —{" "}
              <Link
                href="/bible/John/13#verse-34"
                className="underline underline-offset-4 hover:text-navy"
              >
                John 13:34–35
              </Link>
            </footer>
          </blockquote>

          <p>
            Explore the collections below. Each set of articles points you back
            to God’s design for relationships and offers practical steps for
            everyday life.
          </p>
        </section>

        <section
          aria-labelledby="relationships-collections-heading"
          className="mt-12"
        >
          <h2
            id="relationships-collections-heading"
            className="mb-6 text-center text-2xl font-bold text-navy sm:text-3xl"
          >
            Resource Collections
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {RELATIONSHIP_COLLECTIONS.map((collection) => {
              const Icon =
                COLLECTION_ICONS[
                  collection.id as keyof typeof COLLECTION_ICONS
                ] ?? Heart;
              return (
                <div
                  key={collection.id}
                  className="flex flex-col justify-between rounded-2xl border border-card-border bg-card p-6 shadow-sm"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-warm-100 text-warm-700">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full bg-warm-50 px-3 py-1 text-xs font-semibold text-warm-800">
                        {collection.articles.length} articles
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-navy">
                      {collection.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {collection.description}
                    </p>
                  </div>
                  <a
                    href={`#${collection.id}`}
                    onClick={(event) => scrollToCollection(event, collection.id)}
                    className="mt-5 inline-flex text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
                  >
                    <ChevronLabel text={collection.cta} />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-14 space-y-14">
          {RELATIONSHIP_COLLECTIONS.map((collection) => (
            <section
              key={collection.id}
              id={collection.id}
              aria-labelledby={`heading-${collection.id}`}
              className="scroll-mt-28"
            >
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id={`heading-${collection.id}`}
                  className="text-2xl font-bold text-navy sm:text-3xl"
                >
                  {collection.title}
                </h2>
                <span className="text-sm font-medium text-muted-foreground">
                  {collection.articles.length} articles
                </span>
              </div>

              <ol className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm">
                {collection.articles.map((article) => (
                  <li
                    key={article.slug}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-warm-50/50"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warm-100 text-sm font-bold text-navy">
                        {article.number}
                      </span>
                      <Link
                        href={`/relationships/${collection.id}/${article.slug}`}
                        className="text-base font-bold text-navy hover:text-warm-700 sm:text-lg"
                      >
                        {article.title}
                      </Link>
                    </div>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="shrink-0 border-warm-200 hover:bg-warm-50"
                    >
                      <Link
                        href={`/relationships/${collection.id}/${article.slug}`}
                      >
                        Read
                      </Link>
                    </Button>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <section
          aria-labelledby="start-building-relationships-heading"
          className="mx-auto mt-14 max-w-3xl space-y-6 border-t border-border/60 pt-10 text-lg leading-relaxed text-foreground/90"
        >
          <h2
            id="start-building-relationships-heading"
            className="text-2xl font-bold text-navy sm:text-3xl"
          >
            Start Building Healthy Relationships
          </h2>
          <p>
            God designed us for relationship—with Him and with one another.
            Choose the area that fits your current season and take the next step
            with His help.
          </p>
          <blockquote className="rounded-r-xl border-l-4 border-warm-500 bg-warm-50/70 px-6 py-5 italic text-foreground">
            <p className="text-lg leading-relaxed">
              “And whatever you do, whether in word or deed, do it all in the
              name of the Lord Jesus, giving thanks to God the Father through
              him.”
            </p>
            <footer className="mt-2 not-italic text-sm font-semibold text-warm-800">
              —{" "}
              <Link
                href="/bible/Colossians/3#verse-17"
                className="underline underline-offset-4 hover:text-navy"
              >
                Colossians 3:17
              </Link>
            </footer>
          </blockquote>
        </section>
      </div>
    </Layout>
  );
}
