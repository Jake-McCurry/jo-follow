import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "wouter";
import { Play } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ChevronLabel } from "@/components/navigation-chevrons";
import { ShareButton } from "@/components/share-button";
import NotFound from "@/pages/not-found";
import {
  getVideoPlaylist,
  playlistThumbnailUrl,
  VIDEO_PLAYLISTS,
} from "@/data/video-playlists";

function initialIndexForPlaylist(videos: readonly { id: string }[]): number {
  if (typeof window === "undefined") return 0;
  const requested = new URLSearchParams(window.location.search).get("v");
  if (!requested) return 0;
  const found = videos.findIndex((video) => video.id === requested);
  return found >= 0 ? found : 0;
}

export function VideoPlaylistPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const playlist = getVideoPlaylist(slug);
  const [activeIndex, setActiveIndex] = useState(() =>
    playlist ? initialIndexForPlaylist(playlist.videos) : 0,
  );
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playlist) return;
    setActiveIndex(initialIndexForPlaylist(playlist.videos));
  }, [playlist]);

  if (!playlist) {
    return <NotFound />;
  }

  const activeVideo = playlist.videos[activeIndex] ?? playlist.videos[0];
  const videoCountLabel =
    playlist.videos.length === 1 ? "1 video" : `${playlist.videos.length} videos`;
  const otherPlaylists = VIDEO_PLAYLISTS.filter(
    (item) => item.slug !== playlist.slug,
  );

  const selectVideo = (index: number, scrollToPlayer = false) => {
    const next = playlist.videos[index];
    if (!next) return;
    setActiveIndex(index);
    const url = new URL(window.location.href);
    url.searchParams.set("v", next.id);
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    if (scrollToPlayer && playerRef.current) {
      playerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Layout>
      <div className="container mx-auto max-w-4xl px-5 py-8 sm:px-8 md:py-10">
        <div className="mb-6">
          <Button
            asChild
            variant="ghost"
            className="-ml-4 text-muted-foreground hover:text-foreground"
          >
            <Link href="/videos">
              <ChevronLabel direction="left" text="All videos" />
            </Link>
          </Button>
        </div>

        <header className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-warm-700">
            Playlist · {videoCountLabel}
          </p>
          <h1 className="mb-4 font-serif text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            {playlist.title}
          </h1>
          <div className="mx-auto h-1 w-16 rounded-full bg-warm-accent" />
        </header>

        <section
          ref={playerRef}
          aria-labelledby="active-playlist-video-title"
          className="scroll-mt-28"
        >
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-card-border bg-card shadow-lg">
            <iframe
              key={activeVideo.id}
              data-testid={`playlist-player-${activeVideo.id}`}
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${activeVideo.id}?rel=0`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="mt-4 flex flex-col gap-4 rounded-xl border border-card-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Video {activeIndex + 1} of {playlist.videos.length}
              </p>
              <h2
                id="active-playlist-video-title"
                className="mt-0.5 text-xl font-bold text-navy sm:text-2xl"
              >
                {activeVideo.title}
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {playlist.videos.length > 1 && (
                <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={activeIndex === 0}
                    onClick={() => selectVideo(activeIndex - 1)}
                    className="border-warm-200 hover:bg-warm-50"
                  >
                    <ChevronLabel direction="left" text="Previous" />
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={activeIndex === playlist.videos.length - 1}
                    onClick={() => selectVideo(activeIndex + 1)}
                    className="border-warm-200 hover:bg-warm-50"
                  >
                    <ChevronLabel text="Next" />
                  </Button>
                </>
              )}
              <ShareButton
                title={`${activeVideo.title} | ${playlist.title}`}
                text={`Watch "${activeVideo.title}" from the ${playlist.title} playlist on JesusOnline Follow.`}
                label="Share"
                className="h-9 border-warm-200 hover:bg-warm-50"
              />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="playlist-videos-heading"
          className="mt-10"
        >
          <h2
            id="playlist-videos-heading"
            className="mb-4 text-xl font-bold text-navy sm:text-2xl"
          >
            Videos in this playlist ({playlist.videos.length})
          </h2>
          <ol className="space-y-3">
            {playlist.videos.map((video, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={video.id}>
                  <button
                    type="button"
                    onClick={() => selectVideo(index, true)}
                    aria-current={isActive ? "true" : undefined}
                    data-testid={`playlist-item-${video.id}`}
                    className={`group flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500 ${
                      isActive
                        ? "border-warm-500 bg-warm-50 shadow-sm"
                        : "border-card-border bg-card hover:border-warm-300 hover:bg-warm-50/50"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-warm-700 text-white"
                          : "bg-warm-100 text-navy"
                      }`}
                    >
                      {isActive ? (
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>

                    <div className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg bg-navy/10 sm:w-36">
                      <img
                        src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold leading-snug text-navy group-hover:text-warm-700 sm:text-lg">
                        {video.title}
                      </p>
                      {isActive && (
                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-warm-700">
                          Now playing
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <section
          aria-labelledby="more-playlists-heading"
          className="mt-14 border-t border-border/60 pt-10"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2
              id="more-playlists-heading"
              className="text-xl font-bold text-navy sm:text-2xl"
            >
              More Video Playlists
            </h2>
            <Link
              href="/videos"
              className="text-sm font-semibold text-warm-700 hover:underline underline-offset-4"
            >
              <ChevronLabel text="Back to Videos" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherPlaylists.map((item) => (
              <Link
                key={item.slug}
                href={`/videos/playlists/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-card-border bg-card shadow-sm transition-all hover:border-warm-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-navy/10">
                  <img
                    src={playlistThumbnailUrl(item)}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-md bg-foreground/85 px-2 py-0.5 text-xs font-semibold text-white">
                    {item.videos.length === 1
                      ? "1 video"
                      : `${item.videos.length} videos`}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="text-base font-bold leading-snug text-navy group-hover:text-warm-700">
                    {item.title}
                  </h3>
                  <span className="mt-3 inline-flex text-sm font-semibold text-warm-700">
                    <ChevronLabel text="View full playlist" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
