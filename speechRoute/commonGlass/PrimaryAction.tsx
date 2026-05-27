import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { inkPalette, inkRadius } from '../themeInk/inkPalette';
import { usePressScale } from '../motionCue/usePressScale';

type Tone = 'green' | 'violet';

type Props = {
  label: string;
  onPress: () => void;
  icon?: React.ReactNode;
  tone?: Tone;
  fullWidth?: boolean;
  disabled?: boolean;
};

const palette: Record<Tone, { from: string; to: string; text: string }> = {
  green: { from: '#28E099', to: '#10A56C', text: '#04130C' },
  violet: { from: '#A99CFF', to: '#7766F2', text: '#0D0921' },
};

export const PrimaryAction: React.FC<Props> = ({
  label,
  onPress,
  icon,
  tone = 'green',
  fullWidth = true,
  disabled,
}) => {
  const { scale, press, release } = usePressScale();
  const tones = palette[tone];

  return (
    <Animated.View style={[{ transform: [{ scale }] }, fullWidth ? styles.full : null]}>
      <Pressable
        onPress={onPress}
        onPressIn={press}
        onPressOut={release}
        disabled={disabled}
        style={[styles.shell, disabled && styles.disabled]}>
        <LinearGradient
          colors={[tones.from, tones.to]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.row}>
          {icon ? <View style={styles.icon}>{icon}</View> : null}
          <Text style={[styles.label, { color: tones.text }]}>{label}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  full: { alignSelf: 'stretch' },
  shell: {
    borderRadius: inkRadius.md,
    overflow: 'hidden',
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: inkPalette.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
  },
  disabled: { opacity: 0.5 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  icon: { marginRight: 8 },
  label: { fontSize: 15, fontWeight: '700', letterSpacing: 0.2 },
});
