import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { inkPalette, inkSpacing, inkType } from '../themeInk/inkPalette';
import { useFadeRise } from '../motionCue/useFadeRise';

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
};

export const SectionHeader: React.FC<Props> = ({ eyebrow, title, subtitle, right }) => {
  const motion = useFadeRise(title);
  return (
    <Animated.View style={[styles.wrap, motion]}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: inkSpacing.xxl,
    paddingTop: inkSpacing.sm,
    paddingBottom: inkSpacing.md,
  },
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  right: { marginLeft: inkSpacing.md },
  eyebrow: {
    ...inkType.micro,
    color: inkPalette.accent,
    marginBottom: 6,
  },
  title: {
    ...inkType.hero,
    color: inkPalette.textPrimary,
  },
  subtitle: {
    ...inkType.body,
    marginTop: 4,
    color: inkPalette.textSecondary,
  },
});
