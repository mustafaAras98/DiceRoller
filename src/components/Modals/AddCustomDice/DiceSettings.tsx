import React from 'react';
import { Text, View } from 'react-native';

import DropdownList from '../../DropdownList/DropdownList';
import ColorPickerComponent from '../ColorPicker/ColorPicker';

interface DiceSettingsProps {
  textureOptions: string[];
  selectedTexture: string;
  setSelectedTexture: (texture: string) => void;
  selectedDiceColor: string;
  setSelectedDiceColor: (color: string) => void;
  selectedNumberColor: string;
  setSelectedNumberColor: (color: string) => void;
}

const DiceSettings = React.memo<DiceSettingsProps>(
  ({
    textureOptions,
    selectedTexture,
    setSelectedTexture,
    selectedDiceColor,
    setSelectedDiceColor,
    selectedNumberColor,
    setSelectedNumberColor,
  }) => {
    return (
      <View className="h-full w-1/2">
        <View className="w-full h-1/3 justify-center items-center">
          <Text className="text-lg text-amber-200 font-bold text-left p-1 ml-3 w-full">
            Dice Texture:
          </Text>
          <View className="h-2/3 w-[90%] justify-center p-1">
            <DropdownList
              data={textureOptions}
              bgColor={['#820f0f']}
              textColor="#FFE5B4"
              tickColor="#FFE5B4"
              value={selectedTexture}
              onSelect={setSelectedTexture}
            />
          </View>
        </View>
        <View className="w-full h-1/3 justify-center items-center">
          <Text className="text-lg text-amber-200 font-bold text-left p-1 ml-3 w-full">
            Dice Color:
          </Text>
          <View className="h-3/5 w-[90%]  p-1">
            <ColorPickerComponent
              initialColor={selectedDiceColor}
              onColorChange={setSelectedDiceColor}
            />
          </View>
        </View>
        <View className="w-full h-1/3 justify-center items-center">
          <Text className="text-lg text-amber-200 font-bold text-left p-1 ml-3 w-full">
            Number Color:
          </Text>
          <View className="h-3/5 w-[90%] justify-center p-1">
            <ColorPickerComponent
              initialColor={selectedNumberColor}
              onColorChange={setSelectedNumberColor}
            />
          </View>
        </View>
      </View>
    );
  },
);

export default React.memo(DiceSettings);
