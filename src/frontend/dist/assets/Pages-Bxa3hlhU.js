import { j as jsxRuntimeExports, r as reactExports, a as ue } from "./index-CIVTmZy0.js";
import { L as Layout } from "./Layout-BHYepzKy.js";
import { B as Badge } from "./badge-Bnf8ed0G.js";
import { B as Button, u as useAuth } from "./use-auth-kTfTJKf_.js";
import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
import { C as CircleCheckBig } from "./circle-check-big-R6Sy04q-.js";
import { T as Tabs, d as TabsList, e as TabsTrigger, f as TabsContent, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./tabs-LAcg7LSV.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { L as Label } from "./label-DznSKyBs.js";
import { S as Switch } from "./switch-BlGe86A9.js";
import { T as Textarea } from "./textarea-DU0XriNq.js";
import { e as samplePages } from "./use-conversations-AhENmj0w.js";
import { S as Search } from "./search-BobkcHA2.js";
import { P as Plus } from "./plus-DFkN4Egt.js";
import "./x-BOUj0v6V.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z", key: "i9b6wo" }],
  ["line", { x1: "4", x2: "4", y1: "22", y2: "15", key: "1cm3nv" }]
];
const Flag = createLucideIcon("flag", __iconNode);
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}
function PageCard({
  page,
  index,
  onToggleFollow,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: "bg-card border border-border/60 rounded-2xl overflow-hidden transition-smooth hover:border-accent/40",
      "data-ocid": `pages.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-t-2xl",
            onClick: () => onClick == null ? void 0 : onClick(page.id),
            "aria-label": `View ${page.name} page`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 overflow-hidden bg-muted rounded-t-2xl", children: [
              page.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: page.coverUrl,
                  alt: page.name,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-10 h-10 text-accent/40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 video-gradient" })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl overflow-hidden border-2 border-border shrink-0 -mt-8 relative z-10 bg-card shadow-md-dark pointer-events-none", children: page.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: page.avatarUrl,
                alt: page.name,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-5 h-5 text-accent" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate text-sm leading-tight", children: page.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-accent shrink-0" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-[10px] rounded-full px-2 py-0",
                    children: page.category
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  formatCount(page.followerCount),
                  " followers"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: () => onToggleFollow(page.id),
                className: `rounded-full text-xs shrink-0 h-7 px-3 mt-1 transition-smooth ${page.isFollowing ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive" : "bg-accent text-accent-foreground hover:bg-accent/90"}`,
                "data-ocid": `pages.follow_button.${index}`,
                children: page.isFollowing ? "Following" : "Follow"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed", children: page.description })
        ] })
      ]
    }
  );
}
function PagesHeader({ onCreate }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground flex-1", children: "Pages" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "rounded-full text-accent hover:bg-accent/10",
        "aria-label": "Create page",
        onClick: onCreate,
        "data-ocid": "pages.create_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" })
      }
    )
  ] });
}
function CreatePageModal({ open, onClose, onCreate }) {
  const [name, setName] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [isPublic, setIsPublic] = reactExports.useState(true);
  const handleSubmit = () => {
    if (!name.trim()) {
      ue.error("Page name is required");
      return;
    }
    onCreate({ name: name.trim(), description: description.trim(), isPublic });
    setName("");
    setDescription("");
    setIsPublic(true);
    onClose();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border/60 rounded-2xl max-w-sm",
      "data-ocid": "pages.create_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Create Page" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Page Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Your page name",
                className: "bg-muted border-0 focus-visible:ring-1 focus-visible:ring-accent/50",
                "data-ocid": "pages.name_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: description,
                onChange: (e) => setDescription(e.target.value),
                placeholder: "What's this page about?",
                rows: 3,
                className: "bg-muted border-0 resize-none focus-visible:ring-1 focus-visible:ring-accent/50",
                "data-ocid": "pages.description_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Public Page" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Anyone can find and follow" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: isPublic,
                onCheckedChange: setIsPublic,
                "data-ocid": "pages.public_toggle"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                className: "flex-1 rounded-full",
                onClick: onClose,
                "data-ocid": "pages.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90",
                onClick: handleSubmit,
                "data-ocid": "pages.submit_button",
                children: "Create"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function Pages() {
  const { isAuthenticated } = useAuth();
  const [pages, setPages] = reactExports.useState(samplePages);
  const [search, setSearch] = reactExports.useState("");
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const filteredPages = reactExports.useMemo(
    () => pages.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [pages, search]
  );
  const followingPages = reactExports.useMemo(
    () => filteredPages.filter((p) => p.isFollowing),
    [filteredPages]
  );
  const toggleFollow = (pageId) => {
    if (!isAuthenticated) {
      ue.error("Sign in to follow pages");
      return;
    }
    setPages(
      (prev) => prev.map(
        (p) => p.id === pageId ? {
          ...p,
          isFollowing: !p.isFollowing,
          followerCount: p.isFollowing ? p.followerCount - 1n : p.followerCount + 1n
        } : p
      )
    );
  };
  const handleCreate = (data) => {
    if (!isAuthenticated) {
      ue.error("Sign in to create pages");
      return;
    }
    const newPage = {
      id: `page-${Date.now()}`,
      name: data.name,
      description: data.description,
      followerCount: 0n,
      category: "General",
      createdAt: BigInt(Date.now()) * BigInt(1e6),
      isFollowing: false
    };
    setPages((prev) => [newPage, ...prev]);
    ue.success(`"${data.name}" page created!`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { header: /* @__PURE__ */ jsxRuntimeExports.jsx(PagesHeader, { onCreate: () => setShowCreate(true) }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4", "data-ocid": "pages.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Search pages...",
            className: "pl-9 bg-muted border-0 rounded-full focus-visible:ring-1 focus-visible:ring-accent/50 text-sm",
            "data-ocid": "pages.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "discover", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsList,
          {
            className: "w-full mb-4 bg-muted rounded-xl",
            "data-ocid": "pages.tabs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "discover",
                  className: "flex-1 rounded-lg text-xs",
                  "data-ocid": "pages.discover_tab",
                  children: "Discover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "following",
                  className: "flex-1 rounded-lg text-xs",
                  "data-ocid": "pages.following_tab",
                  children: [
                    "Following",
                    followingPages.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center", children: followingPages.length })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "discover", className: "space-y-3 mt-0", children: filteredPages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
            "data-ocid": "pages.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-12 h-12 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "No pages found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Try a different search term." })
            ]
          }
        ) : filteredPages.map((page, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          PageCard,
          {
            page,
            index: i + 1,
            onToggleFollow: toggleFollow
          },
          page.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "following", className: "mt-0", children: followingPages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
            "data-ocid": "pages.following_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Flag, { className: "w-12 h-12 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "No pages followed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Follow pages to see their posts here." })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: followingPages.map((page, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          PageCard,
          {
            page,
            index: i + 1,
            onToggleFollow: toggleFollow
          },
          page.id
        )) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreatePageModal,
      {
        open: showCreate,
        onClose: () => setShowCreate(false),
        onCreate: handleCreate
      }
    )
  ] });
}
export {
  Pages as default
};
