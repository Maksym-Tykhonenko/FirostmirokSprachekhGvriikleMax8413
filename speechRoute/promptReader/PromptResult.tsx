import React from 'react';
import {
  Animated,
  Easing,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Check, Share2 } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { PrimaryAction } from '../commonGlass/PrimaryAction';
import { useFadeRise } from '../motionCue/useFadeRise';

type Props = {
  title: string;
  totalSeconds: number;
  words: number;
  onBackToMenu: () => void;
};

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, '0')}`;
};

export const PromptResult: React.FC<Props> = ({ title, totalSeconds, words, onBackToMenu }) => {
  const insets = useSafeAreaInsets();
  const motion = useFadeRise(`${title}-${totalSeconds}`);
  const checkScale = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(checkScale, {
      toValue: 1,
      duration: 480,
      easing: Easing.bezier(0.2, 0.8, 0.2, 1.3),
      useNativeDriver: true,
    }).start();
  }, [checkScale]);

  const wpm = totalSeconds > 0 ? Math.round((words / totalSeconds) * 60) : 0;

  const doShare = async () => {
    try {
      await Share.share({
        message: `I just finished "${title}"!\n\n${formatTime(totalSeconds)} · ${words} words · ${wpm} WPM`,
      });
    } catch {}
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 80, paddingBottom: insets.bottom + 24 }]}>
      <Animated.View style={[motion, styles.center]}>
        <Animated.View style={[styles.checkWrap, { transform: [{ scale: checkScale }] }]}>
          <LinearGradient
            colors={['#A99CFF', '#7766F2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <Check size={32} color={'#0D0921'} />
        </Animated.View>
        <Text style={styles.completed}>COMPLETED</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>Excellent work! Here's your performance summary.</Text>

        <View style={styles.statsRow}>
          <Stat label="Time" value={formatTime(totalSeconds)} />
          <Stat label="Words" value={String(words)} />
          <Stat label="WPM" value={String(wpm)} />
        </View>

        <View style={styles.actionsCol}>
          <PrimaryAction
            label="Share"
            icon={<Share2 size={14} color={'#0D0921'} />}
            onPress={doShare}
            tone="violet"
          />
          <View style={{ height: 12 }} />
          <Pressable onPress={onBackToMenu} style={styles.menuBtn}>
            <Text style={styles.menuLabel}>Back to Menu</Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.stat}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base, paddingHorizontal: inkSpacing.xxl },
  center: { alignItems: 'center' },
  checkWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 18,
    shadowColor: inkPalette.promptAccent,
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
  },
  completed: { color: inkPalette.promptAccent, fontSize: 11, letterSpacing: 1.4, fontWeight: '700' },
  title: { color: inkPalette.textPrimary, fontSize: 24, fontWeight: '700', marginTop: 6, textAlign: 'center' },
  subtitle: { color: inkPalette.textSecondary, marginTop: 10, textAlign: 'center', fontSize: 13, lineHeight: 19 },
  statsRow: { flexDirection: 'row', marginTop: 28, marginBottom: 24, gap: 10, alignSelf: 'stretch', justifyContent: 'center' },
  stat: {
    flex: 1,
    paddingVertical: 18,
    backgroundColor: inkPalette.surface,
    borderRadius: inkRadius.lg,
    borderColor: inkPalette.border,
    borderWidth: 1,
    alignItems: 'center',
  },
  statValue: { color: inkPalette.textPrimary, fontSize: 24, fontWeight: '700' },
  statLabel: { color: inkPalette.textSecondary, fontSize: 11, marginTop: 4, letterSpacing: 0.6 },
  actionsCol: { alignSelf: 'stretch', marginTop: 12 },
  menuBtn: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: inkRadius.md,
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  menuLabel: { color: inkPalette.textPrimary, fontWeight: '700', fontSize: 14 },
});
