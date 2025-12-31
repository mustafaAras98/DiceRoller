import React from 'react';

import { OrbitControls } from '@react-three/drei/native';
import { Canvas as ThreeCanvas } from '@react-three/fiber/native';

import { DiceStatus } from '../../../constants/dice.constants';
import { DiceModel } from '../../../lib/models/dice.model';
import DynamicDice from '../../Dice/DynamicDice';

const DicePreview = React.memo(({ config }: { config: DiceModel }) => {
  return (
    <ThreeCanvas>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <OrbitControls
        makeDefault
        enableRotate={true}
        enableZoom={false}
        enablePan={false}
      />
      <DynamicDice diceConfig={config} status={DiceStatus.Rotating} />
    </ThreeCanvas>
  );
});

export default React.memo(DicePreview);
