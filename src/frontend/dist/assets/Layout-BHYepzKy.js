import { d as useRouterState, j as jsxRuntimeExports, L as Link } from "./index-CIVTmZy0.js";
import { u as useConversations } from "./use-conversations-AhENmj0w.js";
import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
function useLocation(opts) {
  return useRouterState({
    select: (state) => state.location
  });
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const Compass = createLucideIcon("compass", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const SquarePlus = createLucideIcon("square-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
const NAV_TABS = [
  {
    label: "Home",
    path: "/",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-5 h-5" }),
    ocid: "nav.home_tab"
  },
  {
    label: "Explore",
    path: "/explore",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "w-5 h-5" }),
    ocid: "nav.explore_tab"
  },
  {
    label: "Create",
    path: "/create",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePlus, { className: "w-5 h-5" }),
    ocid: "nav.create_tab"
  },
  {
    label: "Chats",
    path: "/chat",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-5 h-5" }),
    ocid: "nav.chats_tab"
  },
  {
    label: "Profile",
    path: "/profile",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5" }),
    ocid: "nav.profile_tab"
  }
];
function BottomNav() {
  const location = useLocation();
  const { totalUnread } = useConversations();
  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      className: "fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border/60 flex justify-around items-stretch h-16 pb-safe",
      "data-ocid": "bottom_nav",
      "aria-label": "Main navigation",
      children: NAV_TABS.map((tab) => {
        const active = isActive(tab.path);
        const isChat = tab.path === "/chat";
        const isCreate = tab.path === "/create";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: tab.path,
            className: `flex flex-col items-center justify-center w-1/5 gap-0.5 transition-all duration-200 relative ${active ? "text-accent" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": tab.ocid,
            "aria-label": tab.label,
            "aria-current": active ? "page" : void 0,
            children: [
              isCreate ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${active ? "bg-accent text-accent-foreground shadow-md-dark" : "bg-accent/20 text-accent hover:bg-accent/30"}`,
                  children: tab.icon
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                tab.icon,
                isChat && totalUnread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute -top-1.5 -right-1.5 min-w-[16px] h-4 rounded-full bg-accent text-accent-foreground text-[9px] font-bold flex items-center justify-center px-0.5 accent-pulse",
                    "data-ocid": "nav.chats_badge",
                    children: totalUnread > 99 ? "99+" : totalUnread
                  }
                )
              ] }),
              !isCreate && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] font-semibold leading-none transition-all duration-200 ${active ? "opacity-100" : "opacity-60"}`,
                  children: tab.label
                }
              ),
              active && !isCreate && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full bg-accent" })
            ]
          },
          tab.path
        );
      })
    }
  );
}
function Layout({
  children,
  bare = false,
  hideNav = false,
  header
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-dvh flex flex-col bg-background text-foreground", children: [
    header && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed top-0 left-0 right-0 z-50", children: header }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "main",
      {
        className: [
          "flex-1",
          header ? "pt-14" : "",
          bare ? "" : "",
          hideNav ? "" : "pb-16"
        ].filter(Boolean).join(" "),
        children
      }
    ),
    !hideNav && /* @__PURE__ */ jsxRuntimeExports.jsx(BottomNav, {}),
    !bare && /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-card border-t border-border/40 py-2 px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground font-mono tracking-widest", children: "From Lee Technologies" }) })
  ] });
}
export {
  Layout as L,
  MessageCircle as M
};
