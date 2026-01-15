import { memo, useMemo } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';

import { DiceModel } from '@/src/lib/models/dice.model';
import { Ionicons } from '@expo/vector-icons';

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
                  className="absolute w-8 aspect-square top-0 left-0 justify-center items-center rounded-full"
                  hitSlop={10}
                  onPress={() => onRollSingle(index)}
                  disabled={dice.isRolling}
                >
                  <Ionicons
                    adjustsFontSizeToFit
                    name="dice"
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              )}
              {dices.length > 1 && (
                <Pressable
                  hitSlop={10}
                  onPress={() => onRemoveDice(index)}
                  className="absolute aspect-square  right-0 top-0 rounded-full justify-center items-center"
                >
                  <Ionicons
                    adjustsFontSizeToFit
                    name="close-circle"
                    size={24}
                    color="white"
                  />
                </Pressable>
              )}
            </View>
          );
        })}
      </View>
    );
  },
);
