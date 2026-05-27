import React from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Mic, Pause, SlidersHorizontal, Sparkles } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { PrimaryAction } from '../commonGlass/PrimaryAction';
import { useFadeRise } from '../motionCue/useFadeRise';
import { useDeckPad } from '../spokenShell/useDeckPad';

type Props = { onStart: () => void };

const CONTENT_MAX_WIDTH = 520;

export const PromptIntro: React.FC<Props> = ({ onStart }) => {
  const motion = useFadeRise('prompt-intro');
  const bottomPad = useDeckPad(8);

  return (
    <ScrollView
      style={styles.scroller}
      contentContainerStyle={[styles.scrollContent, { paddingBottom: bottomPad }]}
      showsVerticalScrollIndicator={false}
      bounces>
      <Animated.View style={[styles.inner, motion]}>
        <View style={styles.iconWrap}>
          <Mic size={32} color={inkPalette.promptAccent} />
        </View>
        <Text style={styles.tag}>TELEPROMPTER</Text>
        <Text style={styles.title}>Read. Speak. Master.</Text>
        <Text style={styles.body}>
          Train your oratory skills with our teleprompter. Choose a text category, set your pace, and read aloud as the
          text scrolls — just like the professionals.
        </Text>

        <View style={styles.bulletList}>
          <BulletRow
            icon={<Sparkles size={14} color={inkPalette.promptAccent} />}
            text="Three text categories for every need"
          />
          <BulletRow
            icon={<SlidersHorizontal size={14} color={inkPalette.promptAccent} />}
            text="Adjustable scroll speed and text size"
          />
          <BulletRow
            icon={<Pause size={14} color={inkPalette.promptAccent} />}
            text="Pause, restart, track your progress"
          />
        </View>

        <View style={styles.cta}>
          <PrimaryAction
            label="Start Teleprompter"
            icon={<Mic size={14} color={'#0D0921'} />}
            onPress={onStart}
            tone="violet"
          />
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const BulletRow: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <View style={styles.bulletRow}>
    <View style={styles.bulletIcon}>{icon}</View>
    <Text style={styles.bulletText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  scroller: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: inkSpacing.xxl,
    paddingTop: 12,
  },
  inner: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignItems: 'center',
  },
  iconWrap: {
    width: 78,
    height: 78,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.promptSoft,
    borderColor: 'rgba(158, 140, 251, 0.4)',
    borderWidth: 1,
    marginBottom: 20,
    marginTop: 24,
  },
  tag: { color: inkPalette.promptAccent, fontSize: 11, fontWeight: '700', letterSpacing: 1.4 },
  title: { color: inkPalette.textPrimary, fontSize: 26, fontWeight: '700', marginTop: 8, letterSpacing: -0.4 },
  body: {
    color: inkPalette.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 21,
    paddingHorizontal: 8,
  },
  bulletList: { marginTop: 28, alignSelf: 'stretch' },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: inkRadius.md,
    backgroundColor: inkPalette.surface,
    borderColor: inkPalette.border,
    borderWidth: 1,
    marginBottom: 10,
  },
  bulletIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.promptSoft,
    marginRight: 12,
  },
  bulletText: { color: inkPalette.textPrimary, fontSize: 14, fontWeight: '600' },
  cta: { marginTop: 32, alignSelf: 'stretch' },
});
