import React from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, BookOpen, ChevronRight, Drama, MicVocal } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { PromptCategory as Cat, promptCategoryMeta, promptByCategory } from '../dataPort/promptFeed';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';
import { useDeckPad } from '../spokenShell/useDeckPad';

type Props = {
  onBack: () => void;
  onSelect: (cat: Cat) => void;
};

const catIcon = (cat: Cat) => {
  switch (cat) {
    case 'Acting':
      return <Drama size={18} color={'#F0C36D'} />;
    case 'Debate':
      return <MicVocal size={18} color={'#7DD3FC'} />;
    case 'Pronounce':
      return <BookOpen size={18} color={'#F2A65A'} />;
  }
};

const catTone: Record<Cat, { bg: string; border: string }> = {
  Acting: { bg: 'rgba(240, 195, 109, 0.12)', border: 'rgba(240, 195, 109, 0.4)' },
  Debate: { bg: 'rgba(125, 211, 252, 0.12)', border: 'rgba(125, 211, 252, 0.4)' },
  Pronounce: { bg: 'rgba(242, 166, 90, 0.12)', border: 'rgba(242, 166, 90, 0.4)' },
};

export const PromptCategory: React.FC<Props> = ({ onBack, onSelect }) => {
  const insets = useSafeAreaInsets();
  const motion = useFadeRise('prompt-cat');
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
          <Text style={styles.eyebrow}>STEP 1 OF 2</Text>
          <Text style={styles.title}>Choose Category</Text>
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
          {(['Acting', 'Debate', 'Pronounce'] as Cat[]).map((cat, idx) => (
            <CategoryRow
              key={cat}
              cat={cat}
              count={promptByCategory(cat).length}
              onPress={() => onSelect(cat)}
              index={idx}
            />
          ))}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const CategoryRow: React.FC<{ cat: Cat; count: number; onPress: () => void; index: number }> = ({
  cat,
  count,
  onPress,
  index,
}) => {
  const motion = useFadeRise(cat, { delay: index * 80 });
  const press = usePressScale(0.97);
  const tone = catTone[cat];

  return (
    <Animated.View style={[motion, { transform: [...motion.transform, { scale: press.scale }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={[styles.row, { borderColor: tone.border }]}>
        <View style={[styles.rowIcon, { backgroundColor: tone.bg, borderColor: tone.border }]}>
          {catIcon(cat)}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle}>{promptCategoryMeta[cat].label}</Text>
          <Text style={styles.rowBlurb}>{promptCategoryMeta[cat].blurb}</Text>
          <View style={styles.rowFoot}>
            <View style={styles.dot} />
            <Text style={styles.rowCount}>{count} texts available</Text>
          </View>
        </View>
        <ChevronRight size={16} color={inkPalette.textSecondary} />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  head: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: inkSpacing.xxl, paddingBottom: 12 },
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: inkRadius.lg,
    backgroundColor: inkPalette.surface,
    borderWidth: 1,
    marginBottom: 12,
  },
  rowIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginRight: 14,
  },
  rowTitle: { color: inkPalette.textPrimary, fontSize: 16, fontWeight: '700' },
  rowBlurb: { color: inkPalette.textSecondary, fontSize: 12, marginTop: 4 },
  rowFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: inkPalette.accent, marginRight: 6 },
  rowCount: { color: inkPalette.accent, fontSize: 11, fontWeight: '600' },
});
