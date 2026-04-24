// Dark mode only — always apply dark class
function applyDark() {
  document.documentElement.classList.add("dark");
}

// Apply immediately on module load
applyDark();

// Export a no-op store for backwards-compat with any existing imports
export const useThemeStore = () => ({
  isDark: true,
  toggleTheme: () => {},
  setDark: () => {},
});
