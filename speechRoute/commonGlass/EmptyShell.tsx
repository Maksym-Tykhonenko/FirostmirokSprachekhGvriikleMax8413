import React from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { useFadeRise } from '../motionCue/useFadeRise';

type Props = {
  icon: React.ReactNode;
  title: string;
  caption: string;
  action?: React.ReactNode;
};

export const EmptyShell: React.FC<Props> = ({ icon, title, caption, action }) => {
  const motion = useFadeRise(title);
  return (
    <Animated.View style={[styles.wrap, motion]}>
      <View style={styles.iconWrap}>{icon}</View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.caption}>{caption}</Text>
      {action ? <View style={styles.action}>{action}</View> : null}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    padding: inkSpacing.xxl,
    paddingTop: inkSpacing.xxxl + 20,
  },
  iconWrap: {
    width: 96,
    height: 96,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.surfaceLift,
    borderColor: inkPalette.border,
    borderWidth: 1,
    marginBottom: 18,
  },
  title: { color: inkPalette.textPrimary, fontSize: 18, fontWeight: '700' },
  caption: {
    marginTop: 6,
    color: inkPalette.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    maxWidth: 260,
    lineHeight: 20,
  },
  action: { marginTop: 22, alignSelf: 'stretch', paddingHorizontal: inkSpacing.xl },
});

export const RadiusPing = inkRadius;
