// src/hooks/useTheme.js
import { useTheme } from '../context/ThemeContext';

// This is a convenience hook that re-exports the context hook
const useThemeHook = () => {
  return useTheme();
};

export default useThemeHook;