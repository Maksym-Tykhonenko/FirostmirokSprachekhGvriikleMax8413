import React, { useEffect, useMemo, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronRight, X } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { venueFeed, VenueEntry } from '../dataPort/venueFeed';
import { AtlasCanvas, ProjectFn } from './atlasCanvas';
import { useRouteHub } from '../spokenShell/RouteHub';
import { VenueDetail } from '../commonGlass/VenueDetail';
import { useSavedVenueLine } from '../storageLine/SavedVenueLine';
import { usePressScale } from '../motionCue/usePressScale';
import { usePulseLoop } from '../motionCue/usePulseLoop';

const categoryColor: Record<string, string> = {
  Speakers: '#28E099',
  Theatre: '#9E8CFB',
  Rhetoric: '#F2A65A',
};

export const MapField: React.FC = () => {
  const insets = useSafeAreaInsets();
  const route = useRouteHub();
  const saved = useSavedVenueLine();
  const [selected, setSelected] = useState<VenueEntry | null>(null);
  const [opened, setOpened] = useState<VenueEntry | null>(null);

  useEffect(() => {
    if (route.focusVenueId) {
      const v = venueFeed.find((x) => x.id === route.focusVenueId) ?? null;
      if (v) setSelected(v);
      route.clearFocus();
    }
  }, [route.focusVenueId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (opened) {
    return (
      <VenueDetail
        venue={opened}
        saved={saved.isSaved(opened.id)}
        onBack={() => setOpened(null)}
        onToggleSave={() => saved.toggle(opened.id)}
      />
    );
  }

  return (
    <View style={[styles.root, { paddingTop: insets.top + 6 }]}>
      <SectionHeader
        eyebrow="NAVIGATE"
        title="Location Map"
        subtitle="Tap a marker to explore"
      />
      <View style={styles.canvasWrap}>
        <AtlasCanvas>
          {(project: ProjectFn) =>
            venueFeed.map((v) => (
              <MapMarker
                key={v.id}
                venue={v}
                project={project}
                active={selected?.id === v.id}
                onPress={() => setSelected(v)}
              />
            ))
          }
        </AtlasCanvas>
        <View style={styles.compass}>
          <Text style={styles.compassN}>N</Text>
        </View>
      </View>
      {selected ? (
        <MapPreview
          venue={selected}
          onClose={() => setSelected(null)}
          onOpen={() => setOpened(selected)}
        />
      ) : null}
    </View>
  );
};

const MapMarker: React.FC<{
  venue: VenueEntry;
  project: ProjectFn;
  active: boolean;
  onPress: () => void;
}> = ({ venue, project, active, onPress }) => {
  const pos = project(venue.coordinates.lat, venue.coordinates.lng);
  const pulse = usePulseLoop(1500);
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 360,
      delay: 80,
      easing: Easing.bezier(0.2, 0.8, 0.2, 1.2),
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const color = categoryColor[venue.category] ?? inkPalette.accent;
  const ringOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.7, 0] });
  const ringScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 2.6] });

  return (
    <Animated.View
      style={[
        styles.marker,
        {
          left: pos.x - 16,
          top: pos.y - 16,
          transform: [{ scale: scaleAnim }],
        },
      ]}>
      <Animated.View
        style={[
          styles.ring,
          { backgroundColor: color, opacity: ringOpacity, transform: [{ scale: ringScale }] },
        ]}
      />
      <Pressable onPress={onPress} hitSlop={10}>
        <View style={[styles.dot, { backgroundColor: color, borderColor: active ? '#fff' : 'rgba(255,255,255,0.4)' }]}>
          <View style={[styles.dotInner, { backgroundColor: active ? '#fff' : 'rgba(255,255,255,0.7)' }]} />
        </View>
      </Pressable>
    </Animated.View>
  );
};

const MapPreview: React.FC<{ venue: VenueEntry; onClose: () => void; onOpen: () => void }> = ({
  venue,
  onClose,
  onOpen,
}) => {
  const slide = React.useRef(new Animated.Value(80)).current;
  const fade = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slide, {
        toValue: 0,
        duration: 320,
        easing: Easing.bezier(0.2, 0.7, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(fade, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
    ]).start();
  }, [venue.id, slide, fade]);

  const openBtn = usePressScale();
  const closeBtn = usePressScale(0.9);

  return (
    <Animated.View
      style={[
        styles.preview,
        { opacity: fade, transform: [{ translateY: slide }] },
      ]}>
      <Image source={venue.image} style={styles.previewImg} />
      <View style={styles.previewBody}>
        <Text style={styles.previewCat}>{venue.category.toUpperCase()}</Text>
        <Text style={styles.previewTitle} numberOfLines={1}>
          {venue.title}
        </Text>
        <Text style={styles.previewCoord}>
          {venue.coordinates.lat.toFixed(4)}°N {venue.coordinates.lng.toFixed(4)}°W
        </Text>
      </View>
      <Animated.View style={{ transform: [{ scale: openBtn.scale }] }}>
        <Pressable onPress={onOpen} onPressIn={openBtn.press} onPressOut={openBtn.release} style={styles.openWrap}>
          <LinearGradient
            colors={['#28E099', '#10A56C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <ChevronRight size={18} color={'#04130C'} />
        </Pressable>
      </Animated.View>
      <Animated.View style={{ transform: [{ scale: closeBtn.scale }] }}>
        <Pressable onPress={onClose} onPressIn={closeBtn.press} onPressOut={closeBtn.release} style={styles.closeWrap}>
          <X size={14} color={inkPalette.textPrimary} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  canvasWrap: { flex: 1, marginHorizontal: 0, position: 'relative' },
  compass: {
    position: 'absolute',
    right: 18,
    top: 18,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.accentSoft,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
  },
  compassN: { color: inkPalette.accent, fontWeight: '700', fontSize: 12, letterSpacing: 1 },
  marker: { position: 'absolute', width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  ring: { position: 'absolute', width: 28, height: 28, borderRadius: 14 },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  dotInner: { width: 6, height: 6, borderRadius: 3 },
  preview: {
    position: 'absolute',
    left: inkSpacing.xl,
    right: inkSpacing.xl,
    bottom: 110,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: inkPalette.surfaceLift,
    borderRadius: inkRadius.lg,
    borderColor: inkPalette.border,
    borderWidth: 1,
    gap: 10,
  },
  previewImg: { width: 64, height: 64, borderRadius: 10 },
  previewBody: { flex: 1 },
  previewCat: { color: inkPalette.accent, fontSize: 9, letterSpacing: 1, fontWeight: '700' },
  previewTitle: { color: inkPalette.textPrimary, fontSize: 15, fontWeight: '700', marginTop: 2 },
  previewCoord: { color: inkPalette.textSecondary, fontSize: 11, marginTop: 2 },
  openWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  closeWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
});
