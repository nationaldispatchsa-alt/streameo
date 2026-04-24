import { AuthModal } from "@/components/AuthModal";
import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Globe,
  HelpCircle,
  KeyRound,
  LogIn,
  LogOut,
  Moon,
  Shield,
  Trash2,
  UserCog,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function SettingsHeader({ onBack }: { onBack: () => void }) {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <Button
        variant="ghost"
        size="icon"
        onClick={onBack}
        className="rounded-full text-muted-foreground hover:text-foreground transition-smooth -ml-1"
        aria-label="Go back"
        data-ocid="settings.back_button"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <h1 className="font-display font-bold text-lg text-foreground flex-1">
        Settings
      </h1>
    </div>
  );
}

interface SettingsRowProps {
  icon: React.ReactNode;
  label: string;
  description?: string;
  rightSlot?: React.ReactNode;
  onClick?: () => void;
  ocid: string;
  destructive?: boolean;
  badge?: string;
}

function SettingsRow({
  icon,
  label,
  description,
  rightSlot,
  onClick,
  ocid,
  destructive = false,
  badge,
}: SettingsRowProps) {
  return (
    <button
      type="button"
      className={[
        "w-full flex items-center gap-3 px-4 py-3.5 text-left transition-smooth hover:bg-muted/50 active:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        destructive ? "text-destructive" : "text-foreground",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
      data-ocid={ocid}
    >
      <span
        className={destructive ? "text-destructive" : "text-muted-foreground"}
      >
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{label}</span>
          {badge && (
            <Badge
              variant="secondary"
              className="text-[10px] py-0 px-1.5 bg-accent/15 text-accent border-accent/30 font-semibold"
            >
              {badge}
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5 truncate">
            {description}
          </p>
        )}
      </div>
      {rightSlot ??
        (onClick && (
          <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        ))}
    </button>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-4 pt-5 pb-1 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
      {children}
    </p>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { profile } = useProfile();
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [dmNotifs, setDmNotifs] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  function handleLogout() {
    logout();
    toast.success("You've been signed out.");
    navigate({ to: "/" });
  }

  return (
    <Layout
      header={<SettingsHeader onBack={() => navigate({ to: "/profile" })} />}
      hideNav
    >
      <div data-ocid="settings.page" className="pb-8">
        {/* Account section */}
        {isAuthenticated && profile ? (
          <>
            {/* Profile summary card */}
            <div className="mx-4 mt-4 bg-card border border-border/60 rounded-2xl p-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden bg-muted flex-shrink-0 border-2 border-border/40">
                {profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={profile.displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-accent/20 flex items-center justify-center text-2xl">
                    👤
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-foreground text-base truncate">
                  {profile.displayName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  @{profile.username}
                </p>
                {profile.email && (
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {profile.email}
                  </p>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-border/60 text-xs flex-shrink-0 transition-smooth"
                onClick={() => navigate({ to: "/profile" })}
                data-ocid="settings.view_profile_button"
              >
                Profile
              </Button>
            </div>

            <SectionTitle>Account</SectionTitle>
            <div className="bg-card border border-border/60 rounded-2xl mx-4 overflow-hidden divide-y divide-border/40">
              <SettingsRow
                icon={<UserCog className="w-5 h-5" />}
                label="Edit Profile"
                description="Update your name, bio, and photos"
                onClick={() => navigate({ to: "/profile" })}
                ocid="settings.edit_profile_button"
              />
              <SettingsRow
                icon={<KeyRound className="w-5 h-5" />}
                label="Change Password"
                description="Update your account password"
                onClick={() => toast.info("Password reset coming soon")}
                ocid="settings.change_password_button"
              />
              <SettingsRow
                icon={<Shield className="w-5 h-5" />}
                label="Privacy & Security"
                description="Control who sees your content"
                onClick={() => toast.info("Privacy settings coming soon")}
                ocid="settings.privacy_button"
              />
            </div>

            <SectionTitle>Notifications</SectionTitle>
            <div className="bg-card border border-border/60 rounded-2xl mx-4 overflow-hidden divide-y divide-border/40">
              <SettingsRow
                icon={<Bell className="w-5 h-5" />}
                label="Push notifications"
                description="Receive activity alerts"
                ocid="settings.push_notif_toggle"
                rightSlot={
                  <Switch
                    checked={notifEnabled}
                    onCheckedChange={setNotifEnabled}
                    aria-label="Toggle push notifications"
                    data-ocid="settings.push_notif_switch"
                  />
                }
              />
              <SettingsRow
                icon={<Bell className="w-5 h-5" />}
                label="Message notifications"
                description="Alerts for new DMs"
                ocid="settings.dm_notif_toggle"
                rightSlot={
                  <Switch
                    checked={dmNotifs}
                    onCheckedChange={setDmNotifs}
                    aria-label="Toggle message notifications"
                    data-ocid="settings.dm_notif_switch"
                  />
                }
              />
            </div>
          </>
        ) : (
          <div className="mx-4 mt-4 bg-card border border-border/60 rounded-2xl p-5 flex flex-col items-center gap-3 text-center">
            <p className="font-semibold text-foreground">
              Sign in to manage your account
            </p>
            <Button
              onClick={() => setShowAuthModal(true)}
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth gap-2"
              data-ocid="settings.login_button"
            >
              <LogIn className="w-4 h-4" />
              Sign in
            </Button>
          </div>
        )}

        <SectionTitle>Appearance</SectionTitle>
        <div className="bg-card border border-border/60 rounded-2xl mx-4 overflow-hidden divide-y divide-border/40">
          <SettingsRow
            icon={<Moon className="w-5 h-5" />}
            label="Dark mode"
            description="Always enabled on Streameo"
            badge="On"
            ocid="settings.dark_mode_row"
            rightSlot={
              <Switch
                checked={true}
                aria-label="Dark mode always on"
                disabled
                data-ocid="settings.dark_mode_switch"
              />
            }
          />
          <SettingsRow
            icon={<Globe className="w-5 h-5" />}
            label="Language"
            description="English (US)"
            onClick={() => toast.info("Language settings coming soon")}
            ocid="settings.language_button"
          />
        </div>

        <SectionTitle>Support</SectionTitle>
        <div className="bg-card border border-border/60 rounded-2xl mx-4 overflow-hidden divide-y divide-border/40">
          <SettingsRow
            icon={<HelpCircle className="w-5 h-5" />}
            label="Help & Feedback"
            description="Get support or send feedback"
            onClick={() => toast.info("Help center coming soon")}
            ocid="settings.help_button"
          />
        </div>

        {isAuthenticated && (
          <>
            <Separator className="mx-4 my-5 bg-border/40" />
            <div className="bg-card border border-border/60 rounded-2xl mx-4 overflow-hidden divide-y divide-border/40">
              <SettingsRow
                icon={<LogOut className="w-5 h-5" />}
                label="Sign out"
                onClick={handleLogout}
                ocid="settings.logout_button"
                destructive
              />
              <SettingsRow
                icon={<Trash2 className="w-5 h-5" />}
                label="Delete account"
                onClick={() => toast.error("Account deletion coming soon")}
                ocid="settings.delete_account_button"
                destructive
              />
            </div>
          </>
        )}

        {/* App version + branding */}
        <div className="text-center mt-8 space-y-1">
          <p className="text-[11px] text-muted-foreground/50 font-mono">
            Streameo v1.0
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-[10px] text-muted-foreground/40 hover:text-accent transition-colors"
          >
            © {new Date().getFullYear()} Built with caffeine.ai
          </a>
          <p className="text-[10px] text-muted-foreground/40 font-mono">
            From Lee Technologies
          </p>
        </div>
      </div>

      <AuthModal
        open={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultTab="login"
      />
    </Layout>
  );
}
