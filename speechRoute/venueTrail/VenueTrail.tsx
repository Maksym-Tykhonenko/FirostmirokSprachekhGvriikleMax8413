import React, { useMemo, useState } from 'react';
import { Animated, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Building2, MicVocal, MapPinned, Sparkles } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { ChipRail } from '../commonGlass/ChipRail';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { VenueCard } from '../commonGlass/VenueCard';
import { venueFeed, venueCategories, VenueEntry } from '../dataPort/venueFeed';
import { VenueDetail } from '../commonGlass/VenueDetail';
import { useSavedVenueLine } from '../storageLine/SavedVenueLine';
import { useRouteHub } from '../spokenShell/RouteHub';
import { useDeckPad } from '../spokenShell/useDeckPad';
import { useFadeRise } from '../motionCue/useFadeRise';

type CatKey = 'All' | 'Speakers' | 'Theatre' | 'Rhetoric';

const catIcon = (key: CatKey) => {
  switch (key) {
    case 'Speakers':
      return <MicVocal size={14} color={inkPalette.accent} />;
    case 'Theatre':
      return <Building2 size={14} color={inkPalette.accent} />;
    case 'Rhetoric':
      return <MapPinned size={14} color={inkPalette.accent} />;
    default:
      return <Sparkles size={14} color={inkPalette.accent} />;
  }
};

export const VenueTrail: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState<CatKey>('All');
  const [query, setQuery] = useState('');
  const [opened, setOpened] = useState<VenueEntry | null>(null);
  const saved = useSavedVenueLine();
  const route = useRouteHub();
  const listMotion = useFadeRise(`${active}-${query}`);
  const bottomPad = useDeckPad();

  const list = useMemo(() => {
    const base = active === 'All' ? venueFeed : venueFeed.filter((v) => v.category === active);
    if (!query.trim()) return base;
    const q = query.toLowerCase();
    return base.filter(
      (v) => v.title.toLowerCase().includes(q) || v.subtitle.toLowerCase().includes(q),
    );
  }, [active, query]);

  if (opened) {
    return (
      <VenueDetail
        venue={opened}
        saved={saved.isSaved(opened.id)}
        onBack={() => setOpened(null)}
        onToggleSave={() => saved.toggle(opened.id)}
        onViewOnMap={() => {
          route.goMapWithVenue(opened.id);
          setOpened(null);
        }}
      />
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top + 6 }]}>
      <SectionHeader
        eyebrow="EXPLORE"
        title="Oratory Locations"
        subtitle="Discover England's finest speaking venues"
      />

      <View style={styles.searchWrap}>
        <View style={styles.searchInner}>
          <Search size={16} color={inkPalette.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search locations..."
            placeholderTextColor={inkPalette.textMuted}
            style={styles.input}
          />
        </View>
      </View>

      <ChipRail
        items={venueCategories.map((c) => ({
          key: c.key,
          label: c.label,
          icon: catIcon(c.key as CatKey),
        }))}
        active={active}
        onSelect={(k) => setActive(k as CatKey)}
      />

      <Animated.View style={[styles.listLane, listMotion]}>
        <ScrollView
          contentContainerStyle={[styles.listContent, { paddingBottom: bottomPad }]}
          showsVerticalScrollIndicator={false}>
          {list.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>No locations match</Text>
              <Text style={styles.emptyCaption}>Try a different search or category</Text>
            </View>
          ) : (
            list.map((v, i) => (
              <VenueCard
                key={v.id}
                venue={v}
                index={i}
                onPress={() => setOpened(v)}
              />
            ))
          )}
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  searchWrap: { paddingHorizontal: inkSpacing.xxl, paddingTop: 0, paddingBottom: 6 },
  listLane: { flex: 1, marginTop: 6 },
  listContent: { paddingTop: 4 },
  searchInner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: inkRadius.md,
    backgroundColor: inkPalette.surface,
    borderColor: inkPalette.border,
    borderWidth: 1,
    paddingHorizontal: 12,
    height: 44,
  },
  input: { flex: 1, marginLeft: 10, color: inkPalette.textPrimary, fontSize: 14 },
  empty: { padding: inkSpacing.xxxl, alignItems: 'center' },
  emptyTitle: { color: inkPalette.textPrimary, fontSize: 16, fontWeight: '700' },
  emptyCaption: { color: inkPalette.textSecondary, marginTop: 6, fontSize: 13 },
});
