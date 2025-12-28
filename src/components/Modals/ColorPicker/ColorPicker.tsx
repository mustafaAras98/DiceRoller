import React, { useCallback, useState } from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

import ColorPicker, {
  HueSlider,
  Panel1,
  Preview,
} from 'reanimated-color-picker';

interface ColorPickerComponentProps {
  onColorChange?: (color: string) => void;
  initialColor?: string;
}

const ColorPickerComponent = ({
  onColorChange,
  initialColor = '#FFFFFF',
}: ColorPickerComponentProps) => {
  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [tempColor, setTempColor] = useState(initialColor);
  const [showPicker, setShowPicker] = useState(false);

  const onSelectColor = ({ hex }: { hex: string }) => {
    setTempColor(hex);
  };

  const handleConfirm = useCallback(() => {
    setSelectedColor(tempColor);
    onColorChange?.(tempColor);
    setShowPicker(false);
  }, [tempColor, onColorChange]);

  const handleOpenPicker = useCallback(() => {
    setShowPicker(true);
  }, []);

  const handleClosePicker = useCallback(() => {
    setTempColor(selectedColor);
    setShowPicker(false);
  }, []);

  return (
    <View className="w-full h-full">
      <TouchableOpacity
        className="flex-1 rounded-lg justify-center items-center border-2 border-white/15"
        style={{ backgroundColor: selectedColor }}
        onPress={handleOpenPicker}
      >
        <Text
          className="text-white text-xs font-bold"
          style={{
            textShadowColor: 'rgba(0, 0, 0, 0.7)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
          }}
        >
          {selectedColor}
        </Text>
      </TouchableOpacity>
      <Modal
        visible={showPicker}
        transparent={true}
        animationType="fade"
        onRequestClose={handleClosePicker}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <TouchableOpacity
            className="absolute inset-0"
            onPress={handleClosePicker}
            activeOpacity={1}
          />
          <View className="bg-amber-950 rounded-3xl p-5 w-[85%] h-[60%] border-2 border-amber-600 gap-[2%]">
            <View className="h-[10%] w-full justify-center items-center">
              <Text className=" text-xl font-bold text-amber-200 text-center">
                Pick Color
              </Text>
            </View>
            <View className="h-[60%] w-full">
              <ColorPicker
                value={selectedColor}
                onCompleteJS={onSelectColor}
                style={{
                  width: '100%',
                  justifyContent: 'space-around',
                  gap: '2%',
                }}
              >
                <Preview style={{ height: '18%' }} />
                <Panel1 style={{ height: '64%' }} />
                <HueSlider style={{ height: '14%' }} />
              </ColorPicker>
            </View>
            <View className="h-[12%] bg-black/50 flex-row justify-center items-center rounded-lg">
              <Text className="text-base font-semibold text-amber-100 mr-2">
                Hex:
              </Text>
              <Text className="text-lg font-bold text-orange-600">
                {tempColor}
              </Text>
            </View>
            <TouchableOpacity
              className="h-[12%] bg-orange-500 rounded-lg justify-center items-center"
              onPress={handleConfirm}
            >
              <Text className="text-white text-base font-bold">Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default React.memo(ColorPickerComponent);
