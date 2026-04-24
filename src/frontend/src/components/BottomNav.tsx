import { useConversations } from "@/hooks/use-conversations";
import { Link, useLocation } from "@tanstack/react-router";
import { Compass, Home, MessageCircle, PlusSquare, User } from "lucide-react";

interface NavTab {
  label: string;
  path: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  ocid: string;
}

const NAV_TABS: NavTab[] = [
  {
    label: "Home",
    path: "/",
    icon: <Home className="w-5 h-5" />,
    ocid: "nav.home_tab",
  },
  {
    label: "Explore",
    path: "/explore",
    icon: <Compass className="w-5 h-5" />,
    ocid: "nav.explore_tab",
  },
  {
    label: "Create",
    path: "/create",
    icon: <PlusSquare className="w-5 h-5" />,
    ocid: "nav.create_tab",
  },
  {
    label: "Chats",
    path: "/chat",
    icon: <MessageCircle className="w-5 h-5" />,
    ocid: "nav.chats_tab",
  },
  {
    label: "Profile",
    path: "/profile",
    icon: <User className="w-5 h-5" />,
    ocid: "nav.profile_tab",
  },
];

export function BottomNav() {
  const location = useLocation();
  const { totalUnread } = useConversations();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border/60 flex justify-around items-stretch h-16 pb-safe"
      data-ocid="bottom_nav"
      aria-label="Main navigation"
    >
      {NAV_TABS.map((tab) => {
        const active = isActive(tab.path);
        const isChat = tab.path === "/chat";
        const isCreate = tab.path === "/create";

        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex flex-col items-center justify-center w-1/5 gap-0.5 transition-all duration-200 relative ${
              active
                ? "text-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-ocid={tab.ocid}
            aria-label={tab.label}
            aria-current={active ? "page" : undefined}
          >
            {/* Create tab special pill style */}
            {isCreate ? (
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                  active
                    ? "bg-accent text-accent-foreground shadow-md-dark"
                    : "bg-accent/20 text-accent hover:bg-accent/30"
                }`}
              >
                {tab.icon}
              </div>
            ) : (
              <div className="relative">
                {tab.icon}
                {/* Unread badge on Chats */}
                {isChat && totalUnread > 0 && (
                  <span
                    className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 rounded-full bg-accent text-accent-foreground text-[9px] font-bold flex items-center justify-center px-0.5 accent-pulse"
                    data-ocid="nav.chats_badge"
                  >
                    {totalUnread > 99 ? "99+" : totalUnread}
                  </span>
                )}
              </div>
            )}

            {/* Active indicator dot */}
            {!isCreate && (
              <span
                className={`text-[10px] font-semibold leading-none transition-all duration-200 ${
                  active ? "opacity-100" : "opacity-60"
                }`}
              >
                {tab.label}
              </span>
            )}

            {/* Active underline bar */}
            {active && !isCreate && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-accent" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
