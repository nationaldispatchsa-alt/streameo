export function VideoSkeleton() {
  return (
    <div
      className="relative w-full h-dvh flex-shrink-0 snap-start bg-card overflow-hidden"
      aria-hidden="true"
      data-ocid="video.loading_state"
    >
      {/* Main shimmer fill */}
      <div className="absolute inset-0 animate-pulse bg-card" />

      {/* Shimmer wave */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "linear-gradient(105deg, transparent 40%, oklch(0.28 0 0 / 0.6) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.8s infinite",
        }}
      />

      {/* Right action buttons skeleton */}
      <div className="absolute right-3 bottom-40 flex flex-col items-center gap-5">
        {(["like", "comment", "share", "save", "voice"] as const).map(
          (label) => (
            <div
              key={label}
              className="animate-pulse rounded-full bg-muted"
              style={{ width: 44, height: 44 }}
            />
          ),
        )}
      </div>

      {/* Bottom metadata skeleton */}
      <div className="absolute bottom-0 left-0 right-0 px-4 pb-10 pt-16 video-gradient">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-muted animate-pulse" />
          <div className="w-28 h-4 rounded bg-muted animate-pulse" />
        </div>
        <div className="w-3/4 h-3 rounded bg-muted animate-pulse mb-2" />
        <div className="w-1/2 h-3 rounded bg-muted animate-pulse" />
        {/* Sound bar skeleton */}
        <div className="flex items-center gap-2 mt-3">
          <div className="w-4 h-4 rounded-full bg-muted animate-pulse" />
          <div className="flex-1 h-3 rounded bg-muted animate-pulse" />
          <div className="w-20 h-6 rounded-full bg-muted animate-pulse" />
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}
