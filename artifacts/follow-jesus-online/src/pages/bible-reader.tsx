import { Link, useRoute, useLocation, useSearch } from "wouter"
import { Layout } from "@/components/layout"
import { useListBibleBooks, useGetBiblePassage, getGetBiblePassageQueryKey, getListBibleBooksQueryKey } from "@workspace/api-client-react"
import { SelectNative } from "@/components/ui/select-native"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, AlertCircle, Search } from "lucide-react"
import { ChevronLabel } from "@/components/navigation-chevrons"
import { useState, useMemo, useEffect, useSyncExternalStore, FormEvent } from "react"
import { BibleStudyTools } from "@/components/bible-study-tools"
import { BibleRecap } from "@/components/bible-recap"
import { getVerseKey, type HighlightColor, type StudyVerse, useBibleStudy } from "@/hooks/use-bible-study"
import { cn } from "@/lib/utils"
import { toggleSelectedVerse } from "@/lib/bible-verse-selection"
import { scrollToBibleVerse, verseNumbersFromHash } from "@/lib/bible-verse-navigation"
import { BIBLE_QUERY_STALE_MS, preloadBibleRoute } from "@/lib/bible-route-preload"
export { preloadBibleRoute }

const hashEvents = ["hashchange", "popstate", "pushState", "replaceState"]
function subscribeToHash(onChange: () => void) {
  hashEvents.forEach(event => window.addEventListener(event, onChange))
  return () => hashEvents.forEach(event => window.removeEventListener(event, onChange))
}
const readHash = () => window.location.hash

const verseHighlightClasses: Record<HighlightColor, string> = {
  yellow: "bg-amber-200/80",
  blue: "bg-sky-200/80",
  green: "bg-emerald-200/80",
  pink: "bg-pink-200/80",
  purple: "bg-purple-200/80",
}

export function BibleReaderPage() {
  const [match, params] = useRoute("/bible/:book/:chapter")
  const [, setLocation] = useLocation()
  const search = useSearch()
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => "")
  const [selectedVerses, setSelectedVerses] = useState<StudyVerse[]>([])
  const selectedVerse = selectedVerses[0] ?? null
  const study = useBibleStudy()
  const version = new URLSearchParams(search).get("version") === "KJV" ? "KJV" : "NET"
  const chapterHref = (book: string, chapter: number, nextVersion = version) =>
    `/bible/${encodeURIComponent(book)}/${chapter}${nextVersion === "KJV" ? "?version=KJV" : ""}`
  
  let bookParam = "John"
  try {
    bookParam = decodeURIComponent(params?.book || "John")
  } catch {
    bookParam = "John"
  }
  const parsedChapter = Number.parseInt(params?.chapter || "1", 10)
  const chapterParam = Number.isSafeInteger(parsedChapter) && parsedChapter > 0 ? parsedChapter : 1

  const { data: books, isLoading: isBooksLoading } = useListBibleBooks({ query: { queryKey: getListBibleBooksQueryKey(), staleTime: BIBLE_QUERY_STALE_MS } })
  
  const passageQuery = `${bookParam} ${chapterParam}`
  const { data: passage, isLoading: isPassageLoading, error: passageError } = useGetBiblePassage(
    { passage: passageQuery, version },
    { query: { enabled: match && !!bookParam && !!chapterParam, queryKey: getGetBiblePassageQueryKey({ passage: passageQuery, version }), staleTime: BIBLE_QUERY_STALE_MS } }
  )

  const currentBook = useMemo(() => {
    return books?.find(b => b.name.toLowerCase() === bookParam.toLowerCase())
  }, [books, bookParam])

  const canonicalBookName = currentBook?.name || bookParam

  useEffect(() => {
    if (!isBooksLoading && books && !currentBook) {
      setLocation(chapterHref("John", 1), { replace: true })
    }
  }, [books, currentBook, isBooksLoading, setLocation])

  useEffect(() => {
    setSelectedVerses([])
  }, [bookParam, chapterParam, version])

  useEffect(() => {
    if (!match) return
    study.setLastRead({
      bookName: canonicalBookName,
      chapter: chapterParam,
      reference: passage?.reference || `${canonicalBookName} ${chapterParam}`,
    })
  }, [canonicalBookName, chapterParam, match, passage?.reference, study.setLastRead])

  useEffect(() => {
    if (!passage || isPassageLoading) return
    const verseNumbers = new Set(verseNumbersFromHash(hash))
    const verses: StudyVerse[] = passage.verses.filter(item => verseNumbers.has(item.verse)).map(verse => ({
      id: getVerseKey(verse.bookName, verse.chapter, verse.verse),
      bookName: verse.bookName, chapter: verse.chapter, verse: verse.verse, text: verse.text, version,
    }))
    if (!verses.length) return
    setSelectedVerses(verses)
    let cancelled = false
    let frame = 0
    // Native anchors run before asynchronously fetched verses exist. Wait for
    // the rendered text and web fonts so the final verse position is accurate.
    const positionVerse = () => {
      if (cancelled) return
      frame = window.requestAnimationFrame(() => {
        if (!cancelled) scrollToBibleVerse(verses[0].verse)
      })
    }
    positionVerse()
    void document.fonts?.ready.then(positionVerse)
    return () => {
      cancelled = true
      window.cancelAnimationFrame(frame)
    }
  }, [passage, isPassageLoading, version, hash, bookParam, chapterParam])

  // Search state
  const [searchInput, setSearchInput] = useState("")

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    if (!searchInput.trim()) return
    
    // Parse input to jump to book and chapter
    const str = searchInput.trim()
    const match = str.match(/^((?:[1-3]\s+)?[A-Za-z\s]+)\s+(\d+)(?:\s*:\s*(\d+)(?:-\d+)?)?$/)
    
    if (match) {
      const b = match[1].trim()
      const c = match[2].trim()
      setLocation(`${chapterHref(b, Number(c))}${match[3] ? `#verse-${Number(match[3])}` : ""}`)
      setSearchInput("")
    } else {
      // Fallback: assume they just typed a book name
      const fallbackMatch = str.match(/^((?:[1-3]\s+)?[A-Za-z\s]+)$/)
      if (fallbackMatch) {
        setLocation(chapterHref(fallbackMatch[1].trim(), 1))
        setSearchInput("")
      }
    }
  }

  // Navigation handlers
  const goToNextChapter = () => {
    if (!currentBook || !books) return
    if (chapterParam < currentBook.chapters) {
      setLocation(chapterHref(currentBook.name, chapterParam + 1))
    } else {
      const bookIndex = books.findIndex(b => b.id === currentBook.id)
      if (bookIndex !== -1 && bookIndex < books.length - 1) {
        const nextBook = books[bookIndex + 1]
        setLocation(chapterHref(nextBook.name, 1))
      }
    }
  }

  const goToPrevChapter = () => {
    if (!currentBook || !books) return
    if (chapterParam > 1) {
      setLocation(chapterHref(currentBook.name, chapterParam - 1))
    } else {
      const bookIndex = books.findIndex(b => b.id === currentBook.id)
      if (bookIndex > 0) {
        const prevBook = books[bookIndex - 1]
        setLocation(chapterHref(prevBook.name, prevBook.chapters))
      }
    }
  }

  const chapterOptions = Array.from({ length: currentBook?.chapters || 1 }, (_, i) => i + 1)
  const bookIndex = books?.findIndex((book) => book.id === currentBook?.id) ?? -1
  const nextChapter = currentBook && chapterParam < currentBook.chapters
    ? { bookName: currentBook.name, chapter: chapterParam + 1 }
    : books && bookIndex >= 0 && bookIndex < books.length - 1
      ? { bookName: books[bookIndex + 1].name, chapter: 1 }
      : null

  return (
    <Layout>
      <div className="container mx-auto max-w-[1600px] px-4 py-8 sm:px-6 md:py-10">
        <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)_290px] xl:grid-cols-[270px_minmax(0,760px)_310px] xl:justify-center">
          <div className="order-2 lg:order-1">
          <BibleStudyTools
            study={study}
            bookName={canonicalBookName}
            chapter={chapterParam}
            reference={passage?.reference || `${canonicalBookName} ${chapterParam}`}
            selectedVerse={selectedVerse}
            selectedVerses={selectedVerses}
            onClearSelection={() => setSelectedVerses([])}
            nextChapter={nextChapter}
            version={version}
          />
          </div>

          <div className="order-1 min-w-0 pb-32 lg:order-2 lg:pb-0">
            <Link href="/bible/resources" className="bible-resources-entry -mt-3 mb-1" data-testid="link-bible-resources">
              <ChevronLabel text="See Bible Resources" />
            </Link>
            {/* Navigation Toolbar */}
            <div className="mb-8 flex flex-col items-center justify-between gap-3 rounded-xl border border-card-border bg-card p-3 shadow-sm 2xl:flex-row sm:p-4">
              <div className="flex w-full flex-wrap items-center gap-2 2xl:w-auto">
                <div className="min-w-[120px] flex-1 sm:w-[140px] sm:flex-none">
                <SelectNative
                  value={canonicalBookName}
                  onChange={(e) => setLocation(chapterHref(e.target.value, 1))}
                  className="bg-white font-medium text-foreground"
                  disabled={isBooksLoading}
                  aria-label="Select Bible Book"
                >
                  {isBooksLoading ? (
                    <option>Loading...</option>
                  ) : (
                    books?.map(b => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))
                  )}
                </SelectNative>
                </div>

                <div className="w-24 sm:w-28">
                <SelectNative
                  value={chapterParam.toString()}
                  onChange={(e) => setLocation(chapterHref(canonicalBookName, Number(e.target.value)))}
                  className="bg-white font-medium text-foreground"
                  disabled={!currentBook}
                  aria-label="Select Chapter"
                >
                  {chapterOptions.map(c => (
                    <option key={c} value={c}>Ch. {c}</option>
                  ))}
                </SelectNative>
                </div>
                <div className="w-full sm:w-auto sm:min-w-[11rem]">
                  <p id="bible-translation-label" className="mb-1 text-xs font-bold uppercase tracking-[.15em] text-muted-foreground">Translation</p>
                  <div role="group" aria-labelledby="bible-translation-label" className="flex rounded-md border border-[var(--color-border-control)] bg-white p-1">
                    {(["NET", "KJV"] as const).map(value => (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={version === value}
                        onClick={() => {
                          if (version !== value) setLocation(chapterHref(canonicalBookName, chapterParam, value))
                        }}
                        className={`min-h-11 flex-1 whitespace-nowrap rounded border px-4 py-2 text-sm font-bold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500 focus-visible:ring-offset-2 ${version === value ? "border-warm-500 bg-warm-100" : "border-transparent hover:bg-warm-50"}`}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <form onSubmit={handleSearch} className="relative w-full 2xl:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Go to a chapter, e.g. John 3"
                  value={searchInput}
                  onChange={e => setSearchInput(e.target.value)}
                  className="bg-white pl-9 transition-colors focus:bg-white focus-visible:ring-warm-500"
                  aria-label="Search reference"
                />
              </form>
            </div>

            {/* Reader Content */}
            <div className="relative min-h-[60vh] overflow-hidden rounded-xl border border-card-border bg-card px-5 py-10 shadow-sm sm:px-10 sm:py-14">
              <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-transparent via-warm-400 to-transparent opacity-50" />

              {isPassageLoading ? (
                <div className="flex h-64 flex-col items-center justify-center space-y-4 text-muted-foreground animate-in fade-in zoom-in-95 duration-300">
                  <Loader2 className="h-8 w-8 animate-spin text-warm-600" />
                  <p>Loading {bookParam} {chapterParam}...</p>
                </div>
              ) : passageError ? (
                <div className="flex h-64 flex-col items-center justify-center space-y-4 text-destructive animate-in fade-in zoom-in-95 duration-300">
                  <AlertCircle className="h-12 w-12" />
                  <p className="text-center font-medium">Sorry, we couldn't load this passage.</p>
                  <Button variant="outline" onClick={() => window.location.reload()}>Try Again</Button>
                </div>
              ) : passage ? (
                <article>
                  <h1 className="mb-4 text-center text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {passage.reference}
                  </h1>
                  <p className="mb-8 text-center text-sm text-muted-foreground">
                    Tap one or more verses to select them.{" "}
                    <a href="#choose-a-verse" className="font-semibold text-navy underline underline-offset-4"
                      onClick={event => {
                        event.preventDefault()
                        const panel = document.getElementById("choose-a-verse")
                        panel?.focus({ preventScroll: true })
                        panel?.scrollIntoView({ behavior: "instant", block: "start" })
                      }}>See Study Tools</a>
                  </p>
                  <div className="font-sans text-lg leading-loose tracking-wide text-foreground/90">
                    <p className="mb-6">
                      {passage.verses.map((verse) => {
                        const studyVerse: StudyVerse = {
                          id: getVerseKey(verse.bookName, verse.chapter, verse.verse),
                          bookName: verse.bookName,
                          chapter: verse.chapter,
                          verse: verse.verse,
                          text: verse.text,
                          version,
                        }
                        const highlight = study.data.highlights[studyVerse.id]?.color
                        const isSelected = selectedVerses.some(item => item.id === studyVerse.id)

                        return (
                          <span
                            key={studyVerse.id}
                            id={`verse-${verse.verse}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              if (window.getSelection()?.toString().trim()) return
                              setSelectedVerses(current => toggleSelectedVerse(current, studyVerse))
                            }}
                            onKeyDown={(event) => {
                              if (event.key === "Enter" || event.key === " ") {
                                event.preventDefault()
                                setSelectedVerses(current => toggleSelectedVerse(current, studyVerse))
                              }
                            }}
                            className={cn(
                              "mr-1 inline cursor-pointer select-text rounded-md px-1 text-left transition-colors hover:bg-warm-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500 focus-visible:ring-offset-2",
                              highlight && verseHighlightClasses[highlight],
                              isSelected && "ring-2 ring-warm-500/50 ring-offset-1",
                            )}
                            aria-pressed={isSelected}
                            aria-label={`Select ${verse.bookName} ${verse.chapter}:${verse.verse}`}
                          >
                            <sup className="relative top-[-0.2em] mr-1 select-none align-super text-[0.7em] font-bold text-warm-700">
                              {verse.verse}
                            </sup>
                            <span>{verse.text}</span>
                          </span>
                        )
                      })}
                    </p>
                  </div>

                  <div className="mt-16 space-y-2 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
                    <p className="mx-auto max-w-xl leading-relaxed opacity-80">{passage.copyright}</p>
                  </div>
                </article>
              ) : null}
            </div>

            {/* Bottom Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <Button
                variant="outline"
                onClick={goToPrevChapter}
                className="gap-2 border-warm-200 bg-white hover:bg-warm-50"
                disabled={isPassageLoading || (currentBook?.id === books?.[0]?.id && chapterParam === 1)}
              >
                <ChevronLabel text="Previous" direction="left" />
              </Button>

              <Button
                variant="outline"
                onClick={goToNextChapter}
                className="gap-2 border-warm-200 bg-white hover:bg-warm-50"
                disabled={isPassageLoading || (currentBook?.id === books?.[books.length - 1]?.id && chapterParam === currentBook?.chapters)}
              >
                <ChevronLabel text="Next" />
              </Button>
            </div>
          </div>

          <div className="order-3 lg:order-3"><BibleRecap /></div>
        </div>
      </div>
    </Layout>
  )
}