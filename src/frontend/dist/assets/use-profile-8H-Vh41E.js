import { c as createLucideIcon } from "./utils-BpK1aWOu.js";
import { f as sampleProfiles } from "./use-conversations-AhENmj0w.js";
import { r as reactExports } from "./index-CIVTmZy0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode);
let currentProfile = { ...sampleProfiles[0] };
function useProfile(userId) {
  const [profile, setProfile] = reactExports.useState(() => {
    if (userId && userId !== "me" && userId !== currentProfile.id) {
      return sampleProfiles.find((p) => p.id === userId || p.principal === userId) ?? null;
    }
    return currentProfile;
  });
  const [isLoading] = reactExports.useState(false);
  const [isEditing, setIsEditing] = reactExports.useState(false);
  const [isSaving, setIsSaving] = reactExports.useState(false);
  const updateProfile = reactExports.useCallback(async (args) => {
    setIsSaving(true);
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
    setIsEditing
  };
}
export {
  LogIn as L,
  useProfile as u
};
