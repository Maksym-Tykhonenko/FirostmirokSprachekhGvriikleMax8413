import React, { useMemo } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Heart, MapPin, Navigation2, Share2 } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { VenueEntry } from '../dataPort/venueFeed';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';
import { useDeckPad } from '../spokenShell/useDeckPad';

const formatCoord = (lat: number, lng: number) => {
  const fmt = (v: number, pos: string, neg: string) => {
    const dir = v >= 0 ? pos : neg;
    const abs = Math.abs(v);
    const deg = Math.floor(abs);
    const minFull = (abs - deg) * 60;
    const min = Math.floor(minFull);
    const sec = ((minFull - min) * 60).toFixed(1);
    return `${deg}°${String(min).padStart(2, '0')}'${sec}"${dir}`;
  };
  return `${fmt(lat, 'N', 'S')}  ${fmt(lng, 'E', 'W')}`;
};

type Props = {
  venue: VenueEntry;
  saved: boolean;
  onBack: () => void;
  onToggleSave: () => void;
  onViewOnMap?: () => void;
};

export const VenueDetail: React.FC<Props> = ({ venue, saved, onBack, onToggleSave, onViewOnMap }) => {
  const insets = useSafeAreaInsets();
  const heroMotion = useFadeRise(venue.id);
  const bodyMotion = useFadeRise(venue.id, { delay: 120 });
  const coord = useMemo(() => formatCoord(venue.coordinates.lat, venue.coordinates.lng), [venue]);
  const bottomPad = useDeckPad();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${venue.title}\n\n${venue.subtitle}\n\nCoordinates: ${coord}`,
      });
    } catch {
      // noop
    }
  };

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}>
        <Animated.View style={[styles.heroShell, heroMotion]}>
          <Image source={venue.image} style={styles.heroImage} />
          <LinearGradient
            colors={['rgba(5,7,10,0.1)', 'rgba(5,7,10,0.94)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.heroBar, { paddingTop: insets.top + 8 }]}>
            <CircleAction onPress={onBack}>
              <ArrowLeft size={18} color={inkPalette.textPrimary} />
            </CircleAction>
            <View style={styles.tagWrap}>
              <Text style={styles.tag}>{venue.category.toUpperCase()}</Text>
            </View>
          </View>
          <View style={styles.heroTitleWrap}>
            <Text style={styles.heroTitle}>{venue.title}</Text>
            <Text style={styles.heroSubtitle}>{venue.subtitle}</Text>
          </View>
        </Animated.View>

        <Animated.View style={[styles.body, bodyMotion]}>
          <View style={styles.coordCard}>
            <View style={styles.coordIcon}>
              <MapPin size={16} color={inkPalette.accent} />
            </View>
            <View>
              <Text style={styles.coordLabel}>COORDINATES</Text>
              <Text style={styles.coordValue}>{coord}</Text>
            </View>
          </View>

          <Text style={styles.aboutHeading}>About this location</Text>
          <Text style={styles.aboutBody}>{venue.text}</Text>

          <View style={styles.actionRow}>
            {onViewOnMap ? (
              <View style={styles.mapBtnWrap}>
                <MapButton onPress={onViewOnMap} />
              </View>
            ) : null}
            <RoundToggle active={saved} onPress={onToggleSave} />
            <CircleAction onPress={handleShare} tone="lift">
              <Share2 size={16} color={inkPalette.textPrimary} />
            </CircleAction>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const CircleAction: React.FC<{
  onPress: () => void;
  children: React.ReactNode;
  tone?: 'glass' | 'lift';
}> = ({ onPress, children, tone = 'glass' }) => {
  const { scale, press, release } = usePressScale(0.9);
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={press}
        onPressOut={release}
        style={[
          styles.circle,
          tone === 'lift'
            ? { backgroundColor: inkPalette.surfaceHigh, borderColor: inkPalette.border }
            : { backgroundColor: 'rgba(8,12,16,0.55)', borderColor: 'rgba(255,255,255,0.12)' },
        ]}>
        {children}
      </Pressable>
    </Animated.View>
  );
};

const RoundToggle: React.FC<{ active: boolean; onPress: () => void }> = ({ active, onPress }) => {
  const { scale, press, release } = usePressScale(0.88);
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={press}
        onPressOut={release}
        style={[
          styles.circle,
          active
            ? { backgroundColor: 'rgba(255, 80, 99, 0.16)', borderColor: 'rgba(255, 80, 99, 0.45)' }
            : { backgroundColor: inkPalette.surfaceHigh, borderColor: inkPalette.border },
        ]}>
        <Heart
          size={16}
          color={active ? inkPalette.danger : inkPalette.textPrimary}
          fill={active ? inkPalette.danger : 'transparent'}
        />
      </Pressable>
    </Animated.View>
  );
};

const MapButton: React.FC<{ onPress: () => void }> = ({ onPress }) => {
  const { scale, press, release } = usePressScale();
  return (
    <Animated.View style={[{ transform: [{ scale }] }, styles.mapShell]}>
      <Pressable onPress={onPress} onPressIn={press} onPressOut={release} style={styles.mapPress}>
        <LinearGradient
          colors={['#28E099', '#10A56C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <Navigation2 size={16} color={'#04130C'} style={{ marginRight: 8 }} />
        <Text style={styles.mapText}>View on Map</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  heroShell: { height: 320, overflow: 'hidden' },
  heroImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%', resizeMode: 'cover' },
  heroBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: inkSpacing.xxl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagWrap: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    backgroundColor: inkPalette.accentSoft,
    borderRadius: inkRadius.pill,
    borderWidth: 1,
    borderColor: inkPalette.accentLine,
  },
  tag: { fontSize: 10, fontWeight: '700', letterSpacing: 1.2, color: inkPalette.accent },
  heroTitleWrap: { position: 'absolute', left: inkSpacing.xxl, right: inkSpacing.xxl, bottom: 22 },
  heroTitle: { fontSize: 28, fontWeight: '700', color: inkPalette.textPrimary, letterSpacing: -0.4 },
  heroSubtitle: { marginTop: 6, fontSize: 14, color: inkPalette.textSecondary },
  body: { padding: inkSpacing.xxl, paddingTop: inkSpacing.xl },
  coordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: inkRadius.md,
    backgroundColor: inkPalette.surface,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  coordIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.accentSoft,
    marginRight: 12,
  },
  coordLabel: { color: inkPalette.textSecondary, fontSize: 10, letterSpacing: 1.1, fontWeight: '700' },
  coordValue: { color: inkPalette.textPrimary, fontSize: 15, fontWeight: '700', marginTop: 2 },
  aboutHeading: {
    marginTop: inkSpacing.xxl,
    marginBottom: inkSpacing.sm,
    color: inkPalette.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  aboutBody: { color: inkPalette.textSecondary, fontSize: 14, lineHeight: 22 },
  actionRow: {
    marginTop: inkSpacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapBtnWrap: { flex: 1, marginRight: 10 },
  mapShell: {
    borderRadius: inkRadius.md,
    overflow: 'hidden',
  },
  mapPress: {
    flexDirection: 'row',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: inkRadius.md,
    overflow: 'hidden',
  },
  mapText: { color: '#04130C', fontWeight: '700', fontSize: 15 },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginLeft: 10,
  },
});
