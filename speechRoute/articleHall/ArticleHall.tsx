import React, { useState } from 'react';
import {
  Animated,
  ImageBackground,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronRight, Clock, Share2 } from 'lucide-react-native';
import { inkPalette, inkRadius, inkSpacing } from '../themeInk/inkPalette';
import { SectionHeader } from '../commonGlass/SectionHeader';
import { articleFeed, ArticleEntry } from '../dataPort/articleFeed';
import { venueFeed } from '../dataPort/venueFeed';
import { useFadeRise } from '../motionCue/useFadeRise';
import { usePressScale } from '../motionCue/usePressScale';
import { useDeckPad } from '../spokenShell/useDeckPad';

const featuredImage = venueFeed.find((v) => v.id === 'rhetoric-3')?.image;

export const ArticleHall: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState<ArticleEntry | null>(null);
  const bottomPad = useDeckPad();

  if (open) {
    return <ArticleReader article={open} onBack={() => setOpen(null)} />;
  }

  const featured = articleFeed[0];
  const rest = articleFeed.slice(1);

  return (
    <View style={[styles.root, { paddingTop: insets.top + 6 }]}>
      <SectionHeader
        eyebrow="INSIGHTS"
        title="Oratory Blog"
        subtitle="Articles on rhetoric, diction & the spoken word"
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <FeaturedCard article={featured} onPress={() => setOpen(featured)} />
        <Text style={styles.sectionMore}>MORE ARTICLES</Text>
        {rest.map((a, i) => (
          <ArticleRow key={a.id} article={a} index={i} onPress={() => setOpen(a)} />
        ))}
      </ScrollView>
    </View>
  );
};

const FeaturedCard: React.FC<{ article: ArticleEntry; onPress: () => void }> = ({ article, onPress }) => {
  const motion = useFadeRise(article.id);
  const press = usePressScale(0.98);
  return (
    <Animated.View style={[motion, { transform: [...motion.transform, { scale: press.scale }] }]}>
      <Pressable onPress={onPress} onPressIn={press.press} onPressOut={press.release} style={styles.featured}>
        <ImageBackground source={featuredImage} style={styles.featuredImg} imageStyle={{ borderRadius: inkRadius.lg }}>
          <LinearGradient
            colors={['rgba(5,7,10,0.05)', 'rgba(5,7,10,0.9)']}
            style={[StyleSheet.absoluteFill, { borderRadius: inkRadius.lg }]}
          />
          <View style={styles.featuredTagWrap}>
            <Text style={styles.featuredTag}>FEATURED</Text>
          </View>
          <View style={styles.featuredCopy}>
            <Text style={styles.featuredCategory}>History</Text>
            <Text style={styles.featuredTitle} numberOfLines={3}>
              The Art of British Eloquence: A Journey Through History
            </Text>
            <View style={styles.featuredFoot}>
              <Clock size={11} color={inkPalette.textSecondary} />
              <Text style={styles.featuredFootText}> {article.readMinutes} min read</Text>
            </View>
          </View>
        </ImageBackground>
      </Pressable>
    </Animated.View>
  );
};

const ArticleRow: React.FC<{ article: ArticleEntry; index: number; onPress: () => void }> = ({
  article,
  index,
  onPress,
}) => {
  const motion = useFadeRise(article.id, { delay: index * 50 });
  const press = usePressScale(0.97);

  return (
    <Animated.View style={[motion, { transform: [...motion.transform, { scale: press.scale }] }]}>
      <Pressable
        onPress={onPress}
        onPressIn={press.press}
        onPressOut={press.release}
        style={styles.row}>
        <View style={styles.dotCol}>
          <View style={styles.dot} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTag}>{article.tag.toUpperCase()}</Text>
          <Text style={styles.rowTitle} numberOfLines={2}>
            {article.title}
          </Text>
          <Text style={styles.rowText} numberOfLines={2}>
            {article.text.split('\n')[0]}
          </Text>
          <View style={styles.rowFoot}>
            <Clock size={11} color={inkPalette.textSecondary} />
            <Text style={styles.rowFootText}> {article.readMinutes} min read</Text>
          </View>
        </View>
        <ChevronRight size={16} color={inkPalette.textSecondary} />
      </Pressable>
    </Animated.View>
  );
};

const ArticleReader: React.FC<{ article: ArticleEntry; onBack: () => void }> = ({ article, onBack }) => {
  const insets = useSafeAreaInsets();
  const motion = useFadeRise(article.id);
  const backBtn = usePressScale(0.9);
  const shareBtn = usePressScale(0.9);
  const ctaBtn = usePressScale();
  const bottomPad = useDeckPad();

  const doShare = async () => {
    try {
      await Share.share({ message: `${article.title}\n\n${article.text}` });
    } catch {}
  };

  return (
    <View style={styles.root}>
      <View style={[styles.readerHeader, { paddingTop: insets.top + 10 }]}>
        <Animated.View style={{ transform: [{ scale: backBtn.scale }] }}>
          <Pressable onPress={onBack} onPressIn={backBtn.press} onPressOut={backBtn.release} style={styles.readerCircle}>
            <ArrowLeft size={18} color={inkPalette.textPrimary} />
          </Pressable>
        </Animated.View>
        <Animated.View style={{ transform: [{ scale: shareBtn.scale }] }}>
          <Pressable onPress={doShare} onPressIn={shareBtn.press} onPressOut={shareBtn.release} style={styles.readerCircle}>
            <Share2 size={16} color={inkPalette.textPrimary} />
          </Pressable>
        </Animated.View>
      </View>

      <Animated.ScrollView
        style={motion}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        showsVerticalScrollIndicator={false}>
        <View style={styles.readerHero}>
          <LinearGradient
            colors={['#08120E', '#05070A']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.readerTagWrap}>
            <Text style={styles.readerTag}>{article.tag}</Text>
          </View>
          <Text style={styles.readerTitle}>{article.title}</Text>
          <View style={styles.readerFoot}>
            <Clock size={11} color={inkPalette.textSecondary} />
            <Text style={styles.readerFootText}> {article.readMinutes} min read</Text>
          </View>
        </View>

        <View style={styles.readerBody}>
          {article.text.split('\n').filter(Boolean).map((para, idx) => (
            <Text key={idx} style={styles.readerPara}>
              {para.trim()}
            </Text>
          ))}
        </View>

        <Animated.View style={[{ transform: [{ scale: ctaBtn.scale }] }, styles.shareCta]}>
          <Pressable onPress={doShare} onPressIn={ctaBtn.press} onPressOut={ctaBtn.release} style={styles.shareCtaPress}>
            <Share2 size={16} color={inkPalette.textPrimary} />
            <Text style={styles.shareCtaText}>  Share this article</Text>
          </Pressable>
        </Animated.View>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: inkPalette.base },
  sectionMore: {
    color: inkPalette.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginHorizontal: inkSpacing.xxl,
    marginTop: 6,
    marginBottom: 10,
  },
  featured: {
    marginHorizontal: inkSpacing.xxl,
    marginBottom: inkSpacing.lg,
    borderRadius: inkRadius.lg,
    overflow: 'hidden',
    backgroundColor: inkPalette.surface,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  featuredImg: { height: 220, justifyContent: 'flex-end' },
  featuredTagWrap: {
    position: 'absolute',
    left: 14,
    top: 14,
    backgroundColor: inkPalette.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: inkRadius.pill,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
  },
  featuredTag: { color: inkPalette.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  featuredCopy: { padding: 16 },
  featuredCategory: { color: inkPalette.accent, fontSize: 11, fontWeight: '700', letterSpacing: 1.2 },
  featuredTitle: { color: inkPalette.textPrimary, fontSize: 20, fontWeight: '700', marginTop: 6, letterSpacing: -0.3 },
  featuredFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  featuredFootText: { color: inkPalette.textSecondary, fontSize: 12 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: inkSpacing.xxl,
    marginBottom: inkSpacing.md,
    padding: 14,
    backgroundColor: inkPalette.surface,
    borderRadius: inkRadius.lg,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  dotCol: { width: 18, alignItems: 'center', marginRight: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: inkPalette.accent },
  rowTag: { color: inkPalette.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  rowTitle: { color: inkPalette.textPrimary, fontSize: 15, fontWeight: '700', marginTop: 4 },
  rowText: { color: inkPalette.textSecondary, fontSize: 12, marginTop: 4, lineHeight: 18 },
  rowFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  rowFootText: { color: inkPalette.textSecondary, fontSize: 11 },
  readerHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 5,
    paddingHorizontal: inkSpacing.xxl,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  readerCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(8,12,16,0.7)',
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  readerHero: {
    paddingHorizontal: inkSpacing.xxl,
    paddingTop: 110,
    paddingBottom: 24,
    borderBottomColor: inkPalette.border,
    borderBottomWidth: 1,
  },
  readerTagWrap: {
    alignSelf: 'flex-start',
    backgroundColor: inkPalette.accentSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: inkRadius.pill,
    borderColor: inkPalette.accentLine,
    borderWidth: 1,
    marginBottom: 12,
  },
  readerTag: { color: inkPalette.accent, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  readerTitle: { color: inkPalette.textPrimary, fontSize: 26, fontWeight: '700', letterSpacing: -0.4 },
  readerFoot: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  readerFootText: { color: inkPalette.textSecondary, fontSize: 12 },
  readerBody: { paddingHorizontal: inkSpacing.xxl, paddingTop: 18 },
  readerPara: {
    color: inkPalette.textSecondary,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 14,
  },
  shareCta: {
    marginHorizontal: inkSpacing.xxl,
    marginTop: 8,
    borderRadius: inkRadius.md,
    overflow: 'hidden',
    backgroundColor: inkPalette.surfaceHigh,
    borderColor: inkPalette.border,
    borderWidth: 1,
  },
  shareCtaPress: {
    flexDirection: 'row',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareCtaText: { color: inkPalette.textPrimary, fontSize: 14, fontWeight: '700' },
});
