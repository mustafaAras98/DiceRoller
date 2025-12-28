import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';

interface BackgroundProps {
  width: number;
  height: number;
  color: string | string[];
}

const LinearGradientBackground = React.memo(
  ({ width, height, color }: BackgroundProps) => {
    const isGradient = Array.isArray(color);

    if (width === 0 || height === 0) return null;

    if (isGradient) {
      return (
        <Canvas style={StyleSheet.absoluteFill}>
          <Rect x={0} y={0} width={width} height={height}>
            <LinearGradient
              start={vec(0, 0)}
              end={vec(width, height)}
              colors={color as string[]}
            />
          </Rect>
        </Canvas>
      );
    }

    return (
      <View
        style={[StyleSheet.absoluteFill, { backgroundColor: color as string }]}
      />
    );
  },
);

export default React.memo(LinearGradientBackground);
