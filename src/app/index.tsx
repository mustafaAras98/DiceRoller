import { useCallback, useState } from 'react';
import { LayoutRectangle, View } from 'react-native';

import DiceAddMenuOverlay from '../components/DiceAddMenuItem/DiceAddMenuOverlay';
import DiceGrid from '../components/DiceGrid/DiceGrid';
import SoundButton from '../components/SoundButton/SoundButton';

import { createDice } from '../lib/factories/dice.factory';
import { DiceModel, DiceType } from '../lib/models/dice.model';

import { getDefaultSizeForDiceType } from '../constants/dice.constants';

export default function Index() {
  const [topBarSize, setTopBarSize] = useState<LayoutRectangle>({
    width: 0,
    height: 0,
    x: 0,
    y: 0,
  });

  const [gridSize, setGridSize] = useState<LayoutRectangle>({
    width: 0,
    height: 0,
    x: 0,
    y: 0,
  });

  const [dices, setDices] = useState(() => [
    createDice({
      type: DiceType.D6,
      size: getDefaultSizeForDiceType(DiceType.D6),
    }),
  ]);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAddDiceFromMenu = useCallback((diceType: DiceType) => {
    setIsMenuOpen(false);
    const newDice = createDice({
      type: DiceType[diceType],
      size: getDefaultSizeForDiceType(diceType),
    });
    setDices((prev) => [...prev, newDice]);
  }, []);

  const handleAddCustomDice = useCallback((config: DiceModel) => {
    setIsMenuOpen(false);
    const { id, ...rest } = config;
    const newDice = createDice({
      ...rest,
      size: getDefaultSizeForDiceType(config.type),
    });
    setDices((prev) => [...prev, newDice]);
  }, []);

  const handleRemoveDice = useCallback((index: number) => {
    setDices((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const handleDicesUpdate = (updatedDices: DiceModel[]) => {
    setDices(updatedDices);
  };
  const handleToggleMenu = useCallback((newState: boolean) => {
    setIsMenuOpen(newState);
  }, []);

  return (
    <View className="w-full h-full justify-center items-center">
      <View
        onLayout={(e) => setTopBarSize(e.nativeEvent.layout)}
        className="h-[15%] w-full"
      >
        <SoundButton parentSize={topBarSize} isMenuOpen={isMenuOpen} />
        {dices.length < 12 && (
          <DiceAddMenuOverlay
            parentSize={topBarSize}
            onAddDice={handleAddDiceFromMenu}
            onAddCustomDice={handleAddCustomDice}
            onToggle={handleToggleMenu}
          />
        )}
      </View>
      <View
        onLayout={(e) => setGridSize(e.nativeEvent.layout)}
        className={`h-[85%] w-full justify-center items-center`}
      >
        <DiceGrid
          height={gridSize.height}
          width={gridSize.width}
          dices={dices}
          onRemoveDice={handleRemoveDice}
          onDicesUpdate={handleDicesUpdate}
        />
      </View>
    </View>
  );
}
