import { sampleProfiles } from "@/mocks/backend";
import type { UserProfile } from "@/types/user";
import { useCallback, useState } from "react";

export interface EditProfileArgs {
  displayName?: string;
  bio?: string;
  avatarUrl?: string;
  coverUrl?: string;
  email?: string;
  phone?: string;
}

export interface UseProfileReturn {
  profile: UserProfile | null;
  isLoading: boolean;
  isEditing: boolean;
  isSaving: boolean;
  updateProfile: (args: EditProfileArgs) => Promise<void>;
  setIsEditing: (val: boolean) => void;
}

// In-memory mutable profile state
let currentProfile: UserProfile = { ...sampleProfiles[0] };

export function useProfile(userId?: string): UseProfileReturn {
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    if (userId && userId !== "me" && userId !== currentProfile.id) {
      return (
        sampleProfiles.find((p) => p.id === userId || p.principal === userId) ??
        null
      );
    }
    return currentProfile;
  });
  const [isLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const updateProfile = useCallback(async (args: EditProfileArgs) => {
    setIsSaving(true);
    // Simulate async save
    await new Promise((r) => setTimeout(r, 600));
    currentProfile = { ...currentProfile, ...args };
    setProfile({ ...currentProfile });
    setIsSaving(false);
    setIsEditing(false);
  }, []);

  return {
    profile,
    isLoading,
    isEditing,
    isSaving,
    updateProfile,
    setIsEditing,
  };
}
