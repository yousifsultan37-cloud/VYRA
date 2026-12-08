import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./utils";

/**
 * Tracks item IDs playing a CSS exit transition for `durationMs`.
 * Immediately invokes `onComplete` when the user prefers reduced motion.
 */
export function useExitAnimation(durationMs = 280) {
  const [exitingIds, setExitingIds] = useState<string[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const triggerExit = useCallback(
    (id: string, { onStart, onComplete }: { onStart?: () => void; onComplete?: () => void }) => {
      if (timersRef.current.has(id)) return;
      onStart?.();
      if (prefersReducedMotion()) {
        onComplete?.();
        return;
      }
      setExitingIds((prev) => [...prev, id]);
      const timerId = window.setTimeout(() => {
        onComplete?.();
        setExitingIds((prev) => prev.filter((itemId) => itemId !== id));
        timersRef.current.delete(id);
      }, durationMs);
      timersRef.current.set(id, timerId);
    },
    [durationMs],
  );

  return { exitingIds, triggerExit };
}
