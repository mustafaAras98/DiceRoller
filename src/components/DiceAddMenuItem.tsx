import { memo, useEffect, useMemo } from 'react';
import { Dimensions, Image, Pressable, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { diceAddMenuItems, diceImages } from '../constants/dice.constants';

const { width } = Dimensions.get('window');

interface DiceAddMenuItemProps {
  item: (typeof diceAddMenuItems)[number];
  isOpen: boolean;
  onPress: () => void;
  menuHeight: number;
}

export const DiceAddMenuItem = memo(
  ({ item, isOpen, onPress, menuHeight }: DiceAddMenuItemProps) => {
    const itemProgress = useSharedValue(0);
    const isCustomButton = item.type === 'Custom';

    useEffect(() => {
      if (isOpen) {
        itemProgress.value = withSpring(1, {
          damping: 20,
          stiffness: 90,
        });
      } else {
        itemProgress.value = withTiming(0, { duration: 200 });
      }
    }, [isOpen, itemProgress]);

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

    const itemSize = useMemo(() => {
      return (width * 0.5) / diceAddMenuItems.length;
    }, []);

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
              className="justify-center bg-orange-900 items-center w-full h-full border-2 rounded-lg border-white"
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
  },
);
