import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { inkPalette, inkRadius } from '../themeInk/inkPalette';

type Props = ViewProps & {
  tone?: 'flat' | 'lift' | 'high';
  bordered?: boolean;
};

export const GlassCard: React.FC<Props> = ({ style, tone = 'flat', bordered = true, ...rest }) => {
  const background =
    tone === 'high' ? inkPalette.surfaceHigh : tone === 'lift' ? inkPalette.surfaceLift : inkPalette.surface;
  return (
    <View
      {...rest}
      style={[
        styles.base,
        { backgroundColor: background, borderColor: bordered ? inkPalette.border : 'transparent' },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  base: {
    borderRadius: inkRadius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
});
