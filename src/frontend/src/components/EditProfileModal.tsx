import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { EditProfileArgs } from "@/hooks/use-profile";
import type { UserProfile } from "@/types/user";
import { Camera, Loader2, X } from "lucide-react";
import { useRef, useState } from "react";

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  isSaving: boolean;
  onSave: (args: EditProfileArgs) => Promise<void>;
}

export function EditProfileModal({
  open,
  onClose,
  profile,
  isSaving,
  onSave,
}: EditProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [bio, setBio] = useState(profile.bio ?? "");
  const [email, setEmail] = useState(profile.email ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(
    profile.avatarUrl,
  );
  const [coverPreview, setCoverPreview] = useState<string | undefined>(
    profile.coverUrl,
  );
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  function handleImageChange(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "avatar" | "cover",
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (type === "avatar") setAvatarPreview(url);
    else setCoverPreview(url);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave({
      displayName,
      bio,
      email,
      phone,
      avatarUrl: avatarPreview,
      coverUrl: coverPreview,
    });
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border border-border/60 max-w-md w-full max-h-[90dvh] overflow-y-auto p-0"
        data-ocid="edit_profile.dialog"
      >
        <DialogHeader className="px-5 pt-5 pb-3 border-b border-border/40">
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display font-bold text-lg text-foreground">
              Edit Profile
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full text-muted-foreground h-8 w-8"
              data-ocid="edit_profile.close_button"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-5">
          {/* Cover photo */}
          <div>
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Cover Photo
            </Label>
            <button
              type="button"
              className="relative h-28 w-full rounded-xl overflow-hidden bg-muted cursor-pointer group text-left"
              onClick={() => coverInputRef.current?.click()}
              aria-label="Upload cover photo"
            >
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Cover"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full stream-gradient" />
              )}
              <div className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-6 h-6 text-foreground" />
              </div>
            </button>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageChange(e, "cover")}
              data-ocid="edit_profile.cover_upload"
            />
          </div>

          {/* Avatar */}
          <div>
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
              Profile Photo
            </Label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="w-20 h-20 rounded-full overflow-hidden bg-muted cursor-pointer relative group border-2 border-border/60 flex-shrink-0"
                onClick={() => avatarInputRef.current?.click()}
                aria-label="Upload profile photo"
              >
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-accent/20 flex items-center justify-center text-3xl">
                    👤
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                  <Camera className="w-5 h-5 text-foreground" />
                </div>
              </button>
              <div className="flex-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => avatarInputRef.current?.click()}
                  className="rounded-full border-border/60 text-sm transition-smooth"
                  data-ocid="edit_profile.avatar_upload"
                >
                  Change photo
                </Button>
                <p className="text-[11px] text-muted-foreground mt-1">
                  JPG, PNG, or GIF. Max 5MB.
                </p>
              </div>
            </div>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageChange(e, "avatar")}
            />
          </div>

          {/* Display name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ep-displayname"
              className="text-sm font-medium text-foreground"
            >
              Display name
            </Label>
            <Input
              id="ep-displayname"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
              className="bg-background border-input rounded-lg"
              data-ocid="edit_profile.displayname_input"
              maxLength={50}
            />
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ep-bio"
              className="text-sm font-medium text-foreground"
            >
              Bio
            </Label>
            <Textarea
              id="ep-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell your story..."
              className="bg-background border-input rounded-lg resize-none"
              rows={3}
              maxLength={200}
              data-ocid="edit_profile.bio_textarea"
            />
            <p className="text-[11px] text-muted-foreground text-right">
              {bio.length}/200
            </p>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ep-email"
              className="text-sm font-medium text-foreground"
            >
              Email
            </Label>
            <Input
              id="ep-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="bg-background border-input rounded-lg"
              data-ocid="edit_profile.email_input"
            />
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label
              htmlFor="ep-phone"
              className="text-sm font-medium text-foreground"
            >
              Phone number
              <span className="text-muted-foreground font-normal ml-1.5 text-xs">
                (optional)
              </span>
            </Label>
            <Input
              id="ep-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 555 000 0000"
              className="bg-background border-input rounded-lg"
              data-ocid="edit_profile.phone_input"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-full border-border/60 transition-smooth"
              data-ocid="edit_profile.cancel_button"
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold transition-smooth"
              disabled={isSaving || !displayName.trim()}
              data-ocid="edit_profile.save_button"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
