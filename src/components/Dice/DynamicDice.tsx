import React, { Suspense, useEffect, useRef, useState } from 'react';

import { useFrame } from '@react-three/fiber/native';
import { Euler, Group, Vector3 } from 'three';

import { DiceModel } from '../../lib/models/dice.model';

import {
  DiceRotationSpeed,
  DiceStatusType,
  getRotationForNumber,
  lerpRotation,
} from '@/src/constants/dice.constants';

import DiceMesh from './DiceMesh';
import DiceMeshBackground from './DiceMeshBackground';
import LoadingDice from './LoadingDice';

const DynamicDice = ({
  diceConfig,
  status,
  targetNumber,
}: {
  diceConfig: DiceModel;
  status: DiceStatusType;
  targetNumber?: number;
}) => {
  const groupRef = useRef<Group>(null);
  const [targetRotation, setTargetRotation] = useState<Euler | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationProgress = useRef(0);
  const totalSpins = useRef(new Vector3(0, 0, 0));

  useEffect(() => {
    if (targetNumber && targetNumber > 0 && targetNumber <= diceConfig.sides) {
      const rotation = getRotationForNumber(diceConfig.type, targetNumber);
      setTargetRotation(rotation);
      setIsAnimating(true);
      animationProgress.current = 0;

      totalSpins.current = new Vector3(
        (2 + Math.floor(Math.random() * 3)) * Math.PI * 2,
        (2 + Math.floor(Math.random() * 3)) * Math.PI * 2,
        (2 + Math.floor(Math.random() * 3)) * Math.PI * 2,
      );
    }
  }, [targetNumber, diceConfig.type, diceConfig.sides, diceConfig.rollId]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const rotationSpeed = DiceRotationSpeed[status];

    if (targetRotation && isAnimating) {
      animationProgress.current += delta * 0.05;

      if (animationProgress.current >= 1) {
        groupRef.current.rotation.copy(targetRotation);
        setIsAnimating(false);
        animationProgress.current = 1;
        totalSpins.current.set(0, 0, 0);
      } else {
        const easeProgress = 1 - Math.pow(1 - animationProgress.current, 3);

        const currentRotation = new Euler(
          groupRef.current.rotation.x,
          groupRef.current.rotation.y,
          groupRef.current.rotation.z,
        );

        const extendedTarget = new Euler(
          targetRotation.x + totalSpins.current.x,
          targetRotation.y + totalSpins.current.y,
          targetRotation.z + totalSpins.current.z,
        );

        const newRotation = lerpRotation(
          currentRotation,
          extendedTarget,
          easeProgress,
        );

        groupRef.current.rotation.copy(newRotation);
      }
    } else if (rotationSpeed > 0) {
      groupRef.current.rotation.x += delta * rotationSpeed;
      groupRef.current.rotation.y += delta * rotationSpeed;
      groupRef.current.rotation.z += delta * rotationSpeed;
    }
  });

  return (
    <group ref={groupRef}>
      <DiceMeshBackground dice={diceConfig} />
      <Suspense fallback={<LoadingDice dice={diceConfig} />}>
        <DiceMesh dice={diceConfig} />
      </Suspense>
    </group>
  );
};

export default React.memo(DynamicDice);
