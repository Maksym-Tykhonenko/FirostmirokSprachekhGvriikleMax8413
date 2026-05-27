import React, { useMemo, useState } from 'react';
import {
  Animated,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronRight, Heart, MapPin } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { EmptyShell } from '../commonGlass/EmptyShell';
import { PrimaryAction } from '../commonGlass/PrimaryAction';
import { useSavedVenueLine } from '../storageLine/SavedVenueLine';
import { venueFeed, VenueEntry } from '../dataPort/venueFeed';
import { VenueDetail } from '../commonGlass/VenueDetail';
import { useRouteHub } from '../spokenShell/RouteHub';
import { useDeckPad } from '../spokenShell/useDeckPad';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';

export const SavedNest: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { savedIds, isSaved, toggle } = useSavedVenueLine();
  const route = useRouteHub();
  const [opened, setOpened] = useState<VenueEntry | null>(null);
  const listMotion = useFadeRise(savedIds.join(','));
  const bottomPad = useDeckPad();

  const saved = useMemo(
    () => savedIds.map((id) => venueFeed.find((v) => v.id === id)).filter(Boolean) as VenueEntry[],
    [savedIds],
  );

  if (opened) {
    return (
      <VenueDetail
        venue={opened}
        saved={isSaved(opened.id)}
        onBack={() => setOpened(null)}
        onToggleSave={() => toggle(opened.id)}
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
        eyebrow="COLLECTION"
        title="Saved Places"
        subtitle={
          saved.length === 0
            ? 'Your saved locations appear here'
            : `${saved.length} location${saved.length === 1 ? '' : 's'} saved`
        }
      />

      {saved.length === 0 ? (
        <EmptyShell
          icon={<Heart size={36} color={inkPalette.textSecondary} />}
          title="No saved locations"
          caption="Tap the heart icon on any location to save it for later"
          action={
            <PrimaryAction
              label="Go to Places"
              icon={<MapPin size={16} color={'#04130C'} />}
              onPress={() => route.goTab('places')}
            />
          }
        />
      ) : (
        <Animated.View style={[{ flex: 1 }, listMotion]}>
          <ScrollView
            contentContainerStyle={{ paddingTop: 4, paddingBottom: bottomPad }}
            showsVerticalScrollIndicator={false}>
            {saved.map((v, i) => (
              <SavedRow
                key={v.id}
                venue={v}
                index={i}
                onPress={() => setOpened(v)}
                onUnsave={() => toggle(v.id)}
              />
            ))}
          </ScrollView>
        </Animated.View>
      )}
    </View>
  );
};

const SavedRow: React.FC<{ venue: VenueEntry; index: number; onPress: () => void; onUnsave: () => void }> = ({
  venue,
  index,
  onPress,
  onUnsave,
}) => {
  const motion = useFadeRise(venue.id, { delay: index * 60 });
  const press = usePressScale(0.97);

  return (
    <Animated.View style={[motion, { transform: [...motion.transform, { scale: press.scale }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={styles.row}>
        <ImageBackground source={venue.image} style={styles.thumb} imageStyle={styles.thumbInner}>
          <LinearGradient
            colors={['rgba(5,7,10,0.05)', 'rgba(5,7,10,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.tagWrap}>
            <Text style={styles.tag}>{venue.category.toUpperCase()}</Text>
          </View>
          <Pressable onPress={onUnsave} hitSlop={10} style={styles.heart}>
            <Heart size={14} color={inkPalette.danger} fill={inkPalette.danger} />
          </Pressable>
        </ImageBackground>
        <View style={styles.body}>
          <Text style={styles.title} numberOfLines={1}>
            {venue.title}
          </Text>
          <View style={styles.coordRow}>
            <MapPin size={11} color={inkPalette.textSecondary} />
            <Text style={styles.coord}>
              {venue.coordinates.lat.toFixed(4)}°N {venue.coordinates.lng.toFixed(4)}°W
            </Text>
          </View>
          <View style={styles.detailPill}>
            <Text style={styles.detailText}>Details</Text>
            <ChevronRight size={12} color={inkPalette.accent} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  row: {
    marginHorizontal: inkSpacing.xxl,
    marginBottom: inkSpacing.md,
    borderRadius: inkRadius.lg,
    backgroundColor: inkPalette.surfaceLift,
    borderColor: inkPalette.border,
    borderWidth: 1,
    overflow: 'hidden',
  },
  thumb: { height: 130, justifyContent: 'flex-end' },
  thumbInner: { resizeMode: 'cover' },
  tagWrap: {
    position: 'absolute',
    left: 12,
    top: 12,
    backgroundColor: inkPalette.accentSoft,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: inkRadius.pill,
  },
  tag: { fontSize: 10, fontWeight: '700', letterSpacing: 1.1, color: inkPalette.accent },
  heart: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 80, 99, 0.18)',
    borderColor: 'rgba(255, 80, 99, 0.45)',
    borderWidth: 1,
  },
  body: { paddingHorizontal: 14, paddingVertical: 12 },
  title: { color: inkPalette.textPrimary, fontSize: 16, fontWeight: '700' },
  coordRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  coord: { color: inkPalette.textSecondary, marginLeft: 6, fontSize: 12 },
  detailPill: {
    alignSelf: 'flex-end',
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: inkPalette.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: inkRadius.pill,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
  },
  detailText: { color: inkPalette.accent, fontSize: 12, fontWeight: '700', marginRight: 4 },
});
