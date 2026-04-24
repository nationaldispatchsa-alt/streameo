import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface UseAuthReturn {
  isAuthenticated: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
}

/**
 * Thin wrapper around Internet Identity.
 * Exposes authentication state and login/logout actions.
 */
export function useAuth(): UseAuthReturn {
  const { identity, login, clear, isInitializing, isAuthenticated } =
    useInternetIdentity();

  const principal = identity?.getPrincipal().toString() ?? null;

  return {
    isAuthenticated,
    principal,
    login,
    logout: clear,
    isLoading: isInitializing,
  };
}
