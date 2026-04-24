import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CIVTmZy0.js";
import { L as Layout, M as MessageCircle } from "./Layout-BHYepzKy.js";
import { u as useAuth, B as Button } from "./use-auth-kTfTJKf_.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { S as Skeleton } from "./skeleton-DuIgwhVJ.js";
import { u as useConversations } from "./use-conversations-AhENmj0w.js";
import { L as Lock } from "./lock-DCb7dijk.js";
import { S as Search } from "./search-BobkcHA2.js";
import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z", key: "p1xzt8" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1", key: "1cx29u" }]
];
const MessagesSquare = createLucideIcon("messages-square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function ConversationRow({
  conversation,
  index
}) {
  var _a, _b;
  const otherName = conversation.participantNames.find((n) => n !== "Me") ?? conversation.participantNames[0] ?? "Unknown";
  const avatar = (_a = conversation.participantAvatars) == null ? void 0 : _a[1];
  const initials = otherName.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
  const isUnread = conversation.unreadCount > 0n;
  let preview = "No messages yet";
  if (conversation.lastMessage) {
    const { media, text } = conversation.lastMessage;
    if ((media == null ? void 0 : media.type) === "audio") preview = "🎤 Voice message";
    else if ((media == null ? void 0 : media.type) === "image") preview = "📷 Photo";
    else if ((media == null ? void 0 : media.type) === "video") preview = "🎥 Video";
    else preview = text;
  }
  if (preview.length > 45) preview = `${preview.slice(0, 45)}…`;
  const ts = conversation.lastMessage ? formatTs(conversation.lastMessage.createdAt) : "";
  const avatarColors = [
    "bg-accent/20 border-accent/30 text-accent",
    "bg-primary/20 border-primary/30 text-primary",
    "bg-chart-2/20 border-chart-2/30 text-chart-2",
    "bg-chart-3/20 border-chart-3/30 text-chart-3"
  ];
  const colorClass = avatarColors[(index - 1) % avatarColors.length];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/chat/$conversationId",
      params: { conversationId: conversation.id },
      className: `chat-card flex items-center gap-3 cursor-pointer no-underline ${isUnread ? "chat-card-unread" : ""}`,
      "data-ocid": `chat_list.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-12 h-12 rounded-full border flex items-center justify-center overflow-hidden ${colorClass}`,
              children: avatar ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: avatar,
                  alt: otherName,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold", children: initials })
            }
          ),
          index <= 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-chart-3 border-2 border-card" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-sm font-semibold truncate ${isUnread ? "text-foreground" : "text-foreground/80"}`,
                children: otherName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "message-time shrink-0", children: ts })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: `text-xs truncate mt-0.5 ${isUnread ? "text-foreground/85" : "text-muted-foreground"}`,
              children: [
                ((_b = conversation.lastMessage) == null ? void 0 : _b.senderPrincipal) === "me" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/70 font-medium", children: "You: " }),
                preview
              ]
            }
          )
        ] }),
        isUnread && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold text-accent-foreground leading-none", children: String(conversation.unreadCount) }) })
      ]
    }
  );
}
function formatTs(ns) {
  const ms = Number(ns / BigInt(1e6));
  const diff = Date.now() - ms;
  if (diff < 6e4) return "now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)}m`;
  if (diff < 864e5) return `${Math.floor(diff / 36e5)}h`;
  const days = Math.floor(diff / 864e5);
  if (days < 7) return `${days}d`;
  return new Date(ms).toLocaleDateString([], {
    month: "short",
    day: "numeric"
  });
}
function ChatList() {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const { conversations, isLoading, totalUnread } = useConversations();
  const [search, setSearch] = reactExports.useState("");
  const filtered = search.trim() ? conversations.filter(
    (c) => c.participantNames.some(
      (n) => n.toLowerCase().includes(search.toLowerCase())
    )
  ) : conversations;
  const header = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(MessagesSquare, { className: "w-5 h-5 text-accent shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground truncate", children: "Messages" }),
      isAuthenticated && totalUnread > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: "text-[10px] font-bold text-accent-foreground bg-accent rounded-full px-2 py-0.5 accent-pulse shrink-0",
          "data-ocid": "chat_list.unread_badge",
          children: totalUnread
        }
      )
    ] }),
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 shrink-0",
        "aria-label": "New conversation",
        "data-ocid": "chat_list.new_chat_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-5 h-5" })
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { header, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg mx-auto w-full pt-3 px-4 pb-4", children: [
    !authLoading && !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-5 text-center",
        "data-ocid": "chat_list.auth_gate",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-7 h-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg", children: "Sign in to chat" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: "Connect with creators and continue conversations after signing in." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: login,
              className: "bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 transition-smooth",
              "data-ocid": "chat_list.login_button",
              children: "Sign in with Internet Identity"
            }
          )
        ]
      }
    ),
    isAuthenticated && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: search,
          onChange: (e) => setSearch(e.target.value),
          placeholder: "Search conversations…",
          className: "pl-9 bg-muted/40 border-input rounded-full text-sm",
          "data-ocid": "chat_list.search_input"
        }
      )
    ] }),
    (authLoading || isAuthenticated && isLoading) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "chat_list.loading_state", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chat-card flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-full shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-10" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-44" })
      ] })
    ] }, i)) }),
    isAuthenticated && !isLoading && filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-20 gap-4 text-center",
        "data-ocid": "chat_list.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-7 h-7 text-muted-foreground/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: search ? "No results found" : "No conversations yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: search ? `No chats match "${search}"` : "Start a chat from any video to connect with a creator." })
          ] })
        ]
      }
    ),
    isAuthenticated && !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "chat_list.list", children: filtered.map((conv, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConversationRow,
      {
        conversation: conv,
        index: i + 1
      },
      conv.id
    )) })
  ] }) });
}
export {
  ChatList as default
};
