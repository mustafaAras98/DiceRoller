import React from 'react';

import { DiceModel } from '../../lib/models/dice.model';

const LoadingDice = ({ dice }: { dice: DiceModel }) => {
  return (
    <mesh geometry={dice.geometry} scale={dice.size} castShadow>
      <meshStandardMaterial
        color={dice.color}
        metalness={dice.metalness}
        roughness={dice.roughness}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
};

export default React.memo(LoadingDice);
