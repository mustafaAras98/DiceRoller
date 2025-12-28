import { Canvas, RadialGradient, Rect, vec } from '@shopify/react-native-skia';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface BackgroundProps {
  width: number;
  height: number;
  color: string | string[];
}

const RadialGradientBackground = React.memo(
  ({ width, height, color }: BackgroundProps) => {
    const isGradient = Array.isArray(color);

    if (width === 0 || height === 0) return null;

    if (isGradient) {
      return (
        <Canvas style={StyleSheet.absoluteFill}>
          <Rect x={0} y={0} width={width} height={height}>
            <RadialGradient
              c={vec(width / 2, height / 2)}
              r={Math.max(width, height) * 0.7}
              colors={color}
              positions={[0.1, 0.6, 1]}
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

export default React.memo(RadialGradientBackground);
