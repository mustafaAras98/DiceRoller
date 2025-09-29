import React, { Suspense } from 'react';
import { View } from 'react-native';

import { Canvas } from '@react-three/fiber/native';
import { DiceModel } from '../../lib/models/dice.model';
import DiceMesh from './DiceMesh';
import DiceMeshBackground from './DiceMeshBackground';
import LoadingDice from './LoadingDice';

export const DynamicDice = ({ diceConfig }: { diceConfig: DiceModel }) => {
  return (
    <View className="flex-1">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 90 }}
        gl={{
          preserveDrawingBuffer: true,
          antialias: false,
          powerPreference: 'default',
        }}
      >
        <ambientLight intensity={2} />
        <directionalLight
          position={[10, 10, 10]}
          castShadow
          intensity={0.62}
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#e5a250"
        />
        <pointLight position={[10, -10, 10]} intensity={0.5} color="#8c48a5" />
        <DiceMeshBackground dice={diceConfig} />
        <Suspense fallback={<LoadingDice dice={diceConfig} />}>
          <DiceMesh dice={diceConfig} />
        </Suspense>
      </Canvas>
    </View>
  );
};
