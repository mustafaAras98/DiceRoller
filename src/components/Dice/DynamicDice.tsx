import React, { Suspense } from 'react';

import { DiceModel } from '../../lib/models/dice.model';

import DiceMesh from './DiceMesh';
import DiceMeshBackground from './DiceMeshBackground';
import LoadingDice from './LoadingDice';

export const DynamicDice = ({ diceConfig }: { diceConfig: DiceModel }) => {
  return (
    <group>
      <DiceMeshBackground dice={diceConfig} />
      <Suspense fallback={<LoadingDice dice={diceConfig} />}>
        <DiceMesh dice={diceConfig} />
      </Suspense>
    </group>
  );
};
