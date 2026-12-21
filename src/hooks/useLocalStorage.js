import { useDebugValue, useEffect, useState } from 'react';

// useState that persists to localStorage. useDebugValue labels it in React DevTools.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [key, value]);

  useDebugValue(`${key} = ${JSON.stringify(value)}`);
  return [value, setValue];
}
