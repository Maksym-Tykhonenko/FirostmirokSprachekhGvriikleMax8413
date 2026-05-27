import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { lineKeys } from './lineKeys';
import { lineStore } from './lineStore';

type Ctx = {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggle: (id: string) => void;
  ready: boolean;
};

const SavedCtx = createContext<Ctx | null>(null);

export const SavedVenueLine: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const data = await lineStore.readJson<string[]>(lineKeys.savedVenues, []);
      setSavedIds(Array.isArray(data) ? data : []);
      setReady(true);
    })();
  }, []);

  const persist = useCallback((next: string[]) => {
    setSavedIds(next);
    lineStore.writeJson(lineKeys.savedVenues, next);
  }, []);

  const toggle = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
        lineStore.writeJson(lineKeys.savedVenues, next);
        return next;
      });
    },
    [],
  );

  const value = useMemo<Ctx>(
    () => ({
      savedIds,
      isSaved: (id: string) => savedIds.includes(id),
      toggle,
      ready,
    }),
    [savedIds, toggle, ready],
  );

  // suppress unused warning for persist
  void persist;

  return <SavedCtx.Provider value={value}>{children}</SavedCtx.Provider>;
};

export const useSavedVenueLine = () => {
  const ctx = useContext(SavedCtx);
  if (!ctx) throw new Error('SavedVenueLine missing');
  return ctx;
};
