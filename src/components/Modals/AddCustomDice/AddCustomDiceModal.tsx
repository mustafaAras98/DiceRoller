import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  AppStateStatus,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import DiceAddMenuItem from '../../DiceAddMenuItem/DiceAddMenuItem';
import GradientBackground from '../../GradientBackground/LinearGradientBackground';
import DicePreview from './DicePreview';
import DiceSettings from './DiceSettings';

import { DiceModel, DiceType } from '../../../lib/models/dice.model';
import { DicePresets } from '../../../lib/models/dice.preset';
import { DiceTextures } from '../../../lib/models/dice.textures';

import { diceAddMenuItems } from '@/src/constants/dice.constants';

import { useDebounce } from '@/src/hooks/useDebounce';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const diceTextureOptions = Object.keys(DiceTextures).map((key) => ({
  label: key.charAt(0).toUpperCase() + key.slice(1),
  value: key,
}));

const textureLabels = diceTextureOptions.map((option) => option.label);
const diceItemTypes = diceAddMenuItems.filter((item) => item.type !== 'Custom');

const defaultColors = {
  dice: '#FFFFFF',
  number: '#000000',
  gradientColors: ['#2e080d', '#7d1f09'],
};

const modalWidth = screenWidth * 0.9;
const modalHeight = screenHeight * 0.6;
const itemSize = (modalWidth * 0.7) / (diceAddMenuItems.length - 1);
const menuHeight = modalHeight / 8;

interface AddCustomDiceModalProps {
  onClose: () => void;
  onConfirm: (config: DiceModel) => void;
  visible: boolean;
}

const AddCustomDiceModal = ({
  onClose,
  visible,
  onConfirm,
}: AddCustomDiceModalProps) => {
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  const [isContentReady, setIsContentReady] = useState(false);

  const [selectedTexture, setSelectedTexture] = useState<string>(
    diceTextureOptions[0].value,
  );
  const [selectedDiceType, setSelectedDiceType] = useState<DiceType>(
    DiceType.D6,
  );
  const [selectedDiceColor, setSelectedDiceColor] = useState<string>(
    defaultColors.dice,
  );
  const [selectedDiceNumberColor, setSelectedDiceNumberColor] =
    useState<string>(defaultColors.number);

  const startOpenAnimation = useCallback(() => {
    'worklet';
    scale.value = withSpring(1, { damping: 30, stiffness: 180 }, (finished) => {
      if (finished) {
        runOnJS(setIsContentReady)(true);
      }
    });
    opacity.value = withTiming(1, { duration: 250 });
  }, [scale, opacity]);

  const startCloseAnimation = useCallback(() => {
    'worklet';
    runOnJS(setIsContentReady)(false);

    scale.value = withSpring(0.5, { damping: 20, stiffness: 150 }, () => {
      if (onClose) {
        scheduleOnRN(onClose);
      }
    });
    opacity.value = withTiming(0, { duration: 200 });
  }, [scale, opacity, onClose]);

  const handleTextureChange = useCallback((label: string) => {
    const found = diceTextureOptions.find((opt) => opt.label === label);
    if (found) setSelectedTexture(found.value);
  }, []);

  useEffect(() => {
    if (visible) {
      startOpenAnimation();
    } else {
      setIsContentReady(false);
      scale.value = 0.5;
      opacity.value = 0;
    }
  }, [visible, startOpenAnimation]);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState.match(/inactive|background/) && visible) {
        startCloseAnimation();
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );
    return () => {
      subscription?.remove();
    };
  }, [visible, startCloseAnimation]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const modalStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const debouncedDiceColor = useDebounce(selectedDiceColor, 200);
  const debouncedNumberColor = useDebounce(selectedDiceNumberColor, 200);

  const customDiceConfig = useMemo(() => {
    if (!isContentReady) return null;

    const selectedTextureObj =
      DiceTextures[selectedTexture] ||
      DiceTextures[diceTextureOptions[0].value];
    const preset = DicePresets[selectedDiceType];

    return {
      id: 'preview-dice',
      size: 2,
      color: debouncedDiceColor,
      numberColor: debouncedNumberColor,
      texture: selectedTextureObj,
      type: selectedDiceType,
      sides: preset.sides || 6,
      geometry: preset.geometry,
      label: preset.label,
      diceNumberTextures: preset.diceNumberTextures || [],
    };
  }, [
    isContentReady,
    selectedTexture,
    selectedDiceType,
    debouncedDiceColor,
    debouncedNumberColor,
  ]);

  const handleConfirm = () => {
    if (customDiceConfig) {
      onConfirm(customDiceConfig);
      startCloseAnimation();
    }
  };

  const currentTextureLabel =
    diceTextureOptions.find((o) => o.value === selectedTexture)?.label ||
    textureLabels[0];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      onRequestClose={startCloseAnimation}
    >
      <View
        className="absolute inset-0 justify-center items-center"
        style={StyleSheet.absoluteFill}
      >
        <Animated.View
          className="bg-black/20"
          style={[StyleSheet.absoluteFillObject, backdropStyle]}
        >
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={startCloseAnimation}
          />
        </Animated.View>
        <Animated.View style={modalStyle}>
          <View
            className="rounded-2xl justify-center items-center overflow-hidden"
            style={{ width: modalWidth, height: modalHeight }}
          >
            <GradientBackground
              width={modalWidth}
              height={modalHeight}
              color={defaultColors.gradientColors}
            />
            <View className="w-full h-full justify-around">
              <Pressable
                className="absolute right-3 top-3 z-50"
                onPress={startCloseAnimation}
                hitSlop={10}
              >
                <Text className="text-xl font-bold text-textPrimary text-center">
                  ✕
                </Text>
              </Pressable>

              <View className="flex-row h-[60%] w-full mt-6">
                {!isContentReady ? (
                  <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#f5701d" />
                    <Text className="text-white/70 mt-2 font-medium">
                      Loading Preview...
                    </Text>
                  </View>
                ) : (
                  <>
                    <DiceSettings
                      textureOptions={textureLabels}
                      selectedTexture={currentTextureLabel}
                      setSelectedTexture={handleTextureChange}
                      selectedDiceColor={selectedDiceColor}
                      setSelectedDiceColor={setSelectedDiceColor}
                      selectedNumberColor={selectedDiceNumberColor}
                      setSelectedNumberColor={setSelectedDiceNumberColor}
                    />
                    {customDiceConfig && (
                      <View className="h-full w-1/2 rounded-xl p-2">
                        <DicePreview config={customDiceConfig} />
                      </View>
                    )}
                  </>
                )}
              </View>
              <View className="h-[20%] w-full">
                <View className="w-full h-full justify-center">
                  <Text className="text-lg text-amber-200 font-bold text-left p-1 ml-3 h-1/3">
                    Dice Type:
                  </Text>
                  <View className="h-2/3 w-full flex-row justify-around items-center">
                    {diceItemTypes.map(
                      (item: (typeof diceItemTypes)[number]) => (
                        <View
                          key={item.id}
                          className={`p-1 rounded-xl border-2 ${
                            selectedDiceType === item.type
                              ? 'border-[#f5701d] bg-[#232020]/70'
                              : 'border-transparent bg-transparent'
                          }`}
                        >
                          <DiceAddMenuItem
                            item={item}
                            isOpen={visible}
                            menuHeight={menuHeight}
                            itemSize={itemSize}
                            onPress={() =>
                              setSelectedDiceType(item.type as DiceType)
                            }
                          />
                        </View>
                      ),
                    )}
                  </View>
                </View>
              </View>
              <View className="h-[15%] w-full justify-center items-center p-2 mb-2">
                <Pressable
                  onPress={handleConfirm}
                  disabled={!isContentReady}
                  className={`rounded-xl w-2/3 h-full justify-center items-center active:opacity-80 ${
                    !isContentReady ? 'bg-amber-700/50' : 'bg-amber-700'
                  }`}
                >
                  <Text className="text-lg font-bold text-white">Add Dice</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default React.memo(AddCustomDiceModal);
