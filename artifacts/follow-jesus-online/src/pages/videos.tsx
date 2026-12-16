import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { REWATCH_VIDEOS } from "@/data/rewatch-videos";
import { playlistThumbnailUrl, VIDEO_PLAYLISTS } from "@/data/video-playlists";
import { ChevronLabel } from "@/components/navigation-chevrons";

export function VideosPage({ videoId }: { videoId?: string } = {}) {
  const videos = videoId ? REWATCH_VIDEOS.filter(video => video.id === videoId) : REWATCH_VIDEOS;
  return (
    <Layout>
      <div className="container mx-auto max-w-4xl px-5 py-8 sm:px-8 md:py-10">
        <div className="mb-8 animate-in fade-in slide-in-from-left-4 duration-500">
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground -ml-4">
            <Link href="/">
              <ChevronLabel direction="left" text="Back to start" />
            </Link>
          </Button>
        </div>

        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">{videoId ? videos[0]?.title : "Watch the Videos"}</h1>
          <div className="w-16 h-1 bg-warm-accent mx-auto rounded-full"></div>
        </div>

        <div className="space-y-12">
          {videos.map((video, index) => (
            <section key={video.id} aria-labelledby={`video-title-${video.id}`}>
              <h2 id={`video-title-${video.id}`} className="mb-4 text-2xl font-bold text-navy sm:text-3xl">
                {video.title}
              </h2>
              <div className="bg-card rounded-2xl overflow-hidden shadow-lg border border-card-border aspect-video w-full">
                <iframe
                  data-testid={`video-${video.id}`}
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                  title={video.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <Accordion
                type="single"
                collapsible
                className="mt-4 rounded-xl border border-card-border bg-card px-5 sm:px-6"
              >
                <AccordionItem value={`transcript-${video.id}`} className="border-0">
                  <AccordionTrigger
                    aria-label={`Read the transcript of ${video.title}`}
                    className="gap-4 py-5 text-base font-semibold text-navy"
                  >
                    Read the transcript
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    {video.transcript ? (
                      <div className="space-y-5 text-base leading-relaxed text-slate sm:text-lg">
                        {video.transcript.blocks.map((block, blockIndex) =>
                          block.kind === "heading" ? (
                            <h3 key={blockIndex} className="pt-3 text-lg font-bold text-navy sm:text-xl">
                              {block.text}
                            </h3>
                          ) : block.kind === "list" ? (
                            <p key={blockIndex} className="pl-5">• {block.text}</p>
                          ) : (
                            <p key={blockIndex}>{block.text}</p>
                          ),
                        )}
                      </div>
                    ) : (
                      <p className="text-base leading-relaxed text-slate">
                        The transcript for this video is not available on this page yet.
                      </p>
                    )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </section>
          ))}
        </div>

        {!videoId && (
          <section
            aria-labelledby="video-playlists-heading"
            className="mt-16 border-t border-border/60 pt-12"
            data-testid="video-playlists-section"
          >
            <div className="mb-8 text-center">
              <h2
                id="video-playlists-heading"
                className="mb-3 font-serif text-3xl font-bold text-foreground sm:text-4xl"
              >
                Video Playlists
              </h2>
              <div className="mx-auto h-1 w-16 rounded-full bg-warm-accent" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VIDEO_PLAYLISTS.map((playlist) => (
                <Link
                  key={playlist.slug}
                  href={`/videos/playlists/${playlist.slug}`}
                  data-testid={`playlist-card-${playlist.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-card-border bg-card shadow-sm transition-all hover:border-warm-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-500"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-navy/10">
                    <img
                      src={playlistThumbnailUrl(playlist)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-foreground/85 px-2.5 py-1 text-xs font-semibold text-white">
                      {playlist.videos.length === 1
                        ? "1 video"
                        : `${playlist.videos.length} videos`}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <h3 className="text-lg font-bold leading-snug text-navy group-hover:text-warm-700">
                      {playlist.title}
                    </h3>
                    <span className="mt-4 inline-flex text-sm font-semibold text-warm-700">
                      <ChevronLabel text="View full playlist" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
