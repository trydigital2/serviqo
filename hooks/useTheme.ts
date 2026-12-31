import { useApp } from '../contexts/AppContext';

export function useTheme() {
  const { colors, isDark, preferences, setThemeMode } = useApp();
  return {
    colors,
    isDark,
    themeMode: preferences.themeMode,
    setThemeMode,
  };
}
