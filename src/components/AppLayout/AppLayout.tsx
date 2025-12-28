import React from 'react';
import { Dimensions, ImageBackground, StyleSheet, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import RadialGradientBackground from '../GradientBackground/RadialGradientBackground';

const { width: screenWidth, height: screenHeight } = Dimensions.get('screen');
const gradientColors = ['#cf6f10', '#6a1eb1', '#33075c'];

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <View style={StyleSheet.absoluteFill}>
      <RadialGradientBackground
        width={screenWidth}
        height={screenHeight}
        color={gradientColors}
      />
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

export default React.memo(AppLayout);
