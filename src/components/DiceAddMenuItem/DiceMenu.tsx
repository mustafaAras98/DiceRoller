import React from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';

import { diceAddMenuItems } from '@/src/constants/dice.constants';
import DiceAddMenuItem from './DiceAddMenuItem';

interface DiceMenuProps {
  parentSize: { width: number; height: number };
  menuHeight: number;
  isOpen: boolean;
  onDiceSelect: (type: string) => void;
}

const DiceMenu = ({
  parentSize,
  menuHeight,
  isOpen,
  onDiceSelect,
}: DiceMenuProps) => {
  const contentStyle: ScrollViewProps['contentContainerStyle'] = {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flex: 1 }}
      contentContainerStyle={contentStyle}
    >
      {diceAddMenuItems.map((item) => (
        <DiceAddMenuItem
          key={item.id}
          item={item}
          isOpen={isOpen}
          menuHeight={menuHeight}
          itemSize={parentSize.width / 2 / diceAddMenuItems.length}
          onPress={() => onDiceSelect(item.type)}
        />
      ))}
    </ScrollView>
  );
};
export default React.memo(DiceMenu);
