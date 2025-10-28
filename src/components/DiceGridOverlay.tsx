import { memo, useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';

interface DiceGridOverlayProps {
  dices: any[];
  rows: number;
  cols: number;
  canvasWidth: number;
  canvasHeight: number;
  onRemoveDice: (index: number) => void;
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
  }: DiceGridOverlayProps) => {
    const cellDimensions = useMemo(
      () => ({
        cellWidth: canvasWidth / cols,
        cellHeight: canvasHeight / rows,
      }),
      [canvasWidth, canvasHeight, rows, cols],
    );

    const shouldShowRemoveButton = dices.length >= 2;

    return (
      <View
        style={{
          position: 'absolute',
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
              className="justify-end items-center bg-black/20 pb-2"
              pointerEvents="box-none"
            >
              {shouldShowRemoveButton && (
                <Pressable
                  onPress={() => onRemoveDice(index)}
                  className="px-2 py-1 rounded bg-black/60 active:opacity-70"
                >
                  <Text className="text-xs text-textPrimary">Remove</Text>
                </Pressable>
              )}
            </View>
          );
        })}
      </View>
    );
  },
);
