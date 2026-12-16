import { useEffect } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ConnectWithGodSection } from "@/components/connect-with-god-section";
import { ShareButton } from "@/components/share-button";
import { BookOpen, Search, HelpCircle, Compass, Download, Library, PlayCircle } from "lucide-react";
import { ChevronLabel } from "@/components/navigation-chevrons";
import optimizedImages from "virtual:optimized-images";

const guideCoverUrl = `${import.meta.env.BASE_URL}guide-cover.png`;
const homeHeroUrl = `${import.meta.env.BASE_URL}walking-with-jesus-hero-ankle-crop.jpg`;
const guideDownloadUrl = `${import.meta.env.BASE_URL}adventure-guide.pdf`;

export function Home() {
  useEffect(() => {
    if (window.location.hash === "#connect-with-god") {
      document.getElementById("connect-with-god")?.scrollIntoView();
    }
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative flex h-[240px] items-start overflow-hidden bg-[#003A66] text-white sm:h-[260px] md:h-[clamp(180px,20.833333vw,320px)]">
        <picture>
          {/* Object-cover needs roughly 735–795 image pixels across on the tall mobile crop, not just the viewport width. */}
          <source type="image/webp" srcSet={optimizedImages.hero.map(image => `${image.src} ${image.width}w`).join(", ")} sizes="(max-width: 767px) 800px, 100vw" />
        <img
          src={homeHeroUrl}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        </picture>
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="container relative px-5 sm:px-8 mx-auto max-w-4xl text-center animate-in slide-in-from-bottom-8 duration-700" style={{ textShadow: "0 2px 6px rgba(0, 0, 0, 0.65)" }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-white text-balance leading-[1.1]">
              Walking with Jesus
            </h1>
            <p className="text-lg md:text-xl font-bold text-white max-w-2xl mx-auto leading-relaxed" style={{ textShadow: "0 1px 3px rgba(0, 0, 0, 0.95), 0 2px 8px rgba(0, 0, 0, 0.8)" }}>
              Deepen your walk. Discover His purpose. Come back again.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-primary/15 bg-primary/10 py-2">
        <div className="container mx-auto flex max-w-4xl justify-center px-5 sm:px-8">
          <ShareButton
            title="Walking with Jesus"
            text="Deepen your walk. Discover His purpose. Come back again."
            label="Send this page to yourself"
            variant="outline"
          />
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto max-w-5xl space-y-8 px-5 py-8 sm:px-8 md:space-y-10 md:py-10">
        
        <ConnectWithGodSection />

        {/* Featured Guide */}
        <section className="relative overflow-hidden rounded-2xl bg-card p-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 fill-mode-both md:p-10">
          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="shrink-0 flex items-center justify-center w-full md:w-48 mb-6 md:mb-0">
              <picture>
                <source type="image/webp" srcSet={optimizedImages.cover.map(image => `${image.src} ${image.width}w`).join(", ")} sizes="(min-width: 768px) 240px, 200px" />
                <img src={guideCoverUrl} alt="The Adventure of Living with Jesus Guide" width={392} height={507} loading="lazy" decoding="async" className="w-full max-w-[200px] md:max-w-full rounded-xl shadow-lg border border-border/20 rotate-[-2deg] hover:rotate-0 transition-transform duration-500" />
              </picture>
            </div>
            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="inline-block px-3 py-1 bg-warm-accent/15 text-warm-accent text-xs font-bold uppercase tracking-wider rounded-full mb-2">
                Featured Guide
              </div>
              <h2 className="text-3xl font-bold text-secondary-foreground">The Adventure of Living with Jesus</h2>
              <p className="text-secondary-foreground/80 text-lg max-w-xl mx-auto md:mx-0">
                A clear, steady companion for the first steps—and for the journey that follows.
              </p>
            </div>
            <div className="mt-6 flex w-full shrink-0 flex-col gap-2 md:mt-0 md:w-auto">
              <Button asChild size="lg" variant="warm" className="h-14 px-10 text-xl shadow-md">
                <Link href="/adv/begin-the-adventure">Start the Guide</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a href={guideDownloadUrl} download="The-Adventure-of-Living-with-Jesus.pdf">
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Books & Videos Showcase */}
        <section
          aria-labelledby="books-videos-heading"
          className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 fill-mode-both"
        >
          <div className="mb-8 text-center">
            <h2 id="books-videos-heading" className="mb-4 text-3xl font-bold text-foreground">
              Books &amp; Videos
            </h2>
            <div className="mx-auto h-1 w-16 rounded-full bg-warm-accent" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="flex h-full flex-col p-7 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warm-100 text-warm-700 transition-transform group-hover:scale-105">
                    <Library className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-warm-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-warm-800">
                    Go Further · Books
                  </span>
                </div>
                <h3 className="mb-2 text-2xl font-bold text-secondary-foreground">
                  Go Further Library
                </h3>
                <p className="mb-6 flex-1 text-base leading-relaxed text-muted-foreground">
                  Explore five foundational books on walking in the Spirit, your new identity in Christ, cultivating a heart after God, and growing in maturity—read online or download free PDF eBooks.
                </p>
                <Button asChild size="lg" variant="warm" className="w-full sm:w-auto sm:self-start">
                  <Link href="/gf/">
                    <ChevronLabel text="Explore Books" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="flex h-full flex-col p-7 sm:p-8">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warm-100 text-warm-700 transition-transform group-hover:scale-105">
                    <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-warm-accent/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-warm-800">
                    Videos · Watch &amp; Share
                  </span>
                </div>
                <h3 className="mb-2 text-2xl font-bold text-secondary-foreground">
                  Watch the Videos
                </h3>
                <p className="mb-6 flex-1 text-base leading-relaxed text-muted-foreground">
                  Rewatch God’s Vision for Your Life and explore six encouraging video playlists on hope in times of crisis, experiencing God’s love, spiritual maturity, and breaking destructive habits.
                </p>
                <Button asChild size="lg" className="w-full sm:w-auto sm:self-start group-hover:bg-[#004E8A]">
                  <Link href="/videos">
                    <ChevronLabel text="Watch Videos" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Where to begin */}
        <section className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Where Would You Like to Begin?</h2>
            <div className="w-16 h-1 bg-warm-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="pt-8 pb-6 px-6 flex flex-col h-full items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-warm-100 text-warm-700 transition-transform group-hover:scale-110">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">I Just Began Following Jesus</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                  Something real has started. Here are simple next steps to help you understand what happened and walk forward with confidence.
                </p>
                <Button asChild className="h-auto min-h-11 w-full group-hover:bg-[#004E8A]">
                  <Link href="/xp/received?journey=received&entry=landing&step=xp">
                    <ChevronLabel text="Begin Here" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="pt-8 pb-6 px-6 flex flex-col h-full items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-warm-100 text-warm-700 transition-transform group-hover:scale-110">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">I’m Returning to Jesus</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                  Turning toward Him again matters. These pages will help you renew your walk and move forward with clarity.
                </p>
                <Button asChild className="h-auto min-h-11 w-full group-hover:bg-[#004E8A]">
                  <Link href="/xp/rededicated?journey=rededicated&entry=landing&step=xp">
                    <ChevronLabel text="Welcome Back" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="pt-8 pb-6 px-6 flex flex-col h-full items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-warm-100 text-warm-700 transition-transform group-hover:scale-110">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">I Already Walk with Jesus</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                  Whether you want to be refreshed in the foundations or find clear ways to help others, you are in the right place.
                </p>
                <Button asChild className="h-auto min-h-11 w-full group-hover:bg-[#004E8A]">
                  <Link href="/xp/believer?journey=believer&entry=landing&step=xp">
                    <ChevronLabel text="Continue Growing" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="group flex h-full flex-col border-card-border bg-card shadow-sm transition-all hover:border-warm-400 hover:bg-warm-100 hover:shadow-md">
              <CardContent className="pt-8 pb-6 px-6 flex flex-col h-full items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-warm-100 text-warm-700 transition-transform group-hover:scale-110">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">I’m Still Considering Jesus</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                  You do not have to decide today. It’s all right to be unsure. Start with your questions, at your own pace.
                </p>
                <Button asChild className="h-auto min-h-11 w-full group-hover:bg-[#004E8A]">
                  <Link href="/xp/did-not-pray?journey=did-not-pray&entry=landing&step=xp">
                    <ChevronLabel text="Explore My Questions" tone="light" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Support CTA */}
        <section className="mx-auto max-w-3xl rounded-2xl border border-card-border bg-card p-8 text-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both md:p-10">
          <h2 className="text-2xl font-bold text-foreground mb-4">We’re Here If You Need Anything</h2>
          <p className="text-muted-foreground mb-8">
            If something is on your mind or you would simply like help finding the right resource, feel free to reach out.
          </p>
          <Button asChild size="lg" variant="warm" className="shadow-md">
            <Link href="/message">Send a Message</Link>
          </Button>
        </section>

      </div>
    </Layout>
  );
}
