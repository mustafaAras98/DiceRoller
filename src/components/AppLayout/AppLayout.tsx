import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  RadialGradient,
  Rect,
  Canvas as SkiaCanvas,
  vec,
} from '@shopify/react-native-skia';

const { width: screenWidth, height: screenHeight } = Dimensions.get('screen');

type AppLayoutProps = {
  children: React.ReactNode;
};

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <View style={StyleSheet.absoluteFill}>
      <SkiaCanvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={screenWidth} height={screenHeight}>
          <RadialGradient
            c={vec(screenWidth / 2, screenHeight / 2)}
            r={Math.max(screenWidth, screenHeight) * 0.7}
            colors={['#cf6f10', '#6a1eb1', '#33075c']}
            positions={[0.1, 0.6, 1]}
          />
        </Rect>
      </SkiaCanvas>
      <ImageBackground
        source={require('../../assets/Background.png')}
        resizeMode="cover"
        style={StyleSheet.absoluteFill}
        imageStyle={{ opacity: 0.7 }}
      ></ImageBackground>
      <SafeAreaView className="flex-1">{children}</SafeAreaView>
    </View>
  );
};

export default AppLayout;
