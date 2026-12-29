import { useState } from "react";

export function useStoredState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? { ...initialValue, ...JSON.parse(saved) } : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  function update(next) {
    setValue(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch (error) {
      // storage can be blocked or full; the value still works for this session
    }
  }

  return [value, update];
}
