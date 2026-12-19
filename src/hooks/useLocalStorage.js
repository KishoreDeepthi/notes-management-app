import { useState, useEffect } from "react";

/**
 * Works like useState, but the value is read from and written to
 * window.localStorage so it survives page reloads.
 * `initialValue` may be a value or a function that returns one.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored);
    } catch (error) {
      console.error(`Could not read "${key}" from Local Storage`, error);
    }
    return typeof initialValue === "function" ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Could not save "${key}" to Local Storage`, error);
    }
  }, [key, value]);

  return [value, setValue];
}
