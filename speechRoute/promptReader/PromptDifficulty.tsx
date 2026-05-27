import React from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, Bot, BookOpen, Zap, Mic } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { PromptCategory as Cat, PromptEntry, promptByCategory } from '../dataPort/promptFeed';
import { PrimaryAction } from '../commonGlass/PrimaryAction';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';
import { useDeckPad } from '../spokenShell/useDeckPad';

export type SpeedKey = 'slow' | 'medium' | 'fast';
export type SizeKey = 'small' | 'medium' | 'large';

export const speedConfig: Record<SpeedKey, { label: string; wpm: number; icon: any }> = {
  slow: { label: 'Slow', wpm: 100, icon: Bot },
  medium: { label: 'Medium', wpm: 150, icon: Mic },
  fast: { label: 'Fast', wpm: 220, icon: Zap },
};

export const sizeConfig: Record<SizeKey, { label: string; fontSize: number; lineHeight: number }> = {
  small: { label: 'Small', fontSize: 16, lineHeight: 24 },
  medium: { label: 'Medium', fontSize: 21, lineHeight: 31 },
  large: { label: 'Large', fontSize: 26, lineHeight: 38 },
};

type Props = {
  category: Cat;
  onBack: () => void;
  onBegin: (info: { entry: PromptEntry; speed: SpeedKey; size: SizeKey }) => void;
};

export const PromptDifficulty: React.FC<Props> = ({ category, onBack, onBegin }) => {
  const insets = useSafeAreaInsets();
  const items = promptByCategory(category);
  const [text, setText] = React.useState<PromptEntry>(items[0]);
  const [speed, setSpeed] = React.useState<SpeedKey>('medium');
  const [size, setSize] = React.useState<SizeKey>('medium');
  const motion = useFadeRise(`${category}-${text.id}-${speed}-${size}`);
  const backBtn = usePressScale(0.9);
  const bottomPad = useDeckPad();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.head}>
        <Animated.View style={{ transform: [{ scale: backBtn.scale }] }}>
          <Pressable onPress={onBack} onPressIn={backBtn.press} onPressOut={backBtn.release} style={styles.backBtn}>
            <ArrowLeft size={18} color={inkPalette.textPrimary} />
          </Pressable>
        </Animated.View>
        <View style={{ flex: 1, paddingLeft: 12 }}>
          <Text style={styles.eyebrow}>{category.toUpperCase()} · STEP 2 OF 2</Text>
          <Text style={styles.title}>Set Difficulty</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: inkSpacing.xxl,
          paddingTop: 8,
          paddingBottom: bottomPad,
        }}>
        <Animated.View style={motion}>
          <Text style={styles.section}>SELECT TEXT</Text>
          {items.map((it) => (
            <TextOption
              key={it.id}
              entry={it}
              active={it.id === text.id}
              onPress={() => setText(it)}
            />
          ))}

          <Text style={styles.section}>SCROLL SPEED</Text>
          <View style={styles.tileRow}>
            {(['slow', 'medium', 'fast'] as SpeedKey[]).map((key) => (
              <SpeedTile
                key={key}
                speedKey={key}
                active={speed === key}
                onPress={() => setSpeed(key)}
              />
            ))}
          </View>

          <Text style={styles.section}>TEXT SIZE</Text>
          <View style={styles.tileRow}>
            {(['small', 'medium', 'large'] as SizeKey[]).map((key) => (
              <SizeTile
                key={key}
                sizeKey={key}
                active={size === key}
                onPress={() => setSize(key)}
              />
            ))}
          </View>

          <View style={{ marginTop: 22 }}>
            <PrimaryAction
              label="Begin Reading"
              icon={<BookOpen size={14} color={'#0D0921'} />}
              onPress={() => onBegin({ entry: text, speed, size })}
              tone="violet"
            />
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const TextOption: React.FC<{ entry: PromptEntry; active: boolean; onPress: () => void }> = ({
  entry,
  active,
  onPress,
}) => {
  const press = usePressScale(0.98);
  return (
    <Animated.View style={{ transform: [{ scale: press.scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={[
          styles.textOpt,
          active
            ? { backgroundColor: inkPalette.promptSoft, borderColor: 'rgba(158, 140, 251, 0.55)' }
            : { backgroundColor: inkPalette.surface, borderColor: inkPalette.border },
        ]}>
        <View
          style={[
            styles.radio,
            active ? { borderColor: inkPalette.promptAccent } : { borderColor: inkPalette.border },
          ]}>
          {active ? <View style={styles.radioInner} /> : null}
        </View>
        <Text
          style={[
            styles.textOptLabel,
            { color: active ? inkPalette.textPrimary : inkPalette.textSecondary },
          ]}>
          {entry.title}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const SpeedTile: React.FC<{ speedKey: SpeedKey; active: boolean; onPress: () => void }> = ({
  speedKey,
  active,
  onPress,
}) => {
  const cfg = speedConfig[speedKey];
  const Icon = cfg.icon;
  const press = usePressScale(0.95);
  return (
    <Animated.View style={[{ flex: 1, transform: [{ scale: press.scale }] }, styles.tileWrap]}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={[
          styles.tile,
          active
            ? { backgroundColor: inkPalette.accentSoft, borderColor: inkPalette.accent }
            : { backgroundColor: inkPalette.surface, borderColor: inkPalette.border },
        ]}>
        <Icon size={20} color={active ? inkPalette.accent : inkPalette.textSecondary} />
        <Text style={[styles.tileLabel, { color: active ? inkPalette.accent : inkPalette.textPrimary }]}>
          {cfg.label}
        </Text>
        <Text style={styles.tileSub}>{cfg.wpm} wpm</Text>
      </Pressable>
    </Animated.View>
  );
};

const SizeTile: React.FC<{ sizeKey: SizeKey; active: boolean; onPress: () => void }> = ({
  sizeKey,
  active,
  onPress,
}) => {
  const cfg = sizeConfig[sizeKey];
  const press = usePressScale(0.95);
  const fontSize = sizeKey === 'small' ? 14 : sizeKey === 'medium' ? 18 : 24;

  return (
    <Animated.View style={[{ flex: 1, transform: [{ scale: press.scale }] }, styles.tileWrap]}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={[
          styles.tile,
          active
            ? { backgroundColor: 'rgba(242, 166, 90, 0.14)', borderColor: inkPalette.warn }
            : { backgroundColor: inkPalette.surface, borderColor: inkPalette.border },
        ]}>
        <Text
          style={{
            color: active ? inkPalette.warn : inkPalette.textPrimary,
            fontSize,
            fontWeight: '700',
          }}>
          A
        </Text>
        <Text style={[styles.tileLabel, { color: active ? inkPalette.warn : inkPalette.textPrimary }]}>
          {cfg.label}
        </Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  head: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: inkSpacing.xxl, paddingBottom: 6 },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.surface,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  eyebrow: { color: inkPalette.textSecondary, fontSize: 10, letterSpacing: 1.2, fontWeight: '700' },
  title: { color: inkPalette.textPrimary, fontSize: 22, fontWeight: '700', marginTop: 4 },
  section: { color: inkPalette.textSecondary, fontSize: 10, fontWeight: '700', letterSpacing: 1.2, marginTop: 18, marginBottom: 10 },
  textOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: inkRadius.md,
    borderWidth: 1,
    marginBottom: 8,
  },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: inkPalette.promptAccent },
  textOptLabel: { fontSize: 14, fontWeight: '600' },
  tileRow: { flexDirection: 'row', justifyContent: 'space-between' },
  tileWrap: { paddingHorizontal: 4 },
  tile: {
    paddingVertical: 14,
    borderRadius: inkRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 92,
  },
  tileLabel: { fontSize: 13, fontWeight: '700', marginTop: 8 },
  tileSub: { color: inkPalette.textSecondary, fontSize: 11, marginTop: 2 },
});
