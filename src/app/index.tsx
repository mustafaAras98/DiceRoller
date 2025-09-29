import React from 'react';
import { View } from 'react-native';

import { DynamicDice } from '../components/Dice/DynamicDice';

import { createDice } from '../lib/factories/dice.factory';
import { DiceType } from '../lib/models/dice.model';
import { DiceTextures } from '../lib/models/dice.textures';

export default function Index() {
  const marbleD2 = createDice({
    type: DiceType.D2,
    size: 6,
    color: '#ffffff',
    texture: DiceTextures.marble,
    metalness: 0.0,
    roughness: 0.0,
    numberColor: 'red',
  });
  const emeraldD4 = createDice({
    type: DiceType.D4,
    size: 6,
    color: '#ffffff',
    texture: DiceTextures.emerald,
    metalness: 0.0,
    roughness: 0.0,
    numberColor: 'red',
  });
  const fireD6 = createDice({
    type: DiceType.D6,
    size: 6,
    color: '#ffffff',
    texture: DiceTextures.fire,
    metalness: 0.0,
    roughness: 0.0,
    numberColor: 'yellow',
  });
  const woodD20 = createDice({
    type: DiceType.D20,
    size: 6,
    color: '#ffffff',
    texture: DiceTextures.wood,
    metalness: 0.0,
    roughness: 0.0,
    numberColor: 'green',
  });

  return (
    <View className="flex-1 justify-center items-center gap-4">
      <View className=" flex-row w-5/6 h-1/3 justify-center items-center gap-4">
        <View className="aspect-square w-1/2 h-full bg-black/10">
          <DynamicDice diceConfig={marbleD2} />
        </View>
        <View className="aspect-square w-1/2 h-full bg-black/10">
          <DynamicDice diceConfig={fireD6} />
        </View>
      </View>
      <View className="flex-row w-5/6 h-1/3 justify-center items-center gap-4">
        <View className="aspect-square w-1/2 h-full bg-black/10">
          <DynamicDice diceConfig={emeraldD4} />
        </View>
        <View className="aspect-square w-1/2 h-full bg-black/10">
          <DynamicDice diceConfig={woodD20} />
        </View>
      </View>
    </View>
  );
}
