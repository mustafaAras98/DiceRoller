import { useCallback, useState } from 'react';
import { View } from 'react-native';

import { DiceAddMenuOverlay } from '../components/DiceAddMenuOverlay';
import { DiceGrid } from '../components/DiceGrid';
import { createDice } from '../lib/factories/dice.factory';
import { DiceType } from '../lib/models/dice.model';
import { DiceTextures } from '../lib/models/dice.textures';

export default function Index() {
  const getRandomColor = () =>
    [
      '#ffffff',
      '#ff0000',
      '#00ff00',
      '#0000ff',
      '#ffff00',
      '#ff00ff',
      '#00ffff',
      '#ffa500',
    ][Math.floor(Math.random() * 8)];

  const getRandomTexture = () =>
    ['marble', 'fire', 'emerald', 'wood'][Math.floor(Math.random() * 4)];

  const getRandomDiceType = (): DiceType =>
    ['D2', 'D4', 'D6', 'D20'][Math.floor(Math.random() * 4)] as DiceType;

  const [dices, setDices] = useState(() => [
    createDice({
      type: DiceType[getRandomDiceType() as DiceType],
      size: 0.5,
      color: '#ffffff',
      texture: DiceTextures[getRandomTexture()],
      metalness: 0.0,
      roughness: 0.0,
      numberColor: getRandomColor(),
    }),
  ]);

  const handleAddDiceFromMenu = useCallback((diceType: string) => {
    const newDice = createDice({
      type: DiceType[diceType as DiceType],
      size: 0.6,
      color: '#ffffff',
      texture: DiceTextures.marble,
      numberColor: '#000000',
    });
    setDices((prev) => [...prev, newDice]);
  }, []);

  const handleRemoveDice = useCallback((index: number) => {
    setDices((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  return (
    <View className="flex-1 justify-center items-center">
      <View className="w-full h-1/6 justify-center items-center">
        <DiceAddMenuOverlay onAddDice={handleAddDiceFromMenu} />
      </View>
      <DiceGrid dices={dices} onRemoveDice={handleRemoveDice} />
    </View>
  );
}
