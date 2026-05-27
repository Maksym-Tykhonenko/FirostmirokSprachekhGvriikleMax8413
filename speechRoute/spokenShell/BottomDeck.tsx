import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BookOpen,
  Heart,
  Lightbulb,
  Map,
  MapPin,
  Mic,
} from 'lucide-react-native';
import { inkPalette } from '../themeInk/inkPalette';
import { TabKey, useRouteHub } from './RouteHub';

const items: { key: TabKey; label: string; Icon: any }[] = [
  { key: 'places', label: 'Places', Icon: MapPin },
  { key: 'saved', label: 'Saved', Icon: Heart },
  { key: 'map', label: 'Map', Icon: Map },
  { key: 'blog', label: 'Blog', Icon: BookOpen },
  { key: 'facts', label: 'Facts', Icon: Lightbulb },
  { key: 'prompt', label: 'Prompt', Icon: Mic },
];

export const BottomDeck: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { tab, goTab, navHidden } = useRouteHub();
  const slide = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(slide, {
      toValue: navHidden ? 1 : 0,
      duration: 280,
      easing: Easing.bezier(0.3, 0.7, 0.25, 1),
      useNativeDriver: true,
    }).start();
  }, [navHidden, slide]);

  const translateY = slide.interpolate({ inputRange: [0, 1], outputRange: [0, 120] });

  return (
    <Animated.View
      pointerEvents={navHidden ? 'none' : 'auto'}
      style={[
        styles.shell,
        { paddingBottom: Math.max(insets.bottom, 10), transform: [{ translateY }] },
      ]}>
      <View style={styles.bar}>
        {items.map((it) => (
          <DeckButton
            key={it.key}
            label={it.label}
            Icon={it.Icon}
            active={tab === it.key}
            onPress={() => goTab(it.key)}
          />
        ))}
      </View>
    </Animated.View>
  );
};

const DeckButton: React.FC<{ label: string; Icon: any; active: boolean; onPress: () => void }> = ({
  label,
  Icon,
  active,
  onPress,
}) => {
  const motion = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(motion, {
      toValue: active ? 1 : 0,
      duration: 280,
      easing: Easing.bezier(0.2, 0.7, 0.25, 1),
      useNativeDriver: true,
    }).start();
  }, [active, motion]);

  const dotOpacity = motion;
  const dotScale = motion.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });

  return (
    <Pressable style={styles.btn} onPress={onPress}>
      <View style={styles.iconBox}>
        <Icon size={20} color={active ? inkPalette.accent : inkPalette.textMuted} />
      </View>
      <Text
        style={[
          styles.label,
          { color: active ? inkPalette.accent : inkPalette.textMuted },
        ]}>
        {label}
      </Text>
      <Animated.View style={[styles.dot, { opacity: dotOpacity, transform: [{ scale: dotScale }] }]} />
    </Pressable>
  );
};

export const DeckSlot = ({ children }: { children?: React.ReactNode }) => (
  <View style={styles.slot}>{children}</View>
);

const styles = StyleSheet.create({
  shell: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(8,12,16,0.95)',
    borderTopWidth: 1,
    borderTopColor: inkPalette.border,
  },
  bar: {
    flexDirection: 'row',
    paddingTop: 10,
    paddingHorizontal: 6,
  },
  btn: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  iconBox: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 10.5, fontWeight: '600', marginTop: 4, letterSpacing: 0.2 },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: inkPalette.accent,
    marginTop: 4,
  },
  slot: { paddingBottom: 92 },
});
