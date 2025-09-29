import React, { useRef } from 'react';

import { useFrame } from '@react-three/fiber/native';
import { Mesh } from 'three';
import { DiceModel } from '../../lib/models/dice.model';

const LoadingDice = ({ dice }: { dice: DiceModel }) => {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} geometry={dice.geometry} scale={dice.size} castShadow>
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

export default LoadingDice;
