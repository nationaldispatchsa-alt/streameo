import { useEffect, useState } from "react";

const SPLASH_DURATION = 2200; // ms
const SPLASH_KEY = "streameo_splash_shown";

/**
 * Controls splash/loading screen visibility.
 * Shows once per session, then hides after SPLASH_DURATION.
 */
export function useSplash() {
  const [visible, setVisible] = useState<boolean>(() => {
    // Show on first visit per session
    if (typeof sessionStorage === "undefined") return true;
    return !sessionStorage.getItem(SPLASH_KEY);
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem(SPLASH_KEY, "1");
    }, SPLASH_DURATION);
    return () => clearTimeout(timer);
  }, [visible]);

  return { visible };
}
