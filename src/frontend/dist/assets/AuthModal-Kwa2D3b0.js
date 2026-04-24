import { r as reactExports, j as jsxRuntimeExports, a as ue } from "./index-CIVTmZy0.js";
import { u as useAuth, B as Button } from "./use-auth-kTfTJKf_.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, T as Tabs, d as TabsList, e as TabsTrigger, f as TabsContent } from "./tabs-LAcg7LSV.js";
import { I as Input } from "./input-XxqGs_pl.js";
import { P as Primitive, L as Label } from "./label-DznSKyBs.js";
import { c as createLucideIcon, a as cn } from "./utils-BpK1aWOu.js";
import { X } from "./x-BOUj0v6V.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$3);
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
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4", key: "1nerag" }],
  ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88", key: "o46ks0" }],
  ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02", key: "ptglia" }],
  ["path", { d: "M2 12a10 10 0 0 1 18-6", key: "ydlgp0" }],
  ["path", { d: "M2 16h.01", key: "1gqxmh" }],
  ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6", key: "drycrb" }],
  ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2", key: "1tidbn" }],
  ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2", key: "13wd9y" }],
  ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2", key: "1fr1j5" }]
];
const Fingerprint = createLucideIcon("fingerprint", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
function AuthModal({
  open,
  onClose,
  defaultTab = "login"
}) {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = reactExports.useState(false);
  const [showPassword, setShowPassword] = reactExports.useState(false);
  const [loginIdentifier, setLoginIdentifier] = reactExports.useState("");
  const [loginPassword, setLoginPassword] = reactExports.useState("");
  const [signupDisplayName, setSignupDisplayName] = reactExports.useState("");
  const [signupUsername, setSignupUsername] = reactExports.useState("");
  const [signupEmail, setSignupEmail] = reactExports.useState("");
  const [signupPhone, setSignupPhone] = reactExports.useState("");
  const [signupPassword, setSignupPassword] = reactExports.useState("");
  const [signupConfirm, setSignupConfirm] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  function validateLogin() {
    const errs = {};
    if (!loginIdentifier.trim()) errs.identifier = "Email or phone required";
    if (!loginPassword) errs.password = "Password required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  function validateSignup() {
    const errs = {};
    if (!signupDisplayName.trim()) errs.displayName = "Display name required";
    if (!signupUsername.trim()) errs.username = "Username required";
    if (!signupEmail && !signupPhone) errs.email = "Email or phone required";
    if (signupEmail && !/\S+@\S+\.\S+/.test(signupEmail))
      errs.email = "Enter a valid email";
    if (!signupPassword) errs.password = "Password required";
    if (signupPassword.length < 8)
      errs.password = "Password must be at least 8 characters";
    if (signupPassword !== signupConfirm)
      errs.confirm = "Passwords don't match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  async function handleLogin(e) {
    e.preventDefault();
    if (!validateLogin()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    ue.success("Welcome back to Streameo!");
    onClose();
  }
  async function handleSignup(e) {
    e.preventDefault();
    if (!validateSignup()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1e3));
    setIsLoading(false);
    ue.success("Account created! Welcome to Streameo 🎉");
    onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border border-border/60 max-w-sm w-full p-0 overflow-hidden",
      "data-ocid": "auth.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { className: "px-5 pt-5 pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 bg-accent rounded-md flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent-foreground font-display font-black text-xs", children: "S" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display font-bold text-lg text-foreground", children: "Streameo" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: onClose,
              className: "rounded-full text-muted-foreground h-8 w-8",
              "data-ocid": "auth.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: defaultTab, className: "w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full bg-muted mb-4", "data-ocid": "auth.tabs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "login",
                  className: "flex-1",
                  "data-ocid": "auth.login_tab",
                  children: "Sign in"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TabsTrigger,
                {
                  value: "signup",
                  className: "flex-1",
                  "data-ocid": "auth.signup_tab",
                  children: "Create account"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "login", className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleLogin, className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "auth-identifier",
                      className: "text-sm font-medium",
                      children: "Email or phone number"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "auth-identifier",
                      value: loginIdentifier,
                      onChange: (e) => setLoginIdentifier(e.target.value),
                      placeholder: "you@example.com or +1 555…",
                      className: "bg-background border-input rounded-lg",
                      autoComplete: "email",
                      "data-ocid": "auth.identifier_input"
                    }
                  ),
                  errors.identifier && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "auth.identifier.field_error",
                      children: errors.identifier
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "auth-password",
                      className: "text-sm font-medium",
                      children: "Password"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "auth-password",
                        type: showPassword ? "text" : "password",
                        value: loginPassword,
                        onChange: (e) => setLoginPassword(e.target.value),
                        placeholder: "••••••••",
                        className: "bg-background border-input rounded-lg pr-10",
                        autoComplete: "current-password",
                        "data-ocid": "auth.password_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowPassword((s) => !s),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                        children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                      }
                    )
                  ] }),
                  errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "auth.password.field_error",
                      children: errors.password
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth",
                    disabled: isLoading,
                    "data-ocid": "auth.login_submit_button",
                    children: [
                      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }) : null,
                      "Sign in"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "flex-1 bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "or" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "flex-1 bg-border/50" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full rounded-full border-border/60 hover:bg-accent/10 hover:border-accent/40 transition-smooth font-medium gap-2",
                  onClick: () => {
                    login();
                    onClose();
                  },
                  "data-ocid": "auth.internet_identity_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-4 h-4 text-accent" }),
                    "Continue with Internet Identity"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsContent, { value: "signup", className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSignup, className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "su-name", className: "text-sm font-medium", children: "Display name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "su-name",
                        value: signupDisplayName,
                        onChange: (e) => setSignupDisplayName(e.target.value),
                        placeholder: "Your name",
                        className: "bg-background border-input rounded-lg",
                        "data-ocid": "auth.signup_displayname_input"
                      }
                    ),
                    errors.displayName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "auth.displayname.field_error",
                        children: errors.displayName
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "su-username",
                        className: "text-sm font-medium",
                        children: "Username"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "su-username",
                        value: signupUsername,
                        onChange: (e) => setSignupUsername(
                          e.target.value.toLowerCase().replace(/\s/g, "")
                        ),
                        placeholder: "@handle",
                        className: "bg-background border-input rounded-lg",
                        "data-ocid": "auth.signup_username_input"
                      }
                    ),
                    errors.username && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "auth.username.field_error",
                        children: errors.username
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "su-email", className: "text-sm font-medium", children: "Email address" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "su-email",
                      type: "email",
                      value: signupEmail,
                      onChange: (e) => setSignupEmail(e.target.value),
                      placeholder: "you@example.com",
                      className: "bg-background border-input rounded-lg",
                      autoComplete: "email",
                      "data-ocid": "auth.signup_email_input"
                    }
                  ),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "auth.email.field_error",
                      children: errors.email
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "su-phone", className: "text-sm font-medium", children: [
                    "Phone number",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal ml-1 text-xs", children: "(optional)" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "su-phone",
                      type: "tel",
                      value: signupPhone,
                      onChange: (e) => setSignupPhone(e.target.value),
                      placeholder: "+1 555 000 0000",
                      className: "bg-background border-input rounded-lg",
                      "data-ocid": "auth.signup_phone_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "su-pass", className: "text-sm font-medium", children: "Password" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "su-pass",
                        type: showPassword ? "text" : "password",
                        value: signupPassword,
                        onChange: (e) => setSignupPassword(e.target.value),
                        placeholder: "Min. 8 characters",
                        className: "bg-background border-input rounded-lg pr-10",
                        autoComplete: "new-password",
                        "data-ocid": "auth.signup_password_input"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setShowPassword((s) => !s),
                        className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                        children: showPassword ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                      }
                    )
                  ] }),
                  errors.password && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "auth.signup_password.field_error",
                      children: errors.password
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "su-confirm", className: "text-sm font-medium", children: "Confirm password" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "su-confirm",
                      type: "password",
                      value: signupConfirm,
                      onChange: (e) => setSignupConfirm(e.target.value),
                      placeholder: "Repeat password",
                      className: "bg-background border-input rounded-lg",
                      autoComplete: "new-password",
                      "data-ocid": "auth.signup_confirm_input"
                    }
                  ),
                  errors.confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive",
                      "data-ocid": "auth.confirm.field_error",
                      children: errors.confirm
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth",
                    disabled: isLoading,
                    "data-ocid": "auth.signup_submit_button",
                    children: [
                      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }) : null,
                      "Create account"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "flex-1 bg-border/50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "or" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "flex-1 bg-border/50" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  className: "w-full rounded-full border-border/60 hover:bg-accent/10 hover:border-accent/40 transition-smooth font-medium gap-2",
                  onClick: () => {
                    login();
                    onClose();
                  },
                  "data-ocid": "auth.signup_ii_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-4 h-4 text-accent" }),
                    "Continue with Internet Identity"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center mt-3 leading-relaxed", children: "By continuing, you agree to Streameo's Terms of Service and Privacy Policy." })
        ] })
      ]
    }
  ) });
}
export {
  AuthModal as A,
  LoaderCircle as L,
  Separator as S
};
