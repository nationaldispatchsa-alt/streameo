import { r as reactExports, R as React2, j as jsxRuntimeExports, u as useNavigate } from "./index-CIVTmZy0.js";
import { M as MessageCircle, L as Layout } from "./Layout-BHYepzKy.js";
import { c as createLucideIcon, a as cn } from "./utils-BpK1aWOu.js";
import { P as Pause, M as Mic, a as MicOff } from "./pause-B17Do_fY.js";
import { P as Play } from "./play-WycwQMn4.js";
import { T as Trash2 } from "./trash-2-D0te3Ol1.js";
import { X } from "./x-BOUj0v6V.js";
import { H as Heart, B as Bookmark } from "./heart-HBeUsZTg.js";
import { u as useVideoFeed } from "./use-video-feed-BVEC-LZM.js";
import "./use-conversations-AhENmj0w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
];
const Maximize2 = createLucideIcon("maximize-2", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
  ["path", { d: "M12 18V2l7 4", key: "g04rme" }]
];
const Music2 = createLucideIcon("music-2", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
];
const Square = createLucideIcon("square", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
];
const Volume2 = createLucideIcon("volume-2", __iconNode);
function useIntersection(threshold = 0.6) {
  const ref = reactExports.useRef(null);
  const [isIntersecting, setIsIntersecting] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, isIntersecting];
}
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React2.createContext && /* @__PURE__ */ React2.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React2.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React2.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React2.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React2.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React2.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function SiSpotify(props) {
  return GenIcon({ "attr": { "role": "img", "viewBox": "0 0 24 24" }, "child": [{ "tag": "path", "attr": { "d": "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" }, "child": [] }] })(props);
}
function formatDuration$1(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function timeAgo(ts) {
  const diff = Date.now() - ts;
  if (diff < 6e4) return "just now";
  if (diff < 36e5) return `${Math.floor(diff / 6e4)}m ago`;
  if (diff < 864e5) return `${Math.floor(diff / 36e5)}h ago`;
  return `${Math.floor(diff / 864e5)}d ago`;
}
function VoiceCommentCard({ comment, index, onDelete }) {
  const audioRef = reactExports.useRef(null);
  const [isPlaying, setIsPlaying] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const handlePlayPause = reactExports.useCallback(() => {
    if (!comment.audioUrl) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(comment.audioUrl);
      audioRef.current.ontimeupdate = () => {
        const audio = audioRef.current;
        if (audio == null ? void 0 : audio.duration) {
          setProgress(audio.currentTime / audio.duration);
        }
      };
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setProgress(0);
      };
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    }
  }, [comment.audioUrl, isPlaying]);
  const initials = comment.creatorName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 py-2.5 px-3 rounded-xl bg-card/60 border border-border/50 hover:border-accent/30 transition-smooth group",
      "data-ocid": `voice_comments.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-accent", children: initials }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground truncate", children: comment.creatorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground flex-shrink-0", children: timeAgo(comment.createdAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "absolute left-0 top-0 h-full rounded-full transition-all",
                isPlaying ? "bg-accent" : "bg-muted-foreground/40"
              ),
              style: { width: `${progress * 100}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground font-mono mt-0.5 block", children: formatDuration$1(comment.duration) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handlePlayPause,
            "aria-label": isPlaying ? "Pause voice comment" : "Play voice comment",
            className: cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-smooth flex-shrink-0",
              isPlaying ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-accent/20 hover:text-accent",
              !comment.audioUrl && "opacity-50 cursor-not-allowed"
            ),
            disabled: !comment.audioUrl,
            "data-ocid": `voice_comments.play_button.${index}`,
            children: isPlaying ? /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-4 h-4", fill: "currentColor" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-4 h-4", fill: "currentColor" })
          }
        ),
        (comment.creatorName === "You" || onDelete) && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onDelete == null ? void 0 : onDelete(comment.id),
            "aria-label": "Delete voice comment",
            className: "w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth opacity-0 group-hover:opacity-100 flex-shrink-0",
            "data-ocid": `voice_comments.delete_button.${index}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
          }
        )
      ]
    }
  );
}
function VoiceCommentList({
  comments,
  onDelete,
  className
}) {
  if (comments.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: cn(
          "flex flex-col items-center justify-center py-8 gap-2",
          className
        ),
        "data-ocid": "voice_comments.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "w-8 h-8 text-muted-foreground opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No voice comments yet. Be the first!" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("flex flex-col gap-2", className),
      "data-ocid": "voice_comments.list",
      children: comments.map((comment, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        VoiceCommentCard,
        {
          comment,
          index: i + 1,
          onDelete
        },
        comment.id
      ))
    }
  );
}
const WAVEFORM_BAR_IDS = Array.from({ length: 32 }, (_, i) => `wfbar-${i}`);
function formatDuration(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}
function VoiceRecorder({
  recordingState,
  recordingSeconds,
  waveformData,
  onStart,
  onStop,
  onCancel,
  variant = "expanded",
  className,
  ocidPrefix = "voice"
}) {
  const isRecording = recordingState === "recording";
  const isProcessing = recordingState === "processing";
  const isIdle = recordingState === "idle";
  const handleMicClick = reactExports.useCallback(() => {
    if (isIdle) onStart();
    else if (isRecording) onStop();
  }, [isIdle, isRecording, onStart, onStop]);
  if (variant === "compact") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: handleMicClick,
        "aria-label": isRecording ? "Stop voice comment" : "Record voice comment",
        disabled: isProcessing,
        className: cn("flex flex-col items-center gap-1 group mt-1", className),
        "data-ocid": `${ocidPrefix}.mic_button`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
                isRecording ? "bg-destructive/20 text-destructive animate-pulse" : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent"
              ),
              children: isRecording ? /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-5 h-5", fill: "currentColor" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "w-6 h-6" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-shadow-sm", children: isRecording ? formatDuration(recordingSeconds) : "Voice" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col gap-3 bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-4",
        className
      ),
      "data-ocid": `${ocidPrefix}.recorder`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: isRecording ? "Recording…" : isProcessing ? "Processing…" : "Voice Comment" }),
          (isRecording || isIdle) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onCancel,
              "aria-label": "Cancel recording",
              className: "w-7 h-7 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground transition-smooth",
              "data-ocid": `${ocidPrefix}.cancel_button`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-[2px] h-10 px-1",
            "aria-hidden": "true",
            "data-ocid": `${ocidPrefix}.waveform`,
            children: waveformData.map((h, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "flex-1 rounded-full transition-all",
                  isRecording ? "bg-destructive" : "bg-accent/50"
                ),
                style: {
                  height: `${h}px`,
                  minWidth: "2px",
                  transition: isRecording ? "height 0.1s ease" : "none"
                }
              },
              WAVEFORM_BAR_IDS[i]
            ))
          }
        ),
        isRecording && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-lg font-bold text-destructive tabular-nums", children: formatDuration(recordingSeconds) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4", children: [
          isRecording && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: onCancel,
              "aria-label": "Discard recording",
              className: "flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-semibold hover:text-foreground transition-smooth",
              "data-ocid": `${ocidPrefix}.discard_button`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "w-4 h-4" }),
                "Discard"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleMicClick,
              disabled: isProcessing,
              "aria-label": isRecording ? "Stop and submit" : "Start recording",
              className: cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-smooth",
                isRecording ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "bg-accent text-accent-foreground hover:bg-accent/90",
                isProcessing && "opacity-60 cursor-not-allowed"
              ),
              "data-ocid": `${ocidPrefix}.record_button`,
              children: isRecording ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Square, { className: "w-4 h-4", fill: "currentColor" }),
                "Submit"
              ] }) : isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" }),
                "Processing"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "w-4 h-4" }),
                "Record"
              ] })
            }
          )
        ] })
      ]
    }
  );
}
const MOCK_VOICE_COMMENTS = [
  {
    id: "vc-1",
    videoId: "1",
    creatorName: "Priya K.",
    audioUrl: "",
    duration: 8,
    createdAt: Date.now() - 36e5
  },
  {
    id: "vc-2",
    videoId: "1",
    creatorName: "Marcus W.",
    audioUrl: "",
    duration: 12,
    createdAt: Date.now() - 18e5
  },
  {
    id: "vc-3",
    videoId: "2",
    creatorName: "Sasha T.",
    audioUrl: "",
    duration: 5,
    createdAt: Date.now() - 9e5
  },
  {
    id: "vc-4",
    videoId: "3",
    creatorName: "Liam B.",
    audioUrl: "",
    duration: 15,
    createdAt: Date.now() - 72e5
  },
  {
    id: "vc-5",
    videoId: "3",
    creatorName: "Chloe D.",
    audioUrl: "",
    duration: 7,
    createdAt: Date.now() - 6e5
  }
];
function useVoiceComments(videoId) {
  const videoIdStr = String(videoId);
  const [comments, setComments] = reactExports.useState(
    () => MOCK_VOICE_COMMENTS.filter((c) => c.videoId === videoIdStr)
  );
  const [recordingState, setRecordingState] = reactExports.useState("idle");
  const [recordingSeconds, setRecordingSeconds] = reactExports.useState(0);
  const [waveformData, setWaveformData] = reactExports.useState(
    Array.from({ length: 32 }, () => 4)
  );
  const mediaRecorderRef = reactExports.useRef(null);
  const chunksRef = reactExports.useRef([]);
  const timerRef = reactExports.useRef(null);
  const waveformTimerRef = reactExports.useRef(null);
  const streamRef = reactExports.useRef(null);
  const clearTimers = reactExports.useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (waveformTimerRef.current) clearInterval(waveformTimerRef.current);
    timerRef.current = null;
    waveformTimerRef.current = null;
  }, []);
  const startRecording = reactExports.useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.start(100);
      setRecordingState("recording");
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1e3);
      waveformTimerRef.current = setInterval(() => {
        setWaveformData(
          Array.from({ length: 32 }, () => Math.floor(Math.random() * 28) + 4)
        );
      }, 100);
    } catch {
      setRecordingState("idle");
    }
  }, []);
  const stopRecording = reactExports.useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (!recorder) return;
    clearTimers();
    setRecordingState("processing");
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(blob);
      const duration = recordingSeconds || 3;
      const newComment = {
        id: `vc-${Date.now()}`,
        videoId: videoIdStr,
        creatorName: "You",
        audioUrl,
        duration,
        createdAt: Date.now()
      };
      setComments((prev) => [newComment, ...prev]);
      setRecordingState("idle");
      setWaveformData(Array.from({ length: 32 }, () => 4));
      setRecordingSeconds(0);
    };
    recorder.stop();
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
    }
  }, [clearTimers, recordingSeconds, videoIdStr]);
  const cancelRecording = reactExports.useCallback(() => {
    var _a;
    clearTimers();
    (_a = mediaRecorderRef.current) == null ? void 0 : _a.stop();
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
    }
    setRecordingState("idle");
    setWaveformData(Array.from({ length: 32 }, () => 4));
    setRecordingSeconds(0);
    chunksRef.current = [];
  }, [clearTimers]);
  const deleteComment = reactExports.useCallback((commentId) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  }, []);
  return {
    comments,
    recordingState,
    recordingSeconds,
    waveformData,
    startRecording,
    stopRecording,
    cancelRecording,
    deleteComment
  };
}
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}
function ActionButtons({
  videoId,
  likeCount,
  commentCount,
  shareCount,
  isLiked,
  isSaved = false,
  onLike,
  onSave,
  videoUrl,
  index
}) {
  const [likeAnimating, setLikeAnimating] = reactExports.useState(false);
  const [showVoicePanel, setShowVoicePanel] = reactExports.useState(false);
  const {
    comments,
    recordingState,
    recordingSeconds,
    waveformData,
    startRecording,
    stopRecording,
    cancelRecording,
    deleteComment
  } = useVoiceComments(videoId);
  const handleLike = reactExports.useCallback(() => {
    onLike(videoId);
    setLikeAnimating(true);
    setTimeout(() => setLikeAnimating(false), 400);
  }, [onLike, videoId]);
  const handleSave = reactExports.useCallback(() => {
    if (onSave) {
      onSave(videoId);
    } else if (videoUrl) {
      const a = document.createElement("a");
      a.href = videoUrl;
      a.download = `streameo-video-${String(videoId)}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }, [onSave, videoId, videoUrl]);
  const handleShare = reactExports.useCallback(() => {
    if (navigator.share) {
      navigator.share({
        title: "Check this out on Streameo",
        url: window.location.href
      }).catch(() => {
      });
    } else {
      navigator.clipboard.writeText(window.location.href).catch(() => {
      });
    }
  }, []);
  const handleVoiceMicToggle = reactExports.useCallback(() => {
    if (!showVoicePanel) {
      setShowVoicePanel(true);
    }
  }, [showVoicePanel]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    showVoicePanel && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute right-0 bottom-full mb-2 w-72",
        style: { zIndex: 20 },
        "data-ocid": `video.voice_panel.${index}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card/95 backdrop-blur-md border border-border rounded-2xl overflow-hidden shadow-lg-dark", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border/50", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-bold text-foreground", children: "Voice Comments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  cancelRecording();
                  setShowVoicePanel(false);
                },
                "aria-label": "Close voice panel",
                className: "w-6 h-6 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground text-xs transition-smooth",
                "data-ocid": `video.voice_panel_close.${index}`,
                children: "✕"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            VoiceRecorder,
            {
              recordingState,
              recordingSeconds,
              waveformData,
              onStart: startRecording,
              onStop: stopRecording,
              onCancel: cancelRecording,
              variant: "expanded",
              className: "border-0 bg-transparent p-0",
              ocidPrefix: `video.voice.${index}`
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pb-3 max-h-52 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VoiceCommentList, { comments, onDelete: deleteComment }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center gap-1 relative",
        "data-ocid": `video.actions.${index}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleLike,
              "aria-label": isLiked ? "Unlike" : "Like",
              className: "flex flex-col items-center gap-1 group",
              "data-ocid": `video.like_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
                      isLiked ? "bg-accent/20 text-accent" : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent",
                      likeAnimating && "like-pulse"
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Heart,
                      {
                        className: "w-6 h-6",
                        fill: isLiked ? "currentColor" : "none",
                        strokeWidth: isLiked ? 0 : 2
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-shadow-sm", children: formatCount(likeCount) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setShowVoicePanel((prev) => !prev),
              "aria-label": "Comments",
              className: "flex flex-col items-center gap-1 group mt-1",
              "data-ocid": `video.comment_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center w-11 h-11 rounded-full bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-shadow-sm", children: formatCount(commentCount) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleShare,
              "aria-label": "Share",
              className: "flex flex-col items-center gap-1 group mt-1",
              "data-ocid": `video.share_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center w-11 h-11 rounded-full bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-6 h-6" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-shadow-sm", children: formatCount(shareCount) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleSave,
              "aria-label": isSaved ? "Saved" : "Save video",
              className: "flex flex-col items-center gap-1 group mt-1",
              "data-ocid": `video.save_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: cn(
                      "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
                      isSaved ? "bg-accent/20 text-accent" : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent"
                    ),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Bookmark,
                      {
                        className: "w-6 h-6",
                        fill: isSaved ? "currentColor" : "none",
                        strokeWidth: isSaved ? 0 : 2
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-body font-semibold text-foreground text-shadow-sm", children: "Save" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            VoiceRecorder,
            {
              recordingState,
              recordingSeconds,
              waveformData,
              onStart: () => {
                handleVoiceMicToggle();
                startRecording();
              },
              onStop: stopRecording,
              onCancel: () => {
                cancelRecording();
                setShowVoicePanel(false);
              },
              variant: "compact",
              className: "mt-1",
              ocidPrefix: `video.voice.${index}`
            }
          )
        ]
      }
    )
  ] });
}
function SoundBar({ audioMeta, videoIndex }) {
  const navigate = useNavigate();
  const label = audioMeta.artistName ? `${audioMeta.soundName} — ${audioMeta.artistName}` : audioMeta.soundName;
  const handleUseSound = (e) => {
    e.stopPropagation();
    const params = new URLSearchParams();
    params.set("soundName", audioMeta.soundName);
    if (audioMeta.audioUrl) params.set("audioUrl", audioMeta.audioUrl);
    navigate({ to: `/upload?${params.toString()}` });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2 px-3 py-1.5 mb-2 pointer-events-auto",
      "data-ocid": `video.sound_bar.${videoIndex}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Music2,
          {
            className: "w-4 h-4 text-accent flex-shrink-0 animate-spin",
            style: { animationDuration: "3s" },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-hidden min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sound-ticker inline-flex gap-12 whitespace-nowrap text-xs font-body text-foreground/90 text-shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: label })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleUseSound,
            className: "flex-shrink-0 sound-badge ml-1 transition-smooth hover:bg-accent/20 hover:border-accent/60 active:scale-95",
            "aria-label": `Use sound: ${audioMeta.soundName}`,
            "data-ocid": `video.use_sound_button.${videoIndex}`,
            children: "Use Sound"
          }
        ),
        audioMeta.spotifyUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "a",
          {
            href: audioMeta.spotifyUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "flex-shrink-0 spotify-link ml-1",
            "aria-label": `Listen to ${audioMeta.soundName} on Spotify`,
            "data-ocid": `video.spotify_link.${videoIndex}`,
            onClick: (e) => e.stopPropagation(),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SiSpotify, { className: "w-3.5 h-3.5" }),
              "Spotify"
            ]
          }
        )
      ]
    }
  );
}
function GridToggle({ gridMode, onToggle }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 pointer-events-auto",
      "data-ocid": "home.grid_toggle",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onToggle(1),
            "aria-label": "Fullscreen mode",
            className: `flex items-center justify-center w-7 h-7 rounded-full transition-smooth ${gridMode === 1 ? "bg-accent text-accent-foreground" : "text-foreground/60 hover:text-foreground"}`,
            "data-ocid": "home.grid_fullscreen_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onToggle(2),
            "aria-label": "2-column grid",
            className: `flex items-center justify-center w-7 h-7 rounded-full transition-smooth ${gridMode === 2 ? "bg-accent text-accent-foreground" : "text-foreground/60 hover:text-foreground"}`,
            "data-ocid": "home.grid_2col_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onToggle(4),
            "aria-label": "4-column grid",
            className: `flex items-center justify-center w-7 h-7 rounded-full transition-smooth text-[10px] font-bold ${gridMode === 4 ? "bg-accent text-accent-foreground" : "text-foreground/60 hover:text-foreground"}`,
            "data-ocid": "home.grid_4col_button",
            children: "4"
          }
        )
      ]
    }
  );
}
function VideoCard({
  video,
  index,
  isLiked,
  isSaved = false,
  likeCount,
  onLike,
  onSave,
  onVisible,
  gridMode = 1,
  onGridModeChange
}) {
  const [containerRef, isVisible] = useIntersection(0.65);
  const videoRef = reactExports.useRef(null);
  const [isPaused, setIsPaused] = reactExports.useState(false);
  const [showPauseIcon, setShowPauseIcon] = reactExports.useState(false);
  const [doubleTapTimer, setDoubleTapTimer] = reactExports.useState(null);
  const iconTimer = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isVisible) {
      vid.play().catch(() => {
      });
      setIsPaused(false);
      onVisible == null ? void 0 : onVisible();
    } else {
      vid.pause();
    }
  }, [isVisible, onVisible]);
  const showPlayIcon = reactExports.useCallback(() => {
    setShowPauseIcon(true);
    if (iconTimer.current) clearTimeout(iconTimer.current);
    iconTimer.current = setTimeout(() => setShowPauseIcon(false), 900);
  }, []);
  const handleTap = reactExports.useCallback(() => {
    if (doubleTapTimer) {
      clearTimeout(doubleTapTimer);
      setDoubleTapTimer(null);
      if (!isLiked) onLike(video.id);
      return;
    }
    const t = setTimeout(() => {
      const vid = videoRef.current;
      if (!vid) return;
      if (vid.paused) {
        vid.play().catch(() => {
        });
        setIsPaused(false);
      } else {
        vid.pause();
        setIsPaused(true);
      }
      showPlayIcon();
      setDoubleTapTimer(null);
    }, 220);
    setDoubleTapTimer(t);
  }, [doubleTapTimer, isLiked, onLike, video.id, showPlayIcon]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "relative w-full h-dvh flex-shrink-0 snap-start overflow-hidden bg-background",
      "data-ocid": `video.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "video",
          {
            ref: videoRef,
            src: video.videoUrl,
            poster: video.thumbnailUrl,
            className: "absolute inset-0 w-full h-full object-cover",
            loop: true,
            muted: true,
            playsInline: true,
            preload: "metadata",
            "aria-label": `Video by ${video.creatorName}: ${video.caption}`,
            onClick: handleTap,
            onKeyDown: (e) => {
              if (e.key === " " || e.key === "Enter") handleTap();
            },
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 left-0 right-0 h-28 video-gradient-top pointer-events-none" }),
        index === 0 && onGridModeChange && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-16 right-3 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GridToggle, { gridMode, onToggle: onGridModeChange }) }),
        showPauseIcon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center w-16 h-16 rounded-full bg-black/50 animate-[fade-in_0.15s_ease-out,fade-in_0.6s_ease-out_0.3s_reverse_forwards]", children: isPaused ? /* @__PURE__ */ jsxRuntimeExports.jsx(Play, { className: "w-8 h-8 text-foreground", fill: "currentColor" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Pause, { className: "w-8 h-8 text-foreground", fill: "currentColor" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 bottom-36 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ActionButtons,
          {
            videoId: video.id,
            likeCount,
            commentCount: video.commentCount,
            shareCount: video.shareCount,
            isLiked,
            isSaved,
            onLike,
            onSave,
            videoUrl: video.videoUrl,
            index: index + 1
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-14 z-10 pt-24 video-gradient", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-2 pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-accent/30 border-2 border-accent flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-accent-foreground", children: video.creatorName[0].toUpperCase() }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-sm text-foreground text-shadow-sm", children: [
                "@",
                video.creatorName.toLowerCase().replace(/\s+/g, "_")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body text-foreground/90 text-shadow-sm leading-snug line-clamp-3 mb-2", children: video.caption })
          ] }),
          video.audioMeta && /* @__PURE__ */ jsxRuntimeExports.jsx(SoundBar, { audioMeta: video.audioMeta, videoIndex: index + 1 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 pointer-events-none" })
        ] })
      ]
    }
  );
}
function GridVideoCard({
  video,
  index,
  isLiked,
  likeCount,
  onLike,
  muted = true
}) {
  const [containerRef, isVisible] = useIntersection(0.5);
  const videoRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isVisible) {
      vid.play().catch(() => {
      });
    } else {
      vid.pause();
    }
  }, [isVisible]);
  const handleLike = reactExports.useCallback(
    (e) => {
      e.stopPropagation();
      onLike(video.id);
    },
    [onLike, video.id]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: containerRef,
      className: "relative rounded-xl overflow-hidden bg-background",
      style: { aspectRatio: "9/16" },
      "data-ocid": `video.grid_item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "video",
          {
            ref: videoRef,
            src: video.videoUrl,
            poster: video.thumbnailUrl,
            className: "absolute inset-0 w-full h-full object-cover",
            loop: true,
            muted,
            playsInline: true,
            preload: "metadata"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 px-2 pb-2 pt-8 video-gradient", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] font-display font-bold text-foreground text-shadow-sm truncate", children: [
            "@",
            video.creatorName.toLowerCase().replace(/\s+/g, "_")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] text-foreground/70 text-shadow-sm truncate flex-1 mr-2", children: [
              video.caption.slice(0, 40),
              "…"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleLike,
                "aria-label": isLiked ? "Unlike" : "Like",
                className: "flex items-center gap-1",
                "data-ocid": `video.grid_like.${index + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `text-xs ${isLiked ? "text-accent" : "text-foreground/70"}`,
                    children: [
                      "♥",
                      " ",
                      Number(likeCount) >= 1e3 ? `${(Number(likeCount) / 1e3).toFixed(1)}K` : Number(likeCount)
                    ]
                  }
                )
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function VideoSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full h-dvh flex-shrink-0 snap-start bg-card overflow-hidden",
      "aria-hidden": "true",
      "data-ocid": "video.loading_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 animate-pulse bg-card" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-30",
            style: {
              background: "linear-gradient(105deg, transparent 40%, oklch(0.28 0 0 / 0.6) 50%, transparent 60%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.8s infinite"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-3 bottom-40 flex flex-col items-center gap-5", children: ["like", "comment", "share", "save", "voice"].map(
          (label) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "animate-pulse rounded-full bg-muted",
              style: { width: 44, height: 44 }
            },
            label
          )
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 px-4 pb-10 pt-16 video-gradient", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-muted animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-4 rounded bg-muted animate-pulse" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-3/4 h-3 rounded bg-muted animate-pulse mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1/2 h-3 rounded bg-muted animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-muted animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-3 rounded bg-muted animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-6 rounded-full bg-muted animate-pulse" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      ` })
      ]
    }
  );
}
function Home() {
  const {
    videos,
    isLoading,
    fetchNextPage,
    hasMore,
    likeVideo,
    likedIds,
    savedIds,
    saveVideo,
    localLikeCounts,
    gridMode,
    setGridMode
  } = useVideoFeed();
  const feedRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (gridMode !== 1) return;
    const feed = feedRef.current;
    if (!feed) return;
    const handleKey = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        feed.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        feed.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [gridMode]);
  const handleVideoVisible = reactExports.useCallback(
    (index) => {
      if (hasMore && index >= videos.length - 3) {
        fetchNextPage();
      }
    },
    [videos.length, hasMore, fetchNextPage]
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { bare: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full h-dvh overflow-hidden",
        "data-ocid": "home.loading_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(VideoSkeleton, {})
      }
    ) });
  }
  if (!isLoading && videos.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { bare: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center h-dvh gap-4 px-8 text-center",
        "data-ocid": "home.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl select-none", children: "📭" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: "Nothing here yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Creators are uploading. Check back soon or pull to refresh." })
        ]
      }
    ) });
  }
  if (gridMode !== 1) {
    const cols = gridMode === 4 ? 4 : 2;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { bare: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "w-full h-dvh overflow-y-auto pb-20 pt-16 bg-background",
          "data-ocid": "home.grid_feed",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-foreground", children: cols === 2 ? "2-Video Grid" : "4-Video Grid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setGridMode(1),
                    className: "text-xs px-3 py-1.5 rounded-full bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-smooth",
                    "data-ocid": "home.exit_grid_button",
                    children: "Full Screen"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setGridMode(cols === 2 ? 4 : 2),
                    className: "text-xs px-3 py-1.5 rounded-full bg-muted text-foreground font-semibold hover:bg-muted/80 transition-smooth",
                    "data-ocid": "home.grid_switch_button",
                    children: cols === 2 ? "4-Grid" : "2-Grid"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "px-2",
                style: {
                  display: "grid",
                  gridTemplateColumns: `repeat(${cols}, 1fr)`,
                  gap: "8px"
                },
                children: videos.map((video, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GridVideoCard,
                  {
                    video,
                    index,
                    isLiked: likedIds.has(String(video.id)),
                    likeCount: localLikeCounts.get(String(video.id)) ?? video.likeCount,
                    onLike: likeVideo,
                    muted: true
                  },
                  String(video.id)
                ))
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-16 left-0 right-0 flex justify-center pointer-events-none z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-foreground/20 font-mono tracking-widest", children: "From Lee Technologies" }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { bare: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: feedRef,
        className: "snap-y-mandatory w-full h-dvh",
        "data-ocid": "home.feed",
        "aria-label": "Video feed",
        children: [
          videos.map((video, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            VideoCard,
            {
              video,
              index,
              isLiked: likedIds.has(String(video.id)),
              isSaved: savedIds.has(String(video.id)),
              likeCount: localLikeCounts.get(String(video.id)) ?? video.likeCount,
              onLike: likeVideo,
              onSave: saveVideo,
              onVisible: () => handleVideoVisible(index),
              gridMode,
              onGridModeChange: setGridMode
            },
            String(video.id)
          )),
          hasMore && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-full h-dvh flex-shrink-0 snap-start",
              "data-ocid": "home.loading_state",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(VideoSkeleton, {})
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-16 left-0 right-0 flex justify-center pointer-events-none z-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-foreground/20 font-mono tracking-widest", children: "From Lee Technologies" }) })
  ] });
}
export {
  Home as default
};
