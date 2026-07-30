import { useCallback, useEffect, useRef } from "react";
import NoSleep from "nosleep.js";

/**
 * Keeps the device screen from sleeping while enabled.
 *
 * Uses the native Screen Wake Lock API where available (iOS Safari 16.4+,
 * modern Chrome/Edge/Firefox) and falls back to a silent looping video trick
 * for older browsers that don't support it yet.
 *
 * `enableNoSleep` must be called synchronously from a user gesture (e.g. a
 * click handler) so the underlying fallback video is allowed to play on iOS.
 */
export function useNoSleep() {
  const noSleepRef = useRef<NoSleep | null>(null);

  const getNoSleep = () => {
    if (!noSleepRef.current) {
      noSleepRef.current = new NoSleep();
    }
    return noSleepRef.current;
  };

  const enableNoSleep = useCallback(() => {
    getNoSleep()
      .enable()
      .catch((err: unknown) => {
        console.warn("Unable to keep screen awake:", err);
      });
  }, []);

  const disableNoSleep = useCallback(() => {
    noSleepRef.current?.disable();
  }, []);

  useEffect(() => {
    return () => {
      noSleepRef.current?.disable();
    };
  }, []);

  return { enableNoSleep, disableNoSleep };
}
