import { useEffect, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';

export type EngineState = 'idle' | 'running' | 'paused' | 'done';

type Args = {
  /** total scroll distance in points */
  scrollDistance: number;
  /** speed in wpm — total words / duration_minutes */
  totalWords: number;
  /** target wpm */
  wpm: number;
  onDone: (info: { totalSeconds: number }) => void;
};

export const usePromptEngine = ({ scrollDistance, totalWords, wpm, onDone }: Args) => {
  const offset = useRef(new Animated.Value(0)).current;
  const [state, setState] = useState<EngineState>('idle');
  const startedAtRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const animRef = useRef<Animated.CompositeAnimation | null>(null);

  const totalMs = (totalWords / Math.max(40, wpm)) * 60 * 1000;

  const start = () => {
    if (scrollDistance <= 0 || totalMs <= 0) return;
    const remainingMs = totalMs - elapsedRef.current;
    if (remainingMs <= 0) return;
    startedAtRef.current = Date.now();
    setState('running');
    animRef.current = Animated.timing(offset, {
      toValue: scrollDistance,
      duration: remainingMs,
      easing: Easing.linear,
      useNativeDriver: true,
    });
    animRef.current.start(({ finished }) => {
      if (finished) {
        const total = Math.round((elapsedRef.current + remainingMs) / 1000);
        elapsedRef.current = total * 1000;
        setState('done');
        onDone({ totalSeconds: total });
      }
    });
  };

  const pause = () => {
    if (state !== 'running') return;
    if (animRef.current) animRef.current.stop();
    if (startedAtRef.current != null) {
      elapsedRef.current += Date.now() - startedAtRef.current;
      startedAtRef.current = null;
    }
    setState('paused');
  };

  const restart = () => {
    if (animRef.current) animRef.current.stop();
    offset.setValue(0);
    elapsedRef.current = 0;
    startedAtRef.current = null;
    setState('idle');
  };

  useEffect(() => {
    return () => {
      if (animRef.current) animRef.current.stop();
    };
  }, []);

  return { state, offset, start, pause, restart };
};
