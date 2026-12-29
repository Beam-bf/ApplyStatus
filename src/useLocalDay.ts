import { useCallback, useEffect, useRef, useState } from "react";

function localDay(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return {
    today: `${now.getFullYear()}-${month}-${day}`,
    month: now.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
  };
}

function atNextMidnight(refresh: () => void, now = Date.now()) {
  // A local day can be shorter or longer than 24 hours.
  const nextMidnight = new Date(now).setHours(24, 0, 0, 0);
  return window.setTimeout(refresh, nextMidnight - now);
}

export default function useLocalDay() {
  const [day, setDay] = useState(localDay);
  const timer = useRef<number | undefined>(undefined);

  const refresh = useCallback(function refreshDay() {
    const now = new Date();
    const current = localDay(now);
    setDay((previous) => previous.today === current.today ? previous : current);

    window.clearTimeout(timer.current);
    timer.current = atNextMidnight(refreshDay, now.getTime());
    return current.today;
  }, []);

  useEffect(() => {
    timer.current = atNextMidnight(refresh);
    // Background tabs can miss the timer while suspended.
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearTimeout(timer.current);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  return { ...day, refresh };
}
