import { memo, useMemo } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { DiceModel } from '../lib/models/dice.model';

interface DiceGridOverlayProps {
  dices: DiceModel[];
  rows: number;
  cols: number;
  canvasWidth: number;
  canvasHeight: number;
  onRemoveDice: (index: number) => void;
  onRollSingle?: (index: number) => void;
}

const MARGIN_RATIO = 0.05;

export const DiceGridOverlay = memo(
  ({
    dices,
    rows,
    cols,
    canvasWidth,
    canvasHeight,
    onRemoveDice,
    onRollSingle,
  }: DiceGridOverlayProps) => {
    const cellDimensions = useMemo(
      () => ({
        cellWidth: canvasWidth / cols,
        cellHeight: canvasHeight / rows,
      }),
      [canvasWidth, canvasHeight, rows, cols],
    );

    return (
      <View
        style={{
          position: 'absolute',
          width: canvasWidth,
          height: canvasHeight,
          top: 0,
          left: 0,
          zIndex: 10,
        }}
        pointerEvents="box-none"
      >
        {dices.map((dice, index) => {
          const row = Math.floor(index / cols);
          const col = index % cols;

          const marginX = cellDimensions.cellWidth * MARGIN_RATIO;
          const marginY = cellDimensions.cellHeight * MARGIN_RATIO;

          return (
            <View
              key={dice.id}
              style={{
                position: 'absolute',
                left: col * cellDimensions.cellWidth + marginX / 2,
                top: row * cellDimensions.cellHeight + marginY / 2,
                width: cellDimensions.cellWidth - marginX,
                height: cellDimensions.cellHeight - marginY,
              }}
              pointerEvents="box-none"
              className="justify-end items-center bg-black/20 pb-2"
            >
              {onRollSingle && (
                <TouchableOpacity
                  className="absolute bg-accent/50 w-8 aspect-square top-0 left-0 justify-center items-center rounded-full"
                  hitSlop={20}
                  onPress={() => onRollSingle(index)}
                  disabled={dice.isRolling}
                >
                  <Text className="text-white text-lg font-bold">🎲</Text>
                </TouchableOpacity>
              )}
              {dices.length > 1 && (
                <Pressable
                  onPress={() => onRemoveDice(index)}
                  className="absolute w-8 aspect-square bg-red-500/90 right-0 top-0 rounded-full justify-center items-center"
                >
                  <Text className="text-white text-lg font-bold">x</Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </View>
    );
  },
);
