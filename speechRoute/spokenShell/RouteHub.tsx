import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

export type TabKey = 'places' | 'saved' | 'map' | 'blog' | 'facts' | 'prompt';

type RouteIntent = {
  tab: TabKey;
  focusVenueId?: string;
};

type Ctx = {
  tab: TabKey;
  goTab: (tab: TabKey) => void;
  focusVenueId: string | null;
  goMapWithVenue: (venueId: string) => void;
  clearFocus: () => void;
  navHidden: boolean;
  setNavHidden: (hidden: boolean) => void;
};

const RouteCtx = createContext<Ctx | null>(null);

export const RouteHub: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [intent, setIntent] = useState<RouteIntent>({ tab: 'places' });
  const [navHidden, setNavHidden] = useState(false);

  const goTab = useCallback((tab: TabKey) => {
    setIntent({ tab });
  }, []);

  const goMapWithVenue = useCallback((venueId: string) => {
    setIntent({ tab: 'map', focusVenueId: venueId });
  }, []);

  const clearFocus = useCallback(() => {
    setIntent((prev) => ({ tab: prev.tab }));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      tab: intent.tab,
      goTab,
      focusVenueId: intent.focusVenueId ?? null,
      goMapWithVenue,
      clearFocus,
      navHidden,
      setNavHidden,
    }),
    [intent, goTab, goMapWithVenue, clearFocus, navHidden],
  );

  return <RouteCtx.Provider value={value}>{children}</RouteCtx.Provider>;
};

export const useRouteHub = () => {
  const ctx = useContext(RouteCtx);
  if (!ctx) throw new Error('RouteHub missing');
  return ctx;
};
