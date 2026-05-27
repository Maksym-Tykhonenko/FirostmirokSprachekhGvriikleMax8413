import React, { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  FlatList,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AudioLines,
  Crown,
  Landmark,
  Share2,
  Shuffle,
  Sparkles,
} from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { ChipRail } from '../commonGlass/ChipRail';
import { factFeed, factCategories, FactEntry } from '../dataPort/factFeed';
import { usePressScale } from '../motionCue/usePressScale';
import { useFadeRise } from '../motionCue/useFadeRise';
import { useDeckPad } from '../spokenShell/useDeckPad';

type CatKey = 'All' | 'Voices' | 'Legends' | 'History';

const catIcon = (key: CatKey) => {
  switch (key) {
    case 'Voices':
      return <AudioLines size={14} color={inkPalette.accent} />;
    case 'Legends':
      return <Crown size={14} color={inkPalette.accent} />;
    case 'History':
      return <Landmark size={14} color={inkPalette.accent} />;
    default:
      return <Sparkles size={14} color={inkPalette.accent} />;
  }
};

export const FactSpark: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState<CatKey>('All');
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const listRef = useRef<FlatList<FactEntry>>(null);
  const motion = useFadeRise(`${active}-${highlightId}`);
  const randBtn = usePressScale();
  const bottomPad = useDeckPad();

  const list = useMemo(() => {
    return active === 'All' ? factFeed : factFeed.filter((f) => f.category === active);
  }, [active]);

  const randomize = () => {
    const pool = factFeed;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActive(pick.category);
    setHighlightId(pick.id);
    setTimeout(() => {
      const idx = factFeed
        .filter((f) => f.category === pick.category)
        .findIndex((f) => f.id === pick.id);
      listRef.current?.scrollToIndex({ index: Math.max(0, idx), animated: true, viewPosition: 0.2 });
    }, 240);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top + 6 }]}>
      <SectionHeader
        eyebrow="DISCOVER"
        title="Fun Facts"
        subtitle="Fascinating facts about British oratory"
        right={
          <Animated.View style={{ transform: [{ scale: randBtn.scale }] }}>
            <Pressable
              onPress={randomize}
              onPressIn={randBtn.press}
              onPressOut={randBtn.release}
              style={styles.randomBtn}>
              <Shuffle size={14} color={inkPalette.accent} />
              <Text style={styles.randomLabel}>  Random</Text>
            </Pressable>
          </Animated.View>
        }
      />
      <ChipRail
        items={factCategories.map((c) => ({
          key: c.key,
          label: c.label,
          icon: catIcon(c.key as CatKey),
        }))}
        active={active}
        onSelect={(k) => {
          setActive(k as CatKey);
          setHighlightId(null);
        }}
      />
      <Text style={styles.count}>{list.length} facts</Text>
      <Animated.View style={[{ flex: 1 }, motion]}>
        <FlatList
          ref={listRef}
          data={list}
          keyExtractor={(it) => it.id}
          contentContainerStyle={{ paddingHorizontal: inkSpacing.xxl, paddingBottom: bottomPad }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <FactCard fact={item} index={index} highlighted={item.id === highlightId} />
          )}
          onScrollToIndexFailed={() => {}}
        />
      </Animated.View>
    </View>
  );
};

const FactCard: React.FC<{ fact: FactEntry; index: number; highlighted: boolean }> = ({
  fact,
  index,
  highlighted,
}) => {
  const motion = useFadeRise(fact.id, { delay: index * 40 });
  const glow = useRef(new Animated.Value(0)).current;
  const shareBtn = usePressScale(0.9);

  React.useEffect(() => {
    if (highlighted) {
      glow.setValue(0);
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 380, useNativeDriver: false, easing: Easing.out(Easing.cubic) }),
        Animated.delay(900),
        Animated.timing(glow, { toValue: 0, duration: 700, useNativeDriver: false, easing: Easing.in(Easing.cubic) }),
      ]).start();
    }
  }, [highlighted, glow]);

  const doShare = async () => {
    try {
      await Share.share({ message: `${fact.title}\n\n${fact.text}` });
    } catch {}
  };

  const borderColor = glow.interpolate({
    inputRange: [0, 1],
    outputRange: [inkPalette.border, inkPalette.accent],
  });

  const bg = glow.interpolate({
    inputRange: [0, 1],
    outputRange: [inkPalette.surface, 'rgba(34, 211, 140, 0.08)'],
  });

  return (
    <Animated.View style={[styles.cardOuter, motion]}>
      <Animated.View
        style={[
          styles.card,
          { backgroundColor: bg as any, borderColor: borderColor as any },
        ]}>
        <View style={styles.cardHead}>
          <View style={styles.dotIcon}>
            <AudioLines size={11} color={inkPalette.accent} />
          </View>
          <View style={styles.cardTagWrap}>
            <Text style={styles.cardTag}>{fact.category.toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }} />
          <Animated.View style={{ transform: [{ scale: shareBtn.scale }] }}>
            <Pressable onPress={doShare} onPressIn={shareBtn.press} onPressOut={shareBtn.release} style={styles.shareBtn}>
              <Share2 size={12} color={inkPalette.textSecondary} />
            </Pressable>
          </Animated.View>
        </View>
        <Text style={styles.cardTitle}>{fact.title}</Text>
        <Text style={styles.cardText}>{fact.text}</Text>
        {highlighted ? (
          <View style={styles.highlightBar}>
            <LinearGradient
              colors={['rgba(34,211,140,0.4)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </View>
        ) : null}
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  randomBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: inkRadius.pill,
    backgroundColor: inkPalette.accentSoft,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
  },
  randomLabel: { color: inkPalette.accent, fontSize: 12, fontWeight: '700' },
  count: {
    color: inkPalette.textSecondary,
    paddingHorizontal: inkSpacing.xxl,
    paddingTop: 4,
    paddingBottom: 8,
    fontSize: 12,
    letterSpacing: 0.4,
  },
  cardOuter: {
    marginBottom: 12,
    borderRadius: inkRadius.lg,
  },
  card: {
    borderRadius: inkRadius.lg,
    padding: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  dotIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: inkPalette.accentSoft,
    marginRight: 8,
  },
  cardTagWrap: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: inkRadius.pill,
    borderWidth: 1,
    borderColor: inkPalette.accentLine,
    backgroundColor: inkPalette.accentSoft,
  },
  cardTag: { color: inkPalette.accent, fontSize: 9, fontWeight: '700', letterSpacing: 1.1 },
  shareBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: inkPalette.border,
    backgroundColor: inkPalette.surfaceHigh,
  },
  cardTitle: { color: inkPalette.textPrimary, fontSize: 14, fontWeight: '700', marginBottom: 4 },
  cardText: { color: inkPalette.textSecondary, fontSize: 13, lineHeight: 19 },
  highlightBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: inkPalette.accent,
  },
});
