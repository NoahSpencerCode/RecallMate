import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

import { localToday } from '@/lib/dates';

// Cards skipped today, so a review started later the same day still puts them
// last. Kept on this device only and forgotten at midnight (local time).
const KEY = 'recallmate.review.skipped.v1';

type Stored = { day: string; ids: string[] };

async function read(): Promise<Set<string>> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const stored = raw ? (JSON.parse(raw) as Stored) : null;
    return new Set(stored?.day === localToday() && Array.isArray(stored.ids) ? stored.ids : []);
  } catch {
    return new Set();
  }
}

async function write(ids: Set<string>) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify({ day: localToday(), ids: [...ids] } satisfies Stored));
  } catch {
    // Not worth interrupting a review over: the card still moves to the end of this session.
  }
}

/** Today's skipped card ids (null until loaded), and a way to add one. */
export function useSkippedToday() {
  const [ids, setIds] = useState<Set<string> | null>(null);

  useEffect(() => {
    let live = true;
    void read().then((loaded) => {
      if (live) setIds(loaded);
    });
    return () => {
      live = false;
    };
  }, []);

  const add = useCallback((id: string) => {
    setIds((current) => {
      const next = new Set(current ?? []);
      next.add(id);
      void write(next);
      return next;
    });
  }, []);

  return { ids, add };
}
