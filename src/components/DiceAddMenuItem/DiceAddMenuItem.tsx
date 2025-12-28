import React, { useEffect, useMemo } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { diceAddMenuItems, diceImages } from '@/src/constants/dice.constants';

interface DiceAddMenuItemProps {
  item: (typeof diceAddMenuItems)[number];
  isOpen: boolean;
  onPress: () => void;
  menuHeight: number;
  itemSize: number;
}

const animationConfig = {
  duration: 200,
  springDamping: 20,
  springStiffness: 90,
};

const DiceAddMenuItem = ({
  item,
  isOpen,
  onPress,
  menuHeight,
  itemSize,
}: DiceAddMenuItemProps) => {
  const itemProgress = useSharedValue(0);
  const isCustomButton = item.type === 'Custom';

  useEffect(() => {
    if (isOpen) {
      itemProgress.value = withSpring(1, {
        damping: animationConfig.springDamping,
        stiffness: animationConfig.springStiffness,
      });
    } else {
      itemProgress.value = withTiming(0, {
        duration: animationConfig.duration,
      });
    }
  }, [isOpen]);

  const itemAnimatedStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      itemProgress.value,
      [0, 1],
      [20, 0],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      itemProgress.value,
      [0, 1],
      [0.8, 1],
      Extrapolation.CLAMP,
    );

    const opacity = interpolate(
      itemProgress.value,
      [0, 0.5, 1],
      [0, 0.7, 1],
      Extrapolation.CLAMP,
    );

    return {
      transform: [{ translateY }, { scale }],
      opacity,
    };
  });

  const imageSource = useMemo(() => {
    return !isCustomButton
      ? diceImages[item.type as keyof typeof diceImages]
      : null;
  }, [isCustomButton, item.type]);

  return (
    <Animated.View style={[itemAnimatedStyle]}>
      <Pressable
        className="rounded-2xl justify-center items-center active:opacity-70"
        onPress={onPress}
        style={{
          width: itemSize,
          height: menuHeight,
        }}
      >
        {isCustomButton ? (
          <View
            className="justify-center w-full h-full items-center bg-orange-900 border-2 rounded-lg border-white"
            style={{
              width: itemSize,
              height: itemSize,
            }}
          >
            <Text className="text-xl font-bold text-textPrimary text-center">
              +
            </Text>
          </View>
        ) : (
          <Image
            source={imageSource}
            style={{
              width: itemSize,
              height: itemSize,
            }}
            resizeMode="contain"
          />
        )}
      </Pressable>
    </Animated.View>
  );
};

export default React.memo(DiceAddMenuItem);
