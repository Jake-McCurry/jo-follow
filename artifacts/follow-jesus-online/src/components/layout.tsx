import { type ReactNode, useEffect, useRef, useState } from "react"
import { Link, useLocation } from "wouter"
import { TopicMenuBar } from "@/components/topic-menu-bar"
import { Button } from "@/components/ui/button"
import { takeSessionResumePage, isSamePage, saveRecentPage } from "@/hooks/use-recent-page"
import joLogo from "@/assets/jol-logo-white.png"
import { Languages } from "lucide-react"

export function Layout({ children, trackHistory = true }: { children: ReactNode; trackHistory?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [location] = useLocation()
  const [recentPage, setRecentPage] = useState<string | null>(null)
  const resumeChecked = useRef(false)
  const initialLocation = useRef(location)

  useEffect(() => {
    // A temporary lazy-page placeholder must not consume the session's resume offer.
    if (!trackHistory) return;
    if (!resumeChecked.current) {
      resumeChecked.current = true
      setRecentPage(takeSessionResumePage())
    } else if (location !== initialLocation.current) {
      setRecentPage(null)
    }
    saveRecentPage(location)
  }, [location, trackHistory])

  const resumePage = recentPage && !isSamePage(recentPage, location) ? recentPage : null
  const dismissResume = () => {
    setRecentPage(null)
  }

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-50 rounded-sm bg-white px-4 py-2 font-semibold text-foreground shadow-md focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to main content
      </a>
      <header data-site-header className="relative sticky top-0 z-40 w-full bg-brand shadow-sm">
        <div className="mx-auto flex h-16 max-w-[1800px] items-center justify-between px-5 sm:px-8 md:h-[70px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 sm:gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand"
            aria-label="JesusOnline Follow home"
          >
            <img
              src={joLogo}
              alt=""
              width="352"
              height="356"
              className="h-8 w-auto shrink-0 sm:h-10"
            />
            <span className="font-sans text-lg font-bold tracking-wide text-white whitespace-nowrap sm:text-xl">JesusOnline Follow</span>
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/translate"
            aria-label="Translate this page — instructions"
            title="Translate this page"
            onClick={() => setIsMenuOpen(false)}
            className="inline-flex h-11 w-11 items-center justify-center rounded text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Languages className="h-6 w-6" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white text-white font-medium tracking-wide font-sans"
            aria-expanded={isMenuOpen}
            aria-controls="site-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <span className="inline-block pl-1 text-sm sm:text-base">MENU</span>
            <div className="flex h-10 w-6 flex-col items-center justify-center gap-[5px]">
              <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-200 origin-center ${isMenuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-200 ${isMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 rounded-full bg-white transition-all duration-200 origin-center ${isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </div>
          </button>
          </div>
        </div>
        <TopicMenuBar />
        {isMenuOpen && (
          <nav
            id="site-menu"
            className="absolute right-5 top-full w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-b-xl border border-border bg-white shadow-xl sm:right-8"
            aria-label="Main navigation"
          >
            <div className="flex flex-col p-2">
              <Link
                href="/adv/begin-the-adventure"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Begin the Guide
              </Link>
              <Link
                href="/gf/"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Go Further
              </Link>
              <Link
                href="/adv/citizen-of-heaven"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Going to Heaven?
              </Link>
              <Link
                href="/videos"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Watch the Videos
              </Link>
              <Link
                href="/bible/John/1"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-left text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Read the NET Bible
              </Link>
              <Link
                href="/knowing-god"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Knowing God / Topical Bible
              </Link>
              <Link
                href="/connect-with-god"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Connect with God
              </Link>
              <a
                href="https://equip.jesusonline.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Discipleship
              </a>
              <Link
                href="/message"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Questions &amp; Comments
              </Link>
              <a
                href="https://jesusonlineministries.org/about-us"
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-warm-200 px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                About Us
              </a>
              <Link
                href="/xp-pages"
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-warm-50 hover:text-warm-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                Return to Start Page
              </Link>
            </div>
          </nav>
        )}
      </header>

      {resumePage && (
        <div className="border-b border-secondary-foreground/10 bg-card py-3 text-secondary-foreground">
          <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-5 text-sm sm:flex-row sm:gap-5 sm:px-8">
            <span className="font-medium">Pick up where you left off...</span>
            <div className="flex gap-2">
              <Button asChild size="sm" variant="default" className="h-7 px-3">
                <Link href={resumePage} onClick={dismissResume}>Continue</Link>
              </Button>
              <Button size="sm" variant="ghost" className="h-7" onClick={dismissResume}>
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      )}

      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      <footer className="mt-12 border-t border-foreground/10 bg-foreground py-9 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center text-sm text-primary-foreground/80">
          <p>© {new Date().getFullYear()} JesusOnline Ministries. All rights reserved.</p>
          <nav aria-label="Footer" className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3">
            <a href="https://jesusonlineministries.org/about-us" className="underline underline-offset-4 hover:text-white">About Us</a>
            <Link href="/message" className="underline underline-offset-4 hover:text-white">Contact Us</Link>
            <Link href="/translate" className="underline underline-offset-4 hover:text-white">Translate</Link>
          </nav>
          <a
            href="https://jesusonlineministries.org/privacy-policy/"
            className="mt-3 inline-block underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
          >
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  )
}