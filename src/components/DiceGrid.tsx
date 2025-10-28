import { memo, useMemo } from 'react';
import { Dimensions, View } from 'react-native';

import { DiceModel } from '../lib/models/dice.model';
import { DiceGridOverlay } from './DiceGridOverlay';
import { DiceGridSingleCanvas } from './DiceGridSingleCanvas';

const { width, height } = Dimensions.get('window');

interface DiceGridProps {
  dices: DiceModel[];
  onRemoveDice: (index: number) => void;
}

export const DiceGrid = memo(({ dices, onRemoveDice }: DiceGridProps) => {
  const { rows, cols } = useMemo(() => {
    if (dices.length === 0) return { rows: 0, cols: 0 };
    const cols = Math.ceil(Math.sqrt(dices.length));
    const rows = Math.ceil(dices.length / cols);
    return { rows, cols };
  }, [dices.length]);

  const dimensions = useMemo(
    () => ({
      canvasWidth: width * 0.9,
      canvasHeight: height * 0.8,
    }),
    [],
  );

  return (
    <View className="flex-1 justify-end">
      <View
        style={{
          width: dimensions.canvasWidth,
          height: dimensions.canvasHeight,
          position: 'relative',
        }}
      >
        <DiceGridOverlay
          dices={dices}
          rows={rows}
          cols={cols}
          canvasWidth={dimensions.canvasWidth}
          canvasHeight={dimensions.canvasHeight}
          onRemoveDice={onRemoveDice}
        />
        <DiceGridSingleCanvas
          dices={dices}
          rows={rows}
          cols={cols}
          canvasWidth={dimensions.canvasWidth}
          canvasHeight={dimensions.canvasHeight}
        />
      </View>
    </View>
  );
});
