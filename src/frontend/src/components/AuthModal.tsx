import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { Eye, EyeOff, Fingerprint, Loader2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: "login" | "signup";
}

export function AuthModal({
  open,
  onClose,
  defaultTab = "login",
}: AuthModalProps) {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Sign up fields
  const [signupDisplayName, setSignupDisplayName] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPhone, setSignupPhone] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirm, setSignupConfirm] = useState("");

  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateLogin() {
    const errs: Record<string, string> = {};
    if (!loginIdentifier.trim()) errs.identifier = "Email or phone required";
    if (!loginPassword) errs.password = "Password required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function validateSignup() {
    const errs: Record<string, string> = {};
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

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!validateLogin()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
    toast.success("Welcome back to Streameo!");
    onClose();
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    if (!validateSignup()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    toast.success("Account created! Welcome to Streameo 🎉");
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border border-border/60 max-w-sm w-full p-0 overflow-hidden"
        data-ocid="auth.dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-accent rounded-md flex items-center justify-center">
                <span className="text-accent-foreground font-display font-black text-xs">
                  S
                </span>
              </div>
              <DialogTitle className="font-display font-bold text-lg text-foreground">
                Streameo
              </DialogTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full text-muted-foreground h-8 w-8"
              data-ocid="auth.close_button"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="px-5 pb-5">
          <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="w-full bg-muted mb-4" data-ocid="auth.tabs">
              <TabsTrigger
                value="login"
                className="flex-1"
                data-ocid="auth.login_tab"
              >
                Sign in
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="flex-1"
                data-ocid="auth.signup_tab"
              >
                Create account
              </TabsTrigger>
            </TabsList>

            {/* ── LOGIN ──────────────────────────────────────── */}
            <TabsContent value="login" className="space-y-3">
              <form onSubmit={handleLogin} className="space-y-3">
                <div className="space-y-1">
                  <Label
                    htmlFor="auth-identifier"
                    className="text-sm font-medium"
                  >
                    Email or phone number
                  </Label>
                  <Input
                    id="auth-identifier"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="you@example.com or +1 555…"
                    className="bg-background border-input rounded-lg"
                    autoComplete="email"
                    data-ocid="auth.identifier_input"
                  />
                  {errors.identifier && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="auth.identifier.field_error"
                    >
                      {errors.identifier}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label
                    htmlFor="auth-password"
                    className="text-sm font-medium"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="auth-password"
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="bg-background border-input rounded-lg pr-10"
                      autoComplete="current-password"
                      data-ocid="auth.password_input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="auth.password.field_error"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
                  disabled={isLoading}
                  data-ocid="auth.login_submit_button"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Sign in
                </Button>
              </form>

              <div className="flex items-center gap-3 my-2">
                <Separator className="flex-1 bg-border/50" />
                <span className="text-xs text-muted-foreground">or</span>
                <Separator className="flex-1 bg-border/50" />
              </div>

              <Button
                variant="outline"
                className="w-full rounded-full border-border/60 hover:bg-accent/10 hover:border-accent/40 transition-smooth font-medium gap-2"
                onClick={() => {
                  login();
                  onClose();
                }}
                data-ocid="auth.internet_identity_button"
              >
                <Fingerprint className="w-4 h-4 text-accent" />
                Continue with Internet Identity
              </Button>
            </TabsContent>

            {/* ── SIGNUP ─────────────────────────────────────── */}
            <TabsContent value="signup" className="space-y-3">
              <form onSubmit={handleSignup} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="su-name" className="text-sm font-medium">
                      Display name
                    </Label>
                    <Input
                      id="su-name"
                      value={signupDisplayName}
                      onChange={(e) => setSignupDisplayName(e.target.value)}
                      placeholder="Your name"
                      className="bg-background border-input rounded-lg"
                      data-ocid="auth.signup_displayname_input"
                    />
                    {errors.displayName && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="auth.displayname.field_error"
                      >
                        {errors.displayName}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label
                      htmlFor="su-username"
                      className="text-sm font-medium"
                    >
                      Username
                    </Label>
                    <Input
                      id="su-username"
                      value={signupUsername}
                      onChange={(e) =>
                        setSignupUsername(
                          e.target.value.toLowerCase().replace(/\s/g, ""),
                        )
                      }
                      placeholder="@handle"
                      className="bg-background border-input rounded-lg"
                      data-ocid="auth.signup_username_input"
                    />
                    {errors.username && (
                      <p
                        className="text-xs text-destructive"
                        data-ocid="auth.username.field_error"
                      >
                        {errors.username}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="su-email" className="text-sm font-medium">
                    Email address
                  </Label>
                  <Input
                    id="su-email"
                    type="email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="bg-background border-input rounded-lg"
                    autoComplete="email"
                    data-ocid="auth.signup_email_input"
                  />
                  {errors.email && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="auth.email.field_error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="su-phone" className="text-sm font-medium">
                    Phone number
                    <span className="text-muted-foreground font-normal ml-1 text-xs">
                      (optional)
                    </span>
                  </Label>
                  <Input
                    id="su-phone"
                    type="tel"
                    value={signupPhone}
                    onChange={(e) => setSignupPhone(e.target.value)}
                    placeholder="+1 555 000 0000"
                    className="bg-background border-input rounded-lg"
                    data-ocid="auth.signup_phone_input"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="su-pass" className="text-sm font-medium">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="su-pass"
                      type={showPassword ? "text" : "password"}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      className="bg-background border-input rounded-lg pr-10"
                      autoComplete="new-password"
                      data-ocid="auth.signup_password_input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="auth.signup_password.field_error"
                    >
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <Label htmlFor="su-confirm" className="text-sm font-medium">
                    Confirm password
                  </Label>
                  <Input
                    id="su-confirm"
                    type="password"
                    value={signupConfirm}
                    onChange={(e) => setSignupConfirm(e.target.value)}
                    placeholder="Repeat password"
                    className="bg-background border-input rounded-lg"
                    autoComplete="new-password"
                    data-ocid="auth.signup_confirm_input"
                  />
                  {errors.confirm && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="auth.confirm.field_error"
                    >
                      {errors.confirm}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
                  disabled={isLoading}
                  data-ocid="auth.signup_submit_button"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Create account
                </Button>
              </form>

              <div className="flex items-center gap-3 my-2">
                <Separator className="flex-1 bg-border/50" />
                <span className="text-xs text-muted-foreground">or</span>
                <Separator className="flex-1 bg-border/50" />
              </div>

              <Button
                variant="outline"
                className="w-full rounded-full border-border/60 hover:bg-accent/10 hover:border-accent/40 transition-smooth font-medium gap-2"
                onClick={() => {
                  login();
                  onClose();
                }}
                data-ocid="auth.signup_ii_button"
              >
                <Fingerprint className="w-4 h-4 text-accent" />
                Continue with Internet Identity
              </Button>
            </TabsContent>
          </Tabs>

          <p className="text-[11px] text-muted-foreground text-center mt-3 leading-relaxed">
            By continuing, you agree to Streameo's Terms of Service and Privacy
            Policy.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
