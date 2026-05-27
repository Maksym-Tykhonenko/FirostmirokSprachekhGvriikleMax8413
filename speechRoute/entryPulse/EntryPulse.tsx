import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StatusBar, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Mic } from 'lucide-react-native';
import { inkPalette } from '../themeInk/inkPalette';

type Props = {
  onFinish: () => void;
  duration?: number;
};

export const EntryPulse: React.FC<Props> = ({ onFinish, duration = 10000 }) => {
  const progress = useRef(new Animated.Value(0)).current;
  const haloOne = useRef(new Animated.Value(0)).current;
  const haloTwo = useRef(new Animated.Value(0)).current;
  const haloThree = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const wave = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 540,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    Animated.timing(progress, {
      toValue: 1,
      duration,
      easing: Easing.bezier(0.45, 0, 0.25, 1),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        Animated.timing(fade, {
          toValue: 0,
          duration: 320,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }).start();
      }
    });

    const loopHalo = (val: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(val, {
            toValue: 1,
            duration: 1800,
            easing: Easing.bezier(0.4, 0, 0.4, 1),
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      );

    const halos = Animated.parallel([loopHalo(haloOne, 0), loopHalo(haloTwo, 600), loopHalo(haloThree, 1200)]);
    halos.start();

    const waveLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(wave, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
        Animated.timing(wave, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      ]),
    );
    waveLoop.start();

    return () => {
      halos.stop();
      waveLoop.stop();
    };
  }, [duration, onFinish, progress, haloOne, haloTwo, haloThree, fade, wave]);

  const haloStyle = (val: Animated.Value) => ({
    opacity: val.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
    transform: [
      {
        scale: val.interpolate({ inputRange: [0, 1], outputRange: [0.7, 2.4] }),
      },
    ],
  });

  const widthInterp = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={inkPalette.base} />
      <LinearGradient
        colors={['#08120E', '#05070A', '#000000']}
        style={StyleSheet.absoluteFill}
      />
      <Animated.View style={[styles.center, { opacity: fade }]}>
        <View style={styles.haloStage}>
          <Animated.View style={[styles.halo, haloStyle(haloOne)]} />
          <Animated.View style={[styles.halo, haloStyle(haloTwo)]} />
          <Animated.View style={[styles.halo, haloStyle(haloThree)]} />
          <View style={styles.micBadge}>
            <LinearGradient
              colors={['#28E099', '#10A56C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            <Mic size={36} color={'#04130C'} />
          </View>
        </View>

        <Text style={styles.title}>Grosmere Public Speaking</Text>
        <Text style={styles.subtitle}>British oratory · venues · practice</Text>

        <View style={styles.waveRow}>
          {[0.4, 0.8, 1, 0.6, 0.9, 0.5].map((h, i) => (
            <Animated.View
              key={i}
              style={[
                styles.waveBar,
                {
                  height: wave.interpolate({
                    inputRange: [0, 1],
                    outputRange: [8 + h * 6, 22 + h * 28],
                  }),
                  opacity: wave.interpolate({ inputRange: [0, 1], outputRange: [0.45, 1] }),
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: widthInterp }]}>
            <LinearGradient
              colors={['#28E099', '#10A56C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </View>

        <Text style={styles.tip}>Warming up the stage…</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center', paddingHorizontal: 32 },
  haloStage: { width: 200, height: 200, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  halo: {
    position: 'absolute',
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 1,
    borderColor: 'rgba(34, 211, 140, 0.45)',
    backgroundColor: 'rgba(34, 211, 140, 0.05)',
  },
  micBadge: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#28E099',
    shadowOpacity: 0.6,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 0 },
  },
  title: { color: inkPalette.textPrimary, fontSize: 22, fontWeight: '700', letterSpacing: -0.2 },
  subtitle: { color: inkPalette.textSecondary, marginTop: 6, fontSize: 13, letterSpacing: 0.4 },
  waveRow: { marginTop: 26, flexDirection: 'row', alignItems: 'center', height: 50, gap: 8 },
  waveBar: { width: 4, borderRadius: 2, backgroundColor: inkPalette.accent },
  progressTrack: {
    marginTop: 28,
    width: 220,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  progressFill: { height: '100%', borderRadius: 2, overflow: 'hidden' },
  tip: { color: inkPalette.textMuted, marginTop: 14, fontSize: 12, letterSpacing: 0.4 },
});
