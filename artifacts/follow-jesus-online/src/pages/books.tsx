import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { GO_FURTHER_BOOKS } from "@/data/go-further-library";
import { ChevronLabel } from "@/components/navigation-chevrons";

type LibraryBookItem = {
  slug: string;
  href: string;
  title: string;
  subtitle: string;
  desc: string;
};

const ALL_BOOKS: LibraryBookItem[] = [
  {
    slug: "the-adventure-of-living-with-jesus",
    href: "/adv1",
    title: "The Adventure of Living with Jesus",
    subtitle: "Ten Short Readings for Your First Steps with Jesus",
    desc: "Start at the beginning of your walk with Christ, or open the chapter that meets you today.",
  },
  ...GO_FURTHER_BOOKS.map((book) => ({
    slug: book.slug,
    href: `/gf/${book.slug}`,
    title: book.title,
    subtitle: book.subtitle,
    desc: book.desc,
  })),
];

export function BooksPage() {
  return (
    <Layout>
      <div className="min-h-[100dvh] bg-background pb-20" data-testid="books-page">
        <main className="container mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-16">
          <header className="mb-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-warm-300 sm:w-24" />
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-warm-700 sm:text-sm">
                Six books · Your next steps
              </span>
              <div className="h-px w-12 bg-warm-300 sm:w-24" />
            </div>
            <h1 className="mb-7 font-serif text-4xl font-bold uppercase leading-[1.15] tracking-tight text-navy sm:text-5xl md:text-[3.5rem]">
              Books
            </h1>
            <div className="mx-auto max-w-2xl space-y-5 text-lg leading-relaxed text-slate sm:text-[19px]">
              <p>
                Walk through the essentials of following Jesus at your own pace—from your first steps with Him to growing deep in His Word and Spirit.
              </p>
              <p>
                Each one takes a single part of your new life and gives it room—your first steps with Jesus, your heart, your identity, the greatness of God, the Spirit’s presence, and the habits of growing up in Christ.
              </p>
              <p>
                You do not have to read them in order. Begin with the title that meets you today.
              </p>
            </div>
          </header>

          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {ALL_BOOKS.map((book, index) => (
              <Link
                key={book.slug}
                href={book.href}
                data-testid={`books-card-${index + 1}`}
                className="group flex overflow-hidden rounded-xl border border-card-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-warm-500 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <span className="w-2 shrink-0 border-r border-warm-500 bg-blue-900 sm:w-3" aria-hidden="true" />
                <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 sm:py-8">
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-warm-700">
                    Book {index + 1} of {ALL_BOOKS.length}
                  </span>
                  <h2 className="mt-2 font-sans text-2xl font-bold uppercase leading-tight text-navy transition-colors group-hover:text-brand sm:text-3xl">
                    {book.title}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-slate">{book.subtitle}</p>
                  <p className="mt-4 max-w-2xl leading-relaxed text-slate">{book.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand">
                    <ChevronLabel text="Open this book" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </Layout>
  );
}
