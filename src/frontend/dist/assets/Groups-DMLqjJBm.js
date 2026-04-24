import { j as jsxRuntimeExports, r as reactExports, a as ue } from "./index-CIVTmZy0.js";
import { B as Badge } from "./badge-Bnf8ed0G.js";
import { B as Button, u as useAuth } from "./use-auth-kTfTJKf_.js";
import { U as Users } from "./users-Do4HD4SX.js";
import { L as Lock } from "./lock-DCb7dijk.js";
import { G as Globe } from "./globe-Bs9aa8sa.js";
import { L as Layout } from "./Layout-BHYepzKy.js";
import { T as Tabs, d as TabsList, e as TabsTrigger, f as TabsContent, D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./tabs-LAcg7LSV.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { L as Label } from "./label-DznSKyBs.js";
import { S as Switch } from "./switch-BlGe86A9.js";
import { T as Textarea } from "./textarea-DU0XriNq.js";
import { s as sampleGroups } from "./use-conversations-AhENmj0w.js";
import { S as Search } from "./search-BobkcHA2.js";
import { P as Plus } from "./plus-DFkN4Egt.js";
import "./utils-BpK1aWOu.js";
import "./x-BOUj0v6V.js";
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}
function GroupCard({
  group,
  index,
  onToggleMember,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: "bg-card border border-border/60 rounded-2xl overflow-hidden transition-smooth hover:border-accent/40",
      "data-ocid": `groups.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-t-2xl",
            onClick: () => onClick == null ? void 0 : onClick(group.id),
            "aria-label": `View ${group.name} group`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-28 overflow-hidden bg-muted rounded-t-2xl", children: [
              group.coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: group.coverUrl,
                  alt: group.name,
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-accent/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 text-accent/40" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 video-gradient" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-background/70 text-foreground backdrop-blur-sm border border-border/40", children: group.privacy === "private" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-2.5 h-2.5" }),
                " Private"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "w-2.5 h-2.5" }),
                " Public"
              ] }) }) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-4 pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl overflow-hidden border-2 border-border shrink-0 -mt-8 relative z-10 bg-card shadow-md-dark pointer-events-none", children: group.avatarUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: group.avatarUrl,
                alt: group.name,
                className: "w-full h-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-accent" }) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground truncate text-sm leading-tight", children: group.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-[10px] rounded-full px-2 py-0",
                    children: group.category
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  formatCount(group.memberCount),
                  " members"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                onClick: () => onToggleMember(group.id),
                className: `rounded-full text-xs shrink-0 h-7 px-3 mt-1 transition-smooth ${group.isMember ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive" : "bg-accent text-accent-foreground hover:bg-accent/90"}`,
                "data-ocid": `groups.join_button.${index}`,
                children: group.isMember ? "Joined" : "Join"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed", children: group.description })
        ] })
      ]
    }
  );
}
function GroupsHeader({ onCreate }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground flex-1", children: "Groups" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "icon",
        className: "rounded-full text-accent hover:bg-accent/10",
        "aria-label": "Create group",
        onClick: onCreate,
        "data-ocid": "groups.create_button",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-5 h-5" })
      }
    )
  ] });
}
function CreateGroupModal({ open, onClose, onCreate }) {
  const [name, setName] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [isPublic, setIsPublic] = reactExports.useState(true);
  const handleSubmit = () => {
    if (!name.trim()) {
      ue.error("Group name is required");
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
      "data-ocid": "groups.create_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display text-foreground", children: "Create Group" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Group Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                placeholder: "Enter group name",
                className: "bg-muted border-0 focus-visible:ring-1 focus-visible:ring-accent/50",
                "data-ocid": "groups.name_input"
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
                placeholder: "What's this group about?",
                rows: 3,
                className: "bg-muted border-0 resize-none focus-visible:ring-1 focus-visible:ring-accent/50",
                "data-ocid": "groups.description_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Public Group" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Anyone can find and join" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: isPublic,
                onCheckedChange: setIsPublic,
                "data-ocid": "groups.public_toggle"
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
                "data-ocid": "groups.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90",
                onClick: handleSubmit,
                "data-ocid": "groups.submit_button",
                children: "Create"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function Groups() {
  const { isAuthenticated } = useAuth();
  const [groups, setGroups] = reactExports.useState(sampleGroups);
  const [search, setSearch] = reactExports.useState("");
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const filteredGroups = reactExports.useMemo(
    () => groups.filter((g) => g.name.toLowerCase().includes(search.toLowerCase())),
    [groups, search]
  );
  const myGroups = reactExports.useMemo(
    () => filteredGroups.filter((g) => g.isMember),
    [filteredGroups]
  );
  const toggleMember = (groupId) => {
    if (!isAuthenticated) {
      ue.error("Sign in to join groups");
      return;
    }
    setGroups(
      (prev) => prev.map(
        (g) => g.id === groupId ? {
          ...g,
          isMember: !g.isMember,
          memberCount: g.isMember ? g.memberCount - 1n : g.memberCount + 1n
        } : g
      )
    );
  };
  const handleCreate = (data) => {
    if (!isAuthenticated) {
      ue.error("Sign in to create groups");
      return;
    }
    const newGroup = {
      id: `group-${Date.now()}`,
      name: data.name,
      description: data.description,
      memberCount: 1n,
      category: "General",
      privacy: data.isPublic ? "public" : "private",
      createdAt: BigInt(Date.now()) * BigInt(1e6),
      isMember: true
    };
    setGroups((prev) => [newGroup, ...prev]);
    ue.success(`"${data.name}" created!`);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { header: /* @__PURE__ */ jsxRuntimeExports.jsx(GroupsHeader, { onCreate: () => setShowCreate(true) }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-4", "data-ocid": "groups.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: search,
            onChange: (e) => setSearch(e.target.value),
            placeholder: "Search groups...",
            className: "pl-9 bg-muted border-0 rounded-full focus-visible:ring-1 focus-visible:ring-accent/50 text-sm",
            "data-ocid": "groups.search_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "discover", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsList,
          {
            className: "w-full mb-4 bg-muted rounded-xl",
            "data-ocid": "groups.tabs",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "discover",
                  className: "flex-1 rounded-lg text-xs",
                  "data-ocid": "groups.discover_tab",
                  children: "Discover"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsTrigger,
                {
                  value: "mine",
                  className: "flex-1 rounded-lg text-xs",
                  "data-ocid": "groups.mine_tab",
                  children: [
                    "My Groups",
                    myGroups.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-accent text-accent-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center", children: myGroups.length })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "discover", className: "space-y-3 mt-0", children: filteredGroups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
            "data-ocid": "groups.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-12 h-12 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "No groups found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Try a different search term." })
            ]
          }
        ) : filteredGroups.map((group, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          GroupCard,
          {
            group,
            index: i + 1,
            onToggleMember: toggleMember
          },
          group.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "mine", className: "mt-0", children: myGroups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 gap-3 text-center",
            "data-ocid": "groups.mine_empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-12 h-12 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "No groups yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Join a group to see it here." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "rounded-full bg-accent text-accent-foreground mt-1",
                  onClick: () => setShowCreate(true),
                  "data-ocid": "groups.create_first_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1" }),
                    " Create one"
                  ]
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: myGroups.map((group, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          GroupCard,
          {
            group,
            index: i + 1,
            onToggleMember: toggleMember
          },
          group.id
        )) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CreateGroupModal,
      {
        open: showCreate,
        onClose: () => setShowCreate(false),
        onCreate: handleCreate
      }
    )
  ] });
}
export {
  Groups as default
};
