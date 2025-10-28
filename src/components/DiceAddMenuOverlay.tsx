import { Canvas, LinearGradient, Rect, vec } from '@shopify/react-native-skia';
import { memo, useCallback, useMemo, useState } from 'react';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { diceAddMenuItems } from '../constants/dice.constants';
import { DiceAddMenuItem } from './DiceAddMenuItem';

const { width } = Dimensions.get('window');

interface DiceAddMenuOverlayProps {
  onAddDice: (type: string) => void;
}

export const DiceAddMenuOverlay = memo(
  ({ onAddDice }: DiceAddMenuOverlayProps) => {
    const [size, setSize] = useState({ width: 0, height: 0 });
    const [isOpen, setIsOpen] = useState(false);

    const menuProgress = useSharedValue(0);
    const rotation = useSharedValue(0);

    const onLayout = useCallback((e: any) => {
      const { width, height } = e.nativeEvent.layout;
      setSize({ width, height });
    }, []);

    const toggleMenu = useCallback(() => {
      const newState = !isOpen;
      setIsOpen(newState);

      menuProgress.value = withSpring(newState ? 1 : 0, {
        damping: 15,
        stiffness: 150,
      });

      rotation.value = withSpring(newState ? 45 : 0, {
        damping: 10,
        stiffness: 150,
      });
    }, [isOpen, menuProgress, rotation]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const menuAnimatedStyle = useAnimatedStyle(() => {
      const translateX = interpolate(
        menuProgress.value,
        [0, 1],
        [width * 0.5, 0],
        Extrapolation.CLAMP,
      );

      const opacity = interpolate(
        menuProgress.value,
        [0, 0.7, 1],
        [0, 0.8, 1],
        Extrapolation.CLAMP,
      );

      return {
        transform: [{ translateX }],
        opacity,
      };
    });

    const handleDiceSelect = useCallback(
      (type: string) => {
        if (type === 'Custom') {
          //TO DO
          console.log('Modal Opened!');
        } else {
          onAddDice(type);
        }
        toggleMenu();
      },
      [onAddDice, toggleMenu],
    );

    const buttonPosition = useMemo(
      () => ({
        right: width * 0.05,
        top: width * 0.05,
      }),
      [],
    );

    const menuPosition = useMemo(
      () => ({
        right: size.width + width * 0.1,
        top: width * 0.05,
        width: width * 0.7,
      }),
      [size.width],
    );

    return (
      <>
        <View
          onLayout={onLayout}
          className="w-1/6 aspect-square absolute justify-center items-center rounded-2xl overflow-hidden"
          style={[
            {
              shadowColor: '#ffff22',
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.2,
              shadowRadius: 1.41,
              elevation: 2,
              ...buttonPosition,
            },
          ]}
        >
          <Pressable
            onPress={toggleMenu}
            className="justify-center items-center z-10"
          >
            <Animated.Text
              className="text-5xl font-bold text-textPrimary"
              style={[animatedStyle]}
            >
              +
            </Animated.Text>
          </Pressable>
          {size.width > 0 && (
            <Canvas style={StyleSheet.absoluteFill}>
              <Rect x={0} y={0} width={size.width} height={size.height}>
                <LinearGradient
                  start={vec(0, 0)}
                  end={vec(size.width, size.height)}
                  colors={['#2e080d', '#7d1f09']}
                />
              </Rect>
            </Canvas>
          )}
        </View>
        <Animated.View
          className="flex-row absolute bg-orange-950 rounded-2xl items-center justify-around"
          style={[
            menuAnimatedStyle,
            {
              ...menuPosition,
              height: size.height,
              shadowColor: '#ffff22',
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.2,
              shadowRadius: 1.41,
              elevation: 2,
            },
          ]}
          pointerEvents={isOpen ? 'auto' : 'none'}
        >
          {diceAddMenuItems.map((item) => (
            <DiceAddMenuItem
              key={item.id}
              item={item}
              isOpen={isOpen}
              menuHeight={size.height}
              onPress={() => handleDiceSelect(item.type)}
            />
          ))}
        </Animated.View>
      </>
    );
  },
);
