import { r as reactExports, j as jsxRuntimeExports, a as ue } from "./index-CIVTmZy0.js";
import { L as Layout } from "./Layout-BHYepzKy.js";
import { u as useAuth, B as Button } from "./use-auth-kTfTJKf_.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { L as Label } from "./label-DznSKyBs.js";
import { T as Textarea } from "./textarea-DU0XriNq.js";
import { L as Lock } from "./lock-DCb7dijk.js";
import { V as Video } from "./video-CTcITqRt.js";
import { C as Camera } from "./camera-BGtNZZ0p.js";
import { M as Music } from "./music-BG2j9k5c.js";
import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
import "./use-conversations-AhENmj0w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
];
const ImagePlus = createLucideIcon("image-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function CreateHeader() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 flex items-center px-4 bg-card border-b border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: "Create" }) });
}
function Create() {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = reactExports.useState("video");
  const [caption, setCaption] = reactExports.useState("");
  const [spotifyUrl, setSpotifyUrl] = reactExports.useState("");
  const tabs = [
    { id: "video", label: "Video", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4" }) },
    { id: "photo", label: "Photo", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "w-4 h-4" }) },
    { id: "audio", label: "Audio", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-4 h-4" }) }
  ];
  const handlePost = () => {
    if (!caption.trim()) {
      ue.error("Please add a caption");
      return;
    }
    ue.success("Post created! It will appear in the feed shortly.");
    setCaption("");
    setSpotifyUrl("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { header: /* @__PURE__ */ jsxRuntimeExports.jsx(CreateHeader, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-4 pb-6 max-w-lg mx-auto", "data-ocid": "create.page", children: !authLoading && !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-20 gap-5 text-center",
      "data-ocid": "create.auth_gate",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-7 h-7 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg", children: "Sign in to create" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: "Upload videos, photos, and audio clips to share with the world." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: login,
            className: "bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 transition-smooth",
            "data-ocid": "create.login_button",
            children: "Sign in to get started"
          }
        )
      ]
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 bg-muted rounded-xl p-1 mb-5",
        "data-ocid": "create.type_tabs",
        children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.id),
            className: `flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${activeTab === tab.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            "data-ocid": `create.${tab.id}_tab`,
            children: [
              tab.icon,
              tab.label
            ]
          },
          tab.id
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "border-2 border-dashed border-border/60 rounded-2xl flex flex-col items-center justify-center py-16 px-6 mb-5 bg-card/30 hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 cursor-pointer",
        "data-ocid": "create.dropzone",
        children: [
          activeTab === "video" && /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-12 h-12 text-muted-foreground/40 mb-3" }),
          activeTab === "photo" && /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-12 h-12 text-muted-foreground/40 mb-3" }),
          activeTab === "audio" && /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-12 h-12 text-muted-foreground/40 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-semibold text-center", children: [
            "Tap to upload ",
            activeTab
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1 text-center", children: [
            activeTab === "video" && "MP4, MOV up to 500MB",
            activeTab === "photo" && "JPG, PNG, WEBP up to 50MB",
            activeTab === "audio" && "MP3, WAV, AAC up to 100MB"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "mt-4 rounded-full border-accent/40 text-accent hover:bg-accent/10",
              "data-ocid": "create.upload_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-1.5" }),
                "Browse files"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "caption", className: "text-sm font-semibold", children: "Caption" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "caption",
          value: caption,
          onChange: (e) => setCaption(e.target.value),
          placeholder: "What's this about? Add hashtags…",
          rows: 3,
          className: "rounded-xl bg-card border-input resize-none",
          "data-ocid": "create.caption_textarea"
        }
      )
    ] }),
    activeTab === "video" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Label,
        {
          htmlFor: "spotify",
          className: "text-sm font-semibold flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Music, { className: "w-4 h-4 text-accent" }),
            "Spotify link (optional)"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          id: "spotify",
          value: spotifyUrl,
          onChange: (e) => setSpotifyUrl(e.target.value),
          placeholder: "https://open.spotify.com/track/…",
          className: "rounded-xl bg-card border-input",
          "data-ocid": "create.spotify_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handlePost,
        className: "w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-3 text-base transition-smooth",
        "data-ocid": "create.submit_button",
        children: "Post to Streameo"
      }
    )
  ] }) }) });
}
export {
  Create as default
};
