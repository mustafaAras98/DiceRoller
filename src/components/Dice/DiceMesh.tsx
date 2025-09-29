import React, { useEffect, useMemo, useRef } from 'react';

import { useTexture } from '@react-three/drei/native';
import { useFrame } from '@react-three/fiber/native';
import {
  ClampToEdgeWrapping,
  Float32BufferAttribute,
  LinearFilter,
  Mesh,
  Texture,
} from 'three';
import { DiceModel, DiceType } from '../../lib/models/dice.model';

const createDiceTriangleUvs = (diceType: DiceType, sides: number) => {
  const uvs = [];

  let scale, offsetY;

  switch (diceType) {
    case DiceType.D4:
      scale = 1;
      offsetY = 0.1;
      break;
    case DiceType.D20:
      scale = 1.3;
      offsetY = 0;
      break;
    default:
      scale = 1.0;
      offsetY = 0.0;
  }

  for (let i = 0; i < sides; i++) {
    const centerX = 0.5;
    const baseY = offsetY;
    const topY = offsetY + scale;
    const halfWidth = scale * 0.5;

    uvs.push(
      centerX,
      topY,
      centerX - halfWidth,
      baseY,
      centerX + halfWidth,
      baseY,
    );
  }

  return new Float32Array(uvs);
};

const DiceMesh = ({ dice }: { dice: DiceModel }) => {
  const meshRef = useRef<Mesh>(null);

  const diceNumberTextureArr = useMemo(() => {
    return dice.diceNumberTextures;
  }, [dice.diceNumberTextures]);

  const loadedTextures = useTexture(diceNumberTextureArr, (textures) => {
    const textureArray = Array.isArray(textures) ? textures : [textures];
    textureArray.forEach((texture) => {
      texture.wrapS = texture.wrapT = ClampToEdgeWrapping;
      texture.minFilter = texture.magFilter = LinearFilter;

      if (dice.type === DiceType.D4 || dice.type === DiceType.D20) {
        texture.repeat.set(1.8, 1.8);
        texture.offset.set(-0.4, -0.3);
      }
      texture.needsUpdate = true;
    });
  }) as Texture[];

  const finalLoadedTextures = useMemo(() => {
    if (dice.type === DiceType.D2) {
      return [null, loadedTextures[0], loadedTextures[1]];
    }
    return loadedTextures;
  }, [dice.type, loadedTextures]);

  useEffect(() => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry;

      if (dice.type !== DiceType.D2) {
        const sides = dice.sides;
        let verticesPerFace;

        switch (dice.type) {
          case DiceType.D4:
          case DiceType.D20:
            verticesPerFace = 3;
            break;
          case DiceType.D6:
            verticesPerFace = 6;
            break;
          default:
            verticesPerFace = 3;
        }

        geometry.clearGroups();
        for (let i = 0; i < sides; i++) {
          geometry.addGroup(i * verticesPerFace, verticesPerFace, i);
        }

        if (dice.type === DiceType.D4 || dice.type === DiceType.D20) {
          const uvs = createDiceTriangleUvs(dice.type, sides);
          geometry.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
          geometry.attributes.uv.needsUpdate = true;
        }
      }
    }
  }, [dice.type, dice.sides]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.z += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} geometry={dice.geometry} scale={dice.size} castShadow>
      {finalLoadedTextures.map((texture, i) => (
        <meshLambertMaterial
          key={i}
          attach={`material-${i}`}
          alphaMap={texture}
          transparent
          color={
            dice.type === DiceType.D2 && i === 0 ? dice.color : dice.numberColor
          }
        />
      ))}
    </mesh>
  );
};

export default DiceMesh;
