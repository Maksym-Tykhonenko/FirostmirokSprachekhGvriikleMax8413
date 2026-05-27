import React, { useRef, useState } from 'react';
import {
  Animated,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowRight } from 'lucide-react-native';
import { inkPalette } from '../themeInk/inkPalette';
import { welcomeFeed } from '../dataPort/welcomeFeed';
import { usePressScale } from '../motionCue/usePressScale';

type Props = { onDone: () => void };

export const WelcomeFrames: React.FC<Props> = ({ onDone }) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [page, setPage] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollX.setValue(e.nativeEvent.contentOffset.x);
    const next = Math.round(e.nativeEvent.contentOffset.x / width);
    if (next !== page) setPage(next);
  };

  const goNext = () => {
    if (page >= welcomeFeed.length - 1) {
      onDone();
      return;
    }
    scrollRef.current?.scrollTo({ x: (page + 1) * width, animated: true });
  };

  const onSkip = () => onDone();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={'#000'} />
      <Animated.ScrollView
        ref={scrollRef as any}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="start"
        disableIntervalMomentum
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
          listener: handleScroll,
        })}
        scrollEventThrottle={16}>
        {welcomeFeed.map((slide, idx) => {
          const inputRange = [(idx - 1) * width, idx * width, (idx + 1) * width];
          const titleY = scrollX.interpolate({ inputRange, outputRange: [40, 0, -40], extrapolate: 'clamp' });
          const titleOpacity = scrollX.interpolate({ inputRange, outputRange: [0, 1, 0], extrapolate: 'clamp' });
          const imageScale = scrollX.interpolate({ inputRange, outputRange: [1.08, 1, 1.08], extrapolate: 'clamp' });
          const imageX = scrollX.interpolate({
            inputRange,
            outputRange: [width * 0.08, 0, -width * 0.08],
            extrapolate: 'clamp',
          });
          return (
            <View key={idx} style={[styles.slide, { width }]}>
              <View style={styles.bgClip}>
                <Animated.View
                  style={[
                    StyleSheet.absoluteFill,
                    { transform: [{ translateX: imageX }, { scale: imageScale }] },
                  ]}>
                  <Image source={slide.background} style={styles.bg} />
                </Animated.View>
                <LinearGradient
                  colors={['rgba(0,0,0,0.35)', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0.95)']}
                  style={StyleSheet.absoluteFill}
                  locations={[0, 0.55, 1]}
                />
              </View>
              <Animated.View
                style={[
                  styles.copy,
                  {
                    paddingBottom: insets.bottom + 130,
                    opacity: titleOpacity,
                    transform: [{ translateY: titleY }],
                  },
                ]}>
                <Text style={styles.eyebrow}>{slide.tag}</Text>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.body}>{slide.text}</Text>
              </Animated.View>
            </View>
          );
        })}
      </Animated.ScrollView>

      <View
        pointerEvents="box-none"
        style={[styles.topRow, { paddingTop: insets.top + 12, paddingHorizontal: Math.max(22, insets.left + 22) }]}>
        <View />
        {page < welcomeFeed.length - 1 ? (
          <Pressable onPress={onSkip} hitSlop={12}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        ) : (
          <View />
        )}
      </View>

      <View style={[styles.dots, { bottom: insets.bottom + 80 }]} pointerEvents="none">
        {welcomeFeed.map((_, i) => {
          const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
          const dotWidth = scrollX.interpolate({ inputRange, outputRange: [8, 26, 8], extrapolate: 'clamp' });
          const dotOpacity = scrollX.interpolate({ inputRange, outputRange: [0.35, 1, 0.35], extrapolate: 'clamp' });
          return <Animated.View key={i} style={[styles.dot, { width: dotWidth, opacity: dotOpacity }]} />;
        })}
      </View>

      <View
        style={[
          styles.cta,
          { bottom: insets.bottom + 22, right: Math.max(22, insets.right + 22) },
        ]}>
        <CtaBtn label={page === welcomeFeed.length - 1 ? 'Get Started' : ''} onPress={goNext} final={page === welcomeFeed.length - 1} />
      </View>
    </View>
  );
};

const CtaBtn: React.FC<{ label: string; onPress: () => void; final: boolean }> = ({ label, onPress, final }) => {
  const { scale, press, release } = usePressScale();
  return (
    <Animated.View style={[styles.ctaShell, { transform: [{ scale }] }]}>
      <Pressable onPress={onPress} onPressIn={press} onPressOut={release} style={styles.ctaPress}>
        <LinearGradient
          colors={['#28E099', '#10A56C']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {final ? <Text style={styles.ctaText}>{label}</Text> : <ArrowRight size={22} color={'#04130C'} />}
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#000' },
  slide: { height: '100%', overflow: 'hidden' },
  bgClip: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  bg: { width: '100%', height: '100%', resizeMode: 'cover' },
  topRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skip: { color: inkPalette.textPrimary, fontSize: 14, fontWeight: '600', opacity: 0.85 },
  copy: { position: 'absolute', left: 24, right: 24, bottom: 0 },
  eyebrow: {
    color: inkPalette.accent,
    fontSize: 11,
    letterSpacing: 1.4,
    fontWeight: '700',
    marginBottom: 10,
  },
  title: { color: inkPalette.textPrimary, fontSize: 30, fontWeight: '700', letterSpacing: -0.5 },
  body: { color: 'rgba(244,247,248,0.78)', marginTop: 12, fontSize: 15, lineHeight: 22 },
  dots: { position: 'absolute', left: 0, right: 0, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  dot: { height: 6, marginHorizontal: 4, borderRadius: 3, backgroundColor: inkPalette.accent },
  cta: { position: 'absolute' },
  ctaShell: {
    borderRadius: 32,
    overflow: 'hidden',
    shadowColor: '#28E099',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
  },
  ctaPress: {
    height: 60,
    minWidth: 60,
    paddingHorizontal: 22,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  ctaText: { color: '#04130C', fontWeight: '700', fontSize: 15, letterSpacing: 0.2 },
});
