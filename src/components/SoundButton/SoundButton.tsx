import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';

import { useAudio } from '@/src/context/AudioContext';
import { Ionicons } from '@expo/vector-icons';

import LinearGradientBackground from '../GradientBackground/LinearGradientBackground';

interface SoundButtonProps {
  isMenuOpen: boolean;
  parentSize: { width: number; height: number };
}

const SoundButton = ({ isMenuOpen, parentSize }: SoundButtonProps) => {
  const { isMuted, toggleMute } = useAudio();

  const [size, setSize] = useState({ width: 0, height: 0 });

  const onLayout = useCallback((e: any) => {
    const { width, height } = e.nativeEvent.layout;
    setSize((prev) =>
      prev.width === width && prev.height === height ? prev : { width, height },
    );
  }, []);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: isMenuOpen ? 0 : 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [isMenuOpen, scaleAnim]);

  const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

  const gradientColors = isMuted
    ? ['#2e080d', '#7d1f09']
    : ['#0d2e12', '#1f7d32'];

  return (
    <View
      onLayout={onLayout}
      className="w-1/6 aspect-square justify-center"
      style={{
        left: parentSize.width * 0.05,
        top: parentSize.height / 2 - size.height / 2,
      }}
    >
      <AnimatedPressable
        className="absolute w-full h-full self-center justify-center items-center overflow-hidden rounded-full"
        onPress={toggleMute}
        style={{
          transform: [{ scale: scaleAnim }],
        }}
      >
        <LinearGradientBackground
          width={size.width}
          height={size.height}
          color={gradientColors}
        />
        <Text>
          <Ionicons
            name={isMuted ? 'volume-mute' : 'volume-high'}
            size={24}
            color="white"
          />
        </Text>
      </AnimatedPressable>
    </View>
  );
};

export default React.memo(SoundButton);
