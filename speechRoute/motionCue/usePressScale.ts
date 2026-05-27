import { useRef } from 'react';
import { Animated, Easing } from 'react-native';

export const usePressScale = (min = 0.96) => {
  const scale = useRef(new Animated.Value(1)).current;

  const press = () => {
    Animated.timing(scale, {
      toValue: min,
      duration: 90,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  const release = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      tension: 90,
      useNativeDriver: true,
    }).start();
  };

  return { scale, press, release };
};
