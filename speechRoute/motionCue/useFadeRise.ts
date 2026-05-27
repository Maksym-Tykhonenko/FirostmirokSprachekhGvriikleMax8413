import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

export const useFadeRise = (depKey?: string | number, options?: { delay?: number; rise?: number; duration?: number }) => {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(options?.rise ?? 18)).current;

  useEffect(() => {
    fade.setValue(0);
    rise.setValue(options?.rise ?? 18);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: options?.duration ?? 420,
        delay: options?.delay ?? 0,
        easing: Easing.bezier(0.2, 0.7, 0.25, 1),
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: options?.duration ?? 420,
        delay: options?.delay ?? 0,
        easing: Easing.bezier(0.2, 0.7, 0.25, 1),
        useNativeDriver: true,
      }),
    ]).start();
  }, [depKey, fade, rise, options?.delay, options?.duration, options?.rise]);

  return {
    opacity: fade,
    transform: [{ translateY: rise }],
  };
};
