import React, { useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import Svg, { Defs, G, LinearGradient, Path, Stop, Text as SvgText } from 'react-native-svg';
import { inkPalette } from '../themeInk/inkPalette';

const UK_PATH =
  'M150 30 C120 50 95 90 92 140 C90 180 60 210 70 260 C82 310 95 360 130 400 C150 440 175 480 200 520 C220 555 250 580 285 600 C320 615 350 605 360 575 C370 540 345 510 335 480 C325 450 340 420 360 390 C385 360 405 330 400 290 C395 250 370 220 350 195 C340 175 345 150 335 130 C320 100 290 80 260 70 C220 60 190 50 170 35 Z';
const THAMES =
  'M120 470 C170 460 220 470 260 480 C300 490 340 490 380 470';

const SVG_W = 480;
const SVG_H = 640;

const LAT_MIN = 50.0;
const LAT_MAX = 55.8;
const LNG_MIN = -3.5;
const LNG_MAX = 1.2;

export type ProjectFn = (lat: number, lng: number) => { x: number; y: number };

type Props = {
  children: (project: ProjectFn) => React.ReactNode;
};

export const AtlasCanvas: React.FC<Props> = ({ children }) => {
  const [size, setSize] = useState({ w: 0, h: 0 });

  const onLayout = (e: LayoutChangeEvent) => {
    setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  };

  // SVG with viewBox uses xMidYMid meet — work out the actual rendered scale.
  const scale = size.w && size.h ? Math.min(size.w / SVG_W, size.h / SVG_H) : 0;
  const dispW = SVG_W * scale;
  const dispH = SVG_H * scale;
  const offsetX = (size.w - dispW) / 2;
  const offsetY = (size.h - dispH) / 2;

  const project: ProjectFn = (lat, lng) => {
    if (!scale) return { x: -9999, y: -9999 };
    const svgX = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * SVG_W;
    const svgY = (1 - (lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * SVG_H;
    return { x: offsetX + svgX * scale, y: offsetY + svgY * scale };
  };

  return (
    <View style={styles.root} onLayout={onLayout}>
      <Svg width={size.w} height={size.h} viewBox={`0 0 ${SVG_W} ${SVG_H}`} preserveAspectRatio="xMidYMid meet">
        <Defs>
          <LinearGradient id="islandFill" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#0F1B17" stopOpacity="1" />
            <Stop offset="1" stopColor="#08120E" stopOpacity="1" />
          </LinearGradient>
          <LinearGradient id="islandStroke" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#22D38C" stopOpacity="0.7" />
            <Stop offset="1" stopColor="#117E55" stopOpacity="0.3" />
          </LinearGradient>
        </Defs>
        <G>
          {Array.from({ length: 8 }).map((_, i) => (
            <Path
              key={`grid-h-${i}`}
              d={`M0 ${80 * (i + 1)} L${SVG_W} ${80 * (i + 1)}`}
              stroke={'rgba(34,211,140,0.05)'}
              strokeWidth={0.6}
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <Path
              key={`grid-v-${i}`}
              d={`M${80 * (i + 1)} 0 L${80 * (i + 1)} ${SVG_H}`}
              stroke={'rgba(34,211,140,0.05)'}
              strokeWidth={0.6}
            />
          ))}
          <Path d={UK_PATH} fill="url(#islandFill)" stroke="url(#islandStroke)" strokeWidth={1.6} />
          <Path d={THAMES} stroke="#3B6BE6" strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.6} />
          <SvgText x={250} y={500} fill="rgba(244,247,248,0.5)" fontSize={11} fontWeight="600">
            River Thames
          </SvgText>
          <SvgText x={300} y={460} fill="rgba(244,247,248,0.45)" fontSize={11} fontWeight="700">
            LONDON
          </SvgText>
          <SvgText x={210} y={300} fill="rgba(244,247,248,0.3)" fontSize={10} fontWeight="600">
            OXFORD
          </SvgText>
        </G>
      </Svg>
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        {children(project)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: inkPalette.base,
    overflow: 'hidden',
  },
});
