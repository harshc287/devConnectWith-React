import { useState, useEffect, useRef } from "react";

const useLocalStorage = (key, initialValue) => {
  const firstRun = useRef(true);
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    // Skip first render (value already loaded)
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }

    try {
      const existing = window.localStorage.getItem(key);
      const parsed = existing ? JSON.parse(existing) : null;
      if (JSON.stringify(parsed) !== JSON.stringify(storedValue)) {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      }
    } catch (error) {
      console.error("Error saving localStorage key", key, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

export default useLocalStorage;
