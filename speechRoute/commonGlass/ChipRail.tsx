import React from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { usePressScale } from '../motionCue/usePressScale';

export type ChipItem<T extends string> = { key: T; label: string; icon?: React.ReactNode };

type Props<T extends string> = {
  items: ChipItem<T>[];
  active: T;
  onSelect: (key: T) => void;
};

export function ChipRail<T extends string>({ items, active, onSelect }: Props<T>) {
  return (
    <View style={styles.lane}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroller}
        contentContainerStyle={styles.rail}>
        {items.map((it) => (
          <ChipItemView key={it.key} item={it} active={it.key === active} onSelect={onSelect} />
        ))}
      </ScrollView>
    </View>
  );
}

function ChipItemView<T extends string>({
  item,
  active,
  onSelect,
}: {
  item: ChipItem<T>;
  active: boolean;
  onSelect: (key: T) => void;
}) {
  const { scale, press, release } = usePressScale(0.94);
  return (
    <Animated.View style={[styles.chipWrap, { transform: [{ scale }] }]}>
      <Pressable
        onPress={() => onSelect(item.key)}
        onPressIn={press}
        onPressOut={release}
        style={[
          styles.chip,
          active ? styles.chipActive : styles.chipIdle,
        ]}>
        {item.icon ? <View style={styles.icon}>{item.icon}</View> : null}
        <Text style={[styles.label, active ? styles.labelActive : styles.labelIdle]}>
          {item.label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  lane: {
    flexGrow: 0,
    flexShrink: 0,
  },
  scroller: {
    flexGrow: 0,
    flexShrink: 0,
  },
  rail: {
    paddingHorizontal: inkSpacing.xxl,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipWrap: { marginRight: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: inkRadius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  chipIdle: {
    backgroundColor: inkPalette.surfaceLift,
    borderColor: inkPalette.border,
  },
  chipActive: {
    backgroundColor: inkPalette.accentSoft,
    borderColor: inkPalette.accentLine,
  },
  icon: { marginRight: 6 },
  label: { fontSize: 13, fontWeight: '600' },
  labelIdle: { color: inkPalette.textSecondary },
  labelActive: { color: inkPalette.accent },
});
