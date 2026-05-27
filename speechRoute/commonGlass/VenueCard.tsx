import React from 'react';
import { Animated, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ChevronRight } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';
import { VenueEntry } from '../dataPort/venueFeed';

type Props = {
  venue: VenueEntry;
  onPress: () => void;
  index?: number;
};

export const VenueCard: React.FC<Props> = ({ venue, onPress, index = 0 }) => {
  const motion = useFadeRise(venue.id, { delay: index * 60 });
  const { scale, press, release } = usePressScale(0.97);

  return (
    <Animated.View style={[motion, { transform: [...motion.transform, { scale }] }]}>
      <Pressable onPress={onPress} onPressIn={press} onPressOut={release} style={styles.shell}>
        <ImageBackground source={venue.image} style={styles.image} imageStyle={styles.imageInner}>
          <LinearGradient
            colors={['rgba(5,7,10,0.05)', 'rgba(5,7,10,0.86)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.tagWrap}>
            <Text style={styles.tag}>{venue.category.toUpperCase()}</Text>
          </View>
        </ImageBackground>
        <View style={styles.body}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title} numberOfLines={1}>
              {venue.title}
            </Text>
            <Text style={styles.subtitle} numberOfLines={2}>
              {venue.subtitle}
            </Text>
          </View>
          <View style={styles.chev}>
            <ChevronRight size={18} color={inkPalette.textSecondary} />
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  shell: {
    marginHorizontal: inkSpacing.xxl,
    marginBottom: inkSpacing.md,
    borderRadius: inkRadius.lg,
    backgroundColor: inkPalette.surfaceLift,
    borderColor: inkPalette.border,
    borderWidth: 1,
    overflow: 'hidden',
  },
  image: { height: 96, justifyContent: 'flex-end' },
  imageInner: { resizeMode: 'cover' },
  tagWrap: {
    position: 'absolute',
    left: 12,
    bottom: 10,
    backgroundColor: inkPalette.accentSoft,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: inkRadius.pill,
  },
  tag: { fontSize: 10, fontWeight: '700', letterSpacing: 1.1, color: inkPalette.accent },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  title: { color: inkPalette.textPrimary, fontSize: 16, fontWeight: '700' },
  subtitle: { marginTop: 4, color: inkPalette.textSecondary, fontSize: 13, lineHeight: 18 },
  chev: { marginLeft: 8 },
});
