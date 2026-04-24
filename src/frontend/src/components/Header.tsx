import { Button } from "@/components/ui/button";
import { useConversations } from "@/hooks/use-conversations";
import { Link, useLocation } from "@tanstack/react-router";
import { Bell, Search } from "lucide-react";
import { toast } from "sonner";

export function Header() {
  const { totalUnread } = useConversations();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      data-ocid="header"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 bg-background/60 backdrop-blur-md border-b border-border/40"
    >
      {/* Wordmark logo */}
      <Link to="/" data-ocid="header.logo" className="flex items-center gap-2">
        <LogoMark />
        <span className="font-display font-bold text-xl tracking-tight text-foreground">
          Stream<span className="text-accent">eo</span>
        </span>
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Search"
          asChild
          className={`rounded-full transition-smooth ${
            isActive("/explore")
              ? "text-accent bg-accent/10"
              : "text-foreground/70 hover:text-accent hover:bg-accent/10"
          }`}
          data-ocid="header.search_button"
        >
          <Link to="/explore">
            <Search className="w-5 h-5" />
          </Link>
        </Button>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          onClick={() =>
            toast.info("Notifications coming soon!", {
              description: "We're working on it — stay tuned.",
              duration: 4000,
            })
          }
          className="rounded-full relative text-foreground/70 hover:text-accent hover:bg-accent/10 transition-smooth"
          data-ocid="header.notifications_button"
        >
          <Bell className="w-5 h-5" />
          {totalUnread > 0 && (
            <span
              className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 rounded-full bg-accent text-accent-foreground text-[9px] font-bold flex items-center justify-center px-0.5"
              data-ocid="header.unread_badge"
            >
              {totalUnread > 9 ? "9+" : totalUnread}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}

function LogoMark() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="6" fill="oklch(0.68 0.22 280)" />
      <polygon points="10,7 22,14 10,21" fill="oklch(0.12 0 0)" />
    </svg>
  );
}
