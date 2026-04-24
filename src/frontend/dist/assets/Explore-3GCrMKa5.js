import { r as reactExports, j as jsxRuntimeExports } from "./index-CIVTmZy0.js";
import { L as Layout } from "./Layout-BHYepzKy.js";
import { B as Badge } from "./badge-Bnf8ed0G.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { S as Skeleton } from "./skeleton-DuIgwhVJ.js";
import { u as useVideoFeed } from "./use-video-feed-BVEC-LZM.js";
import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
import { M as Music } from "./music-BG2j9k5c.js";
import { S as Search } from "./search-BobkcHA2.js";
import "./use-conversations-AhENmj0w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
const TRENDING_TAGS = [
  "#dailyvlog",
  "#vibes",
  "#dance",
  "#streetlife",
  "#food",
  "#travel",
  "#music",
  "#challenge",
  "#fyp",
  "#trending"
];
const CATEGORIES = [
  { label: "Trending", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }) },
  { label: "Viral", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4" }) },
  { label: "Music", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-4 h-4" }) },
  { label: "Tags", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "w-4 h-4" }) }
];
function ExploreHeader() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        placeholder: "Search creators, sounds, tags…",
        className: "pl-9 rounded-full bg-background/60 border-input text-sm",
        "data-ocid": "explore.search_input"
      }
    )
  ] }) });
}
function Explore() {
  const { videos, isLoading } = useVideoFeed();
  const [activeCategory, setActiveCategory] = reactExports.useState("Trending");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { header: /* @__PURE__ */ jsxRuntimeExports.jsx(ExploreHeader, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4", "data-ocid": "explore.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-4", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setActiveCategory(cat.label),
        className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap border transition-all duration-200 ${activeCategory === cat.label ? "bg-accent text-accent-foreground border-accent" : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"}`,
        "data-ocid": `explore.category.${cat.label.toLowerCase()}`,
        children: [
          cat.icon,
          cat.label
        ]
      },
      cat.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Trending Tags" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: TRENDING_TAGS.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "rounded-full cursor-pointer hover:bg-accent/20 hover:text-accent transition-all duration-200 text-xs",
          "data-ocid": `explore.tag.${tag.slice(1)}`,
          children: tag
        },
        tag
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: [
        activeCategory,
        " Videos"
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 gap-2",
          "data-ocid": "explore.loading_state",
          children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[9/16] rounded-xl" }, i))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", "data-ocid": "explore.grid", children: videos.map((video, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative aspect-[9/16] rounded-xl overflow-hidden bg-card border border-border/60 cursor-pointer group",
          "data-ocid": `explore.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: video.thumbnailUrl,
                alt: video.caption,
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 video-gradient" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-2 left-2 right-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground font-semibold line-clamp-2 text-shadow-sm", children: video.caption }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-foreground/70 mt-0.5", children: [
                "@",
                video.creatorName
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 bg-background/60 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-bold text-foreground", children: [
              "❤ ",
              formatCount(video.likeCount)
            ] })
          ]
        },
        String(video.id)
      )) })
    ] })
  ] }) });
}
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}
export {
  Explore as default
};
