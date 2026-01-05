import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';

import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { DiceModel, DiceType } from '../../lib/models/dice.model';

import AddCustomDiceModal from '../Modals/AddCustomDice/AddCustomDiceModal';
import AddButton from './AddButton';
import DiceMenu from './DiceMenu';

const shadowStyle = {
  shadowColor: '#ffff22',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.2,
  shadowRadius: 1.41,
  elevation: 2,
};

const animationConfig = {
  duration: 200,
  rotationDegree: 45,
  springDamping: 10,
  springStiffness: 150,
};
const layoutConfig = {
  menuMarginPercent: 0.075,
  buttonMarginPercent: 0.05,
  menuWidthFactor: 0.7,
  buttonWidthFactor: 0.5,
};

interface DiceAddMenuOverlayProps {
  onAddDice: (type: DiceType) => void;
  onAddCustomDice: (config: DiceModel) => void;
  parentSize: { width: number; height: number };
  onToggle?: (isOpen: boolean) => void;
}

const DiceAddMenuOverlay = ({
  onAddDice,
  onAddCustomDice,
  parentSize,
  onToggle,
}: DiceAddMenuOverlayProps) => {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [isOpen, setIsOpen] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const menuProgress = useSharedValue(0);
  const rotation = useSharedValue(0);

  const onLayout = useCallback((e: any) => {
    const { width, height } = e.nativeEvent.layout;
    setSize((prev) =>
      prev.width === width && prev.height === height ? prev : { width, height },
    );
  }, []);

  const toggleMenu = useCallback(() => {
    const newState = !isOpen;
    setIsOpen(newState);
    onToggle?.(newState);

    menuProgress.value = withTiming(newState ? 1 : 0, {
      duration: animationConfig.duration,
      easing: Easing.exp,
    });

    rotation.value = withSpring(newState ? animationConfig.rotationDegree : 0, {
      damping: animationConfig.springDamping,
      stiffness: animationConfig.springStiffness,
    });
  }, [isOpen]);

  const menuAnimatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      menuProgress.value,
      [0, 1],
      [parentSize.width * layoutConfig.buttonWidthFactor, 0],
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
      toggleMenu();

      if (type === 'Custom') {
        setTimeout(() => {
          setIsModalVisible(true);
        }, animationConfig.duration + 50);
      } else {
        onAddDice(type as DiceType);
      }
    },
    [onAddDice, toggleMenu],
  );

  const buttonPosition = useMemo(
    () => ({
      right: parentSize.width * layoutConfig.buttonMarginPercent,
      top: parentSize.height / 2 - size.height / 2,
    }),
    [parentSize, size.height],
  );

  const menuPosition = useMemo(
    () => ({
      right: parentSize.width * layoutConfig.menuMarginPercent + size.width,
      top: parentSize.height / 2 - size.height / 2,
      width: parentSize.width * layoutConfig.menuWidthFactor,
    }),
    [parentSize, size],
  );

  return (
    <>
      <View
        className="absolute w-1/6 aspect-square justify-center items-center rounded-2xl overflow-hidden"
        onLayout={onLayout}
        style={[shadowStyle, buttonPosition]}
      >
        <AddButton onPress={toggleMenu} rotation={rotation} size={size} />
      </View>
      <Animated.View
        className="absolute bg-orange-950 rounded-2xl"
        style={[
          { height: size.height },
          menuAnimatedStyle,
          menuPosition,
          shadowStyle,
        ]}
        pointerEvents={isOpen ? 'auto' : 'none'}
      >
        <DiceMenu
          parentSize={parentSize}
          menuHeight={size.height}
          isOpen={isOpen}
          onDiceSelect={handleDiceSelect}
        />
      </Animated.View>
      <AddCustomDiceModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onConfirm={(config) => {
          onAddCustomDice(config);
          setIsModalVisible(false);
        }}
      />
    </>
  );
};

export default React.memo(DiceAddMenuOverlay);
