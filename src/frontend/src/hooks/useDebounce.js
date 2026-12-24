import { useEffect, useState } from "react";

/**
 * Custom Hook useDebounce
 * Menunda pembaruan nilai sampai tidak ada perubahan selama `delayMs`.
 */
export function useDebounce(value, delayMs = 1500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return [debouncedValue, setDebouncedValue];
}
