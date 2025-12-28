import React from 'react';
import {
  FlatList,
  LayoutRectangle,
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';

import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

import LinearGradientBackground from '../GradientBackground/LinearGradientBackground';

interface DropdownMenuProps {
  visible: boolean;
  onClose: () => void;
  triggerLayout: LayoutRectangle | null;
  data: string[];
  onSelect: (item: string) => void;
  selectedValue: string;
  height: number;
  bgColor: string | string[];
  textColor: string;
  tickColor: string;
}

const marginNumber = 8;
const animationDuration = 200;

const DropdownMenu = ({
  visible,
  onClose,
  triggerLayout,
  data,
  onSelect,
  selectedValue,
  height,
  bgColor,
  textColor,
  tickColor,
}: DropdownMenuProps) => {
  if (!triggerLayout) return null;

  const topPosition = triggerLayout.y + triggerLayout.height + marginNumber;
  const leftPosition = triggerLayout.x;
  const menuWidth = triggerLayout.width;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 bg-black/20" onPress={onClose}>
        <Animated.View
          className="absolute rounded-lg overflow-hidden"
          entering={FadeIn.duration(animationDuration)}
          exiting={FadeOut.duration(animationDuration)}
          style={{
            top: topPosition,
            left: leftPosition,
            width: menuWidth,
            maxHeight: height,
          }}
        >
          <View className="absolute w-full h-full overflow-hidden">
            <LinearGradientBackground
              width={menuWidth}
              height={height}
              color={bgColor}
            />
          </View>
          <FlatList
            data={data}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => onSelect(item)}
                className="flex-row items-center justify-between px-4 py-3 active:bg-black/5"
              >
                <Text style={{ color: textColor }} className="flex-1 text-base">
                  {item}
                </Text>
                {item === selectedValue && (
                  <Text style={{ color: tickColor }} className="ml-2 font-bold">
                    ✓
                  </Text>
                )}
              </Pressable>
            )}
          />
        </Animated.View>
      </Pressable>
    </Modal>
  );
};

export default React.memo(DropdownMenu);
