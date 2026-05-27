import { useSafeAreaInsets } from 'react-native-safe-area-context';

/**
 * Internal height of BottomDeck above the safe-area inset:
 * paddingTop 10 + icon row 28 + label 15 + spacing ~14 + dot 4 + border 1 ≈ 72
 */
const DECK_INNER = 72;

/** Extra breathing room so the last card never hugs the deck. */
const BREATHING = 20;

export const useDeckPad = (extra: number = 0) => {
  const insets = useSafeAreaInsets();
  return DECK_INNER + Math.max(insets.bottom, 10) + BREATHING + extra;
};
