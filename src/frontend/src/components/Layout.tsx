import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  /** When true, no header padding is added — ideal for full-viewport video feed */
  bare?: boolean;
  /** When true, hides the bottom nav (e.g., inside a chat thread) */
  hideNav?: boolean;
  /** Optional header slot for page-specific top bars */
  header?: ReactNode;
}

export function Layout({
  children,
  bare = false,
  hideNav = false,
  header,
}: LayoutProps) {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      {header && (
        <div className="fixed top-0 left-0 right-0 z-50">{header}</div>
      )}

      <main
        className={[
          "flex-1",
          header ? "pt-14" : "",
          bare ? "" : "",
          hideNav ? "" : "pb-16",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </main>

      {!hideNav && <BottomNav />}

      {/* Lee Technologies footer — always shown on non-bare pages */}
      {!bare && (
        <footer className="bg-card border-t border-border/40 py-2 px-6 text-center">
          <p className="text-[10px] text-muted-foreground font-mono tracking-widest">
            From Lee Technologies
          </p>
        </footer>
      )}
    </div>
  );
}
