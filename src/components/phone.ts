import { useSyncExternalStore } from "react";

/* Narrow screens, and phones on their side. */
const PHONE = "(max-width: 47.99rem), (pointer: coarse) and (max-height: 31.25rem)";

const watch = (changed: () => void) => {
  const query = matchMedia(PHONE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

export const usePhone = () => useSyncExternalStore(watch, () => matchMedia(PHONE).matches);
