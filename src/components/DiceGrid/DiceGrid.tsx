import React, { memo, useCallback, useMemo } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { DiceModel, rollDice } from '@/src/lib/models/dice.model';

import { DiceGridOverlay } from './DiceGridOverlay';
import { DiceGridSingleCanvas } from './DiceGridSingleCanvas';

import { useAudio } from '@/src/context/AudioContext';
import { useAudioPlayer } from 'expo-audio';

interface DiceGridProps {
  height: number;
  width: number;
  dices: DiceModel[];
  onRemoveDice: (index: number) => void;
  onDicesUpdate?: (dices: DiceModel[]) => void;
}

const DiceGrid = memo(
  ({ height, width, dices, onRemoveDice, onDicesUpdate }: DiceGridProps) => {
    const { isMuted } = useAudio();

    const rollSingleDiceSound = useAudioPlayer(
      require('@/src/assets/Sounds/singleDice.mp3'),
    );
    const rollMultipleDiceSound = useAudioPlayer(
      require('@/src/assets/Sounds/multipleDice.mp3'),
    );

    const { rows, cols } = useMemo(() => {
      if (dices.length === 0) return { rows: 0, cols: 0 };
      const cols = Math.ceil(Math.sqrt(dices.length));
      const rows = Math.ceil(dices.length / cols);
      return { rows, cols };
    }, [dices.length]);

    const isAnyRolling = useMemo(() => {
      return dices.some((dice) => dice.isRolling);
    }, [dices]);

    const handleRemoveDiceWrapper = useCallback(
      (index: number) => {
        if (isAnyRolling) return;
        onRemoveDice(index);
      },
      [isAnyRolling, onRemoveDice],
    );

    const handleRollAll = useCallback(() => {
      if (isAnyRolling) return;

      if (!isMuted) {
        rollMultipleDiceSound.seekTo(0);
        rollMultipleDiceSound.play();
      }

      const startRollingDices = dices.map((dice) => ({
        ...dice,
        isRolling: true,
        rolledNumber: undefined,
      }));

      onDicesUpdate?.(startRollingDices);

      setTimeout(() => {
        const finalDices = startRollingDices.map((dice) => ({
          ...dice,
          isRolling: false,
          rolledNumber: rollDice(dice),
          rollId: (dice.rollId || 0) + 1,
        }));
        onDicesUpdate?.(finalDices);
      }, 500);
    }, [dices, onDicesUpdate, isAnyRolling, rollMultipleDiceSound, isMuted]);

    const handleRollSingle = useCallback(
      async (index: number) => {
        if (isAnyRolling) return;

        if (!isMuted) {
          rollSingleDiceSound.seekTo(0);
          rollSingleDiceSound.play();
        }

        const startRollingDices = dices.map((dice, i) =>
          i === index
            ? {
                ...dice,
                isRolling: true,
                rolledNumber: undefined,
                rollId: (dice.rollId || 0) + 1,
              }
            : dice,
        );
        onDicesUpdate?.(startRollingDices);

        setTimeout(() => {
          const finalDices = startRollingDices.map((dice, i) =>
            i === index
              ? { ...dice, isRolling: false, rolledNumber: rollDice(dice) }
              : dice,
          );
          onDicesUpdate?.(finalDices);
        }, 100);
      },
      [dices, onDicesUpdate, isAnyRolling, rollSingleDiceSound, isMuted],
    );

    return (
      <View
        style={{
          width: width,
          height: height,
          position: 'relative',
        }}
      >
        <DiceGridOverlay
          dices={dices}
          rows={rows}
          cols={cols}
          canvasWidth={width}
          canvasHeight={height * 0.85}
          onRemoveDice={handleRemoveDiceWrapper}
          onRollSingle={handleRollSingle}
        />
        <DiceGridSingleCanvas
          dices={dices}
          rows={rows}
          cols={cols}
          canvasWidth={width}
          canvasHeight={height * 0.85}
        />
        {dices.length > 0 && (
          <TouchableOpacity
            onPress={handleRollAll}
            disabled={isAnyRolling}
            className="bg-primary rounded-lg justify-center items-center self-center w-1/2"
            style={{ height: height * 0.1, opacity: isAnyRolling ? 0.6 : 1 }}
          >
            <Text className="text-white font-bold text-lg">Roll All</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  },
);

export default React.memo(DiceGrid);
