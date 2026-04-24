import { Layout } from "@/components/Layout";
import { GridVideoCard, VideoCard } from "@/components/VideoCard";
import { VideoSkeleton } from "@/components/VideoSkeleton";
import { useVideoFeed } from "@/hooks/use-video-feed";
import { useCallback, useEffect, useRef } from "react";

export default function Home() {
  const {
    videos,
    isLoading,
    fetchNextPage,
    hasMore,
    likeVideo,
    likedIds,
    savedIds,
    saveVideo,
    localLikeCounts,
    gridMode,
    setGridMode,
  } = useVideoFeed();

  const feedRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation (fullscreen mode only)
  useEffect(() => {
    if (gridMode !== 1) return;
    const feed = feedRef.current;
    if (!feed) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        feed.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        feed.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gridMode]);

  // Load more when user nears the end
  const handleVideoVisible = useCallback(
    (index: number) => {
      if (hasMore && index >= videos.length - 3) {
        fetchNextPage();
      }
    },
    [videos.length, hasMore, fetchNextPage],
  );

  if (isLoading) {
    return (
      <Layout bare>
        <div
          className="w-full h-dvh overflow-hidden"
          data-ocid="home.loading_state"
        >
          <VideoSkeleton />
        </div>
      </Layout>
    );
  }

  if (!isLoading && videos.length === 0) {
    return (
      <Layout bare>
        <div
          className="flex flex-col items-center justify-center h-dvh gap-4 px-8 text-center"
          data-ocid="home.empty_state"
        >
          <span className="text-5xl select-none">📭</span>
          <h2 className="font-display font-bold text-xl text-foreground">
            Nothing here yet
          </h2>
          <p className="text-sm text-muted-foreground">
            Creators are uploading. Check back soon or pull to refresh.
          </p>
        </div>
      </Layout>
    );
  }

  // Grid mode — 2 or 4 column
  if (gridMode !== 1) {
    const cols = gridMode === 4 ? 4 : 2;
    return (
      <Layout bare>
        <div
          className="w-full h-dvh overflow-y-auto pb-20 pt-16 bg-background"
          data-ocid="home.grid_feed"
        >
          {/* Grid mode toggle row */}
          <div className="flex items-center justify-between px-4 mb-3">
            <span className="text-sm font-display font-semibold text-foreground">
              {cols === 2 ? "2-Video Grid" : "4-Video Grid"}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGridMode(1)}
                className="text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-smooth"
                data-ocid="home.exit_grid_button"
              >
                Full Screen
              </button>
              <button
                type="button"
                onClick={() => setGridMode(cols === 2 ? 4 : 2)}
                className="text-xs px-3 py-1.5 rounded-full bg-muted text-foreground font-semibold hover:bg-muted/80 transition-smooth"
                data-ocid="home.grid_switch_button"
              >
                {cols === 2 ? "4-Grid" : "2-Grid"}
              </button>
            </div>
          </div>

          <div
            className="px-2"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              gap: "8px",
            }}
          >
            {videos.map((video, index) => (
              <GridVideoCard
                key={String(video.id)}
                video={video}
                index={index}
                isLiked={likedIds.has(String(video.id))}
                likeCount={
                  localLikeCounts.get(String(video.id)) ?? video.likeCount
                }
                onLike={likeVideo}
                muted={true}
              />
            ))}
          </div>
        </div>

        {/* Lee Technologies footer */}
        <div className="fixed bottom-16 left-0 right-0 flex justify-center pointer-events-none z-40">
          <span className="text-[9px] text-foreground/20 font-mono tracking-widest">
            From Lee Technologies
          </span>
        </div>
      </Layout>
    );
  }

  // Fullscreen snap feed
  return (
    <Layout bare>
      <div
        ref={feedRef}
        className="snap-y-mandatory w-full h-dvh"
        data-ocid="home.feed"
        aria-label="Video feed"
      >
        {videos.map((video, index) => (
          <VideoCard
            key={String(video.id)}
            video={video}
            index={index}
            isLiked={likedIds.has(String(video.id))}
            isSaved={savedIds.has(String(video.id))}
            likeCount={localLikeCounts.get(String(video.id)) ?? video.likeCount}
            onLike={likeVideo}
            onSave={saveVideo}
            onVisible={() => handleVideoVisible(index)}
            gridMode={gridMode}
            onGridModeChange={setGridMode}
          />
        ))}

        {hasMore && (
          <div
            className="w-full h-dvh flex-shrink-0 snap-start"
            data-ocid="home.loading_state"
          >
            <VideoSkeleton />
          </div>
        )}
      </div>

      {/* Lee Technologies footer — floats above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 flex justify-center pointer-events-none z-40">
        <span className="text-[9px] text-foreground/20 font-mono tracking-widest">
          From Lee Technologies
        </span>
      </div>
    </Layout>
  );
}
