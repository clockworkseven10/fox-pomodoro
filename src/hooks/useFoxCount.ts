"use client";

import { useCallback, useEffect, useState } from "react";
import { loadFoxCount, saveFoxCount } from "@/lib/storage";

export function useFoxCount() {
  const [foxCount, setFoxCount] = useState(1);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setFoxCount(loadFoxCount());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveFoxCount(foxCount);
    }
  }, [foxCount, hydrated]);

  const addFox = useCallback(() => {
    setFoxCount((prev) => Math.min(3, prev + 1));
  }, []);

  const resetFoxes = useCallback(() => {
    setFoxCount(1);
  }, []);

  return { foxCount, addFox, resetFoxes, hydrated };
}
