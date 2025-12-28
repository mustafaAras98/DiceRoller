import React from 'react';
import { Pressable, View } from 'react-native';

import Animated, {
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';

import LinearGradientBackground from '../GradientBackground/LinearGradientBackground';

interface AddButtonProp {
  onPress: () => void;
  size: { width: number; height: number };
  rotation: SharedValue<number>;
}

const gradientColors = ['#2e080d', '#7d1f09'];

const AddButton = ({ onPress, size, rotation }: AddButtonProp) => {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View className="justify-center items-center w-full h-full">
      <Pressable onPress={onPress} className="justify-center items-center z-10">
        <Animated.Text
          className="text-5xl font-bold text-textPrimary"
          style={[animatedStyle]}
        >
          +
        </Animated.Text>
      </Pressable>
      {size.width > 0 && (
        <LinearGradientBackground
          width={size.width}
          height={size.height}
          color={gradientColors}
        />
      )}
    </View>
  );
};

export default React.memo(AddButton);
