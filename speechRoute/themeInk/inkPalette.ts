export const inkPalette = {
  base: '#05070A',
  surface: '#0E1318',
  surfaceLift: '#141B22',
  surfaceHigh: '#1B232C',
  border: 'rgba(255,255,255,0.06)',
  borderStrong: 'rgba(255,255,255,0.1)',
  textPrimary: '#F4F7F8',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  accent: '#22D38C',
  accentSoft: 'rgba(34, 211, 140, 0.16)',
  accentLine: 'rgba(34, 211, 140, 0.28)',
  promptAccent: '#9E8CFB',
  promptSoft: 'rgba(158, 140, 251, 0.18)',
  warn: '#F2A65A',
  warnSoft: 'rgba(242, 166, 90, 0.16)',
  danger: '#FF6E7A',
  shadow: '#000000',
};

export const inkSpacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const inkRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  pill: 999,
};

export const inkType = {
  hero: { fontSize: 30, fontWeight: '700' as const, letterSpacing: -0.6 },
  title: { fontSize: 22, fontWeight: '700' as const, letterSpacing: -0.2 },
  section: { fontSize: 17, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '500' as const, letterSpacing: 0.6 },
  micro: { fontSize: 11, fontWeight: '600' as const, letterSpacing: 1.1 },
};
