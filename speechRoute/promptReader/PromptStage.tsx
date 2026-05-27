import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { Pause, Play, RotateCcw, X } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { PromptEntry } from '../dataPort/promptFeed';
import { SpeedKey, SizeKey, speedConfig, sizeConfig } from './PromptDifficulty';
import { usePromptEngine } from './usePromptEngine';
import { usePressScale } from '../motionCue/usePressScale';

type Props = {
  entry: PromptEntry;
  speed: SpeedKey;
  size: SizeKey;
  onExit: () => void;
  onComplete: (info: { totalSeconds: number; words: number }) => void;
};

const VIEWPORT_HEIGHT = 380;

export const PromptStage: React.FC<Props> = ({ entry, speed, size, onExit, onComplete }) => {
  const insets = useSafeAreaInsets();
  const [textHeight, setTextHeight] = useState(0);
  const sizeCfg = sizeConfig[size];
  const speedCfg = speedConfig[speed];

  const words = useMemo(() => entry.text.split(/\s+/).filter(Boolean).length, [entry]);

  const scrollDistance = Math.max(0, textHeight - VIEWPORT_HEIGHT * 0.35);

  const engine = usePromptEngine({
    scrollDistance,
    totalWords: words,
    wpm: speedCfg.wpm,
    onDone: ({ totalSeconds }) => {
      onComplete({ totalSeconds, words });
    },
  });

  useEffect(() => {
    if (textHeight > 0 && engine.state === 'idle') {
      const t = setTimeout(() => engine.start(), 250);
      return () => clearTimeout(t);
    }
  }, [textHeight]); // eslint-disable-line

  const onLayoutText = (e: LayoutChangeEvent) => {
    setTextHeight(e.nativeEvent.layout.height);
  };

  const togglePlay = () => {
    if (engine.state === 'running') engine.pause();
    else engine.start();
  };

  const restart = () => engine.restart();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.head}>
        <View style={styles.tagWrap}>
          <Text style={styles.tagDot}>•</Text>
          <Text style={styles.tag}>{entry.category.toUpperCase()}</Text>
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {entry.title}
        </Text>
        <Pressable onPress={onExit} hitSlop={10} style={styles.closeBtn}>
          <X size={16} color={inkPalette.textPrimary} />
        </Pressable>
      </View>

      <View style={styles.viewport}>
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(5,7,10,0.95)', 'rgba(5,7,10,0)']}
          style={[styles.fade, styles.fadeTop]}
        />
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(5,7,10,0)', 'rgba(5,7,10,0.95)']}
          style={[styles.fade, styles.fadeBottom]}
        />
        <Animated.View
          onLayout={onLayoutText}
          style={[
            styles.scrollLane,
            {
              transform: [
                {
                  translateY: engine.offset.interpolate({
                    inputRange: [0, Math.max(1, scrollDistance)],
                    outputRange: [0, -scrollDistance],
                  }),
                },
              ],
            },
          ]}>
          {entry.text.split('\n').filter(Boolean).map((line, idx) => (
            <Text
              key={idx}
              style={[
                styles.line,
                { fontSize: sizeCfg.fontSize, lineHeight: sizeCfg.lineHeight },
              ]}>
              {line.trim()}
            </Text>
          ))}
        </Animated.View>
      </View>

      <View style={[styles.controls, { paddingBottom: insets.bottom + 16 }]}>
        <ControlPill onPress={restart} icon={<RotateCcw size={14} color={inkPalette.textPrimary} />} label="Restart" />
        <CenterPlay running={engine.state === 'running'} onPress={togglePlay} />
        <View style={styles.speedPill}>
          <Text style={styles.speedLabel}>{speedCfg.label}</Text>
          <Text style={styles.speedWpm}>{speedCfg.wpm} wpm</Text>
        </View>
      </View>
    </View>
  );
};

const ControlPill: React.FC<{ onPress: () => void; icon: React.ReactNode; label: string }> = ({
  onPress,
  icon,
  label,
}) => {
  const press = usePressScale(0.94);
  return (
    <Animated.View style={{ transform: [{ scale: press.scale }] }}>
      <Pressable onPress={onPress} onPressIn={press.press} onPressOut={press.release} style={styles.smallPill}>
        {icon}
        <Text style={styles.smallPillLabel}>  {label}</Text>
      </Pressable>
    </Animated.View>
  );
};

const CenterPlay: React.FC<{ running: boolean; onPress: () => void }> = ({ running, onPress }) => {
  const press = usePressScale(0.92);
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (running) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
          Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: true, easing: Easing.inOut(Easing.quad) }),
        ]),
      );
      loop.start();
      return () => loop.stop();
    }
  }, [running, pulse]);

  const haloScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] });
  const haloOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] });

  return (
    <Animated.View style={[{ transform: [{ scale: press.scale }] }, styles.playWrap]}>
      <Animated.View style={[styles.playHalo, { transform: [{ scale: haloScale }], opacity: haloOpacity }]} />
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={styles.playBtn}>
        <LinearGradient
          colors={['#A99CFF', '#7766F2']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {running ? <Pause size={22} color={'#0D0921'} /> : <Play size={22} color={'#0D0921'} />}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: inkSpacing.xxl,
    paddingBottom: 10,
  },
  tagWrap: { flexDirection: 'row', alignItems: 'center', marginRight: 8 },
  tagDot: { color: inkPalette.warn, marginRight: 4, fontSize: 14 },
  tag: { color: inkPalette.warn, fontSize: 10, fontWeight: '700', letterSpacing: 1.2 },
  title: { color: inkPalette.textPrimary, fontSize: 13, fontWeight: '600', flex: 1 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  viewport: {
    flex: 1,
    overflow: 'hidden',
    paddingHorizontal: inkSpacing.xxl,
    backgroundColor: inkPalette.base,
  },
  fade: { position: 'absolute', left: 0, right: 0, height: 64, zIndex: 5 },
  fadeTop: { top: 0 },
  fadeBottom: { bottom: 0 },
  scrollLane: { paddingVertical: VIEWPORT_HEIGHT * 0.35 },
  line: {
    color: inkPalette.textPrimary,
    fontWeight: '500',
    marginBottom: 14,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: inkSpacing.xxl,
    paddingTop: 14,
  },
  smallPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: inkRadius.pill,
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  smallPillLabel: { color: inkPalette.textPrimary, fontSize: 12, fontWeight: '700' },
  playWrap: { alignItems: 'center', justifyContent: 'center' },
  playHalo: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: inkPalette.promptAccent,
  },
  playBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: inkPalette.promptAccent,
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  speedPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: inkRadius.pill,
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
    alignItems: 'center',
  },
  speedLabel: { color: inkPalette.textPrimary, fontSize: 11, fontWeight: '700' },
  speedWpm: { color: inkPalette.textSecondary, fontSize: 10, marginTop: 1 },
});
