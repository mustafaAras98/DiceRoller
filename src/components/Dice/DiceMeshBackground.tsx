import React, { useMemo, useRef } from 'react';

import { useTexture } from '@react-three/drei/native';
import { useFrame } from '@react-three/fiber/native';
import { Asset } from 'expo-asset';
import { ClampToEdgeWrapping, LinearFilter, Mesh } from 'three';
import { DiceModel } from '../../lib/models/dice.model';

const DiceMeshBackground = ({ dice }: { dice: DiceModel }) => {
  const meshRef = useRef<Mesh>(null);

  const textureUrls = useMemo(() => {
    if (!dice.texture) {
      return ['', '', '', '', '', ''];
    }

    try {
      return [
        dice.texture.albedo ? Asset.fromModule(dice.texture.albedo).uri : '',
        dice.texture.normal ? Asset.fromModule(dice.texture.normal).uri : '',
        dice.texture.roughness
          ? Asset.fromModule(dice.texture.roughness).uri
          : '',
        dice.texture.ao ? Asset.fromModule(dice.texture.ao).uri : '',
        dice.texture.glossiness
          ? Asset.fromModule(dice.texture.glossiness).uri
          : '',
        dice.texture.specular
          ? Asset.fromModule(dice.texture.specular).uri
          : '',
      ];
    } catch (error) {
      console.warn('Texture loading error:', error);
      return ['', '', '', '', '', ''];
    }
  }, [dice.texture]);

  const hasValidTextures = textureUrls.some((url) => url !== '');

  const loadedTextures = useTexture(
    hasValidTextures ? textureUrls.filter((url) => url !== '') : [],
    hasValidTextures
      ? (textures) => {
          const textureArray = Array.isArray(textures) ? textures : [textures];
          textureArray.forEach((texture) => {
            if (texture && 'generateMipmaps' in texture) {
              texture.generateMipmaps = false;
              texture.flipY = false;
              texture.wrapS = ClampToEdgeWrapping;
              texture.wrapT = ClampToEdgeWrapping;
              texture.minFilter = LinearFilter;
              texture.magFilter = LinearFilter;
            }
          });
        }
      : undefined,
  );

  const [colorMap, normalMap, roughnessMap, aoMap, glossinessMap, specularMap] =
    useMemo(() => {
      if (!hasValidTextures || !loadedTextures) {
        return [
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
          undefined,
        ];
      }

      const textureArray = Array.isArray(loadedTextures)
        ? loadedTextures
        : [loadedTextures];
      let textureIndex = 0;

      return textureUrls.map((url) => {
        if (url !== '' && textureIndex < textureArray.length) {
          return textureArray[textureIndex++];
        }
        return undefined;
      });
    }, [loadedTextures, hasValidTextures, textureUrls]);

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
        map={colorMap}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
        aoMap={aoMap}
        metalnessMap={glossinessMap}
        color={dice.color}
        metalness={glossinessMap ? 0.1 : dice.metalness}
        roughness={roughnessMap ? 0.5 : dice.roughness}
        polygonOffset
        polygonOffsetFactor={1}
        polygonOffsetUnits={1}
      />
    </mesh>
  );
};

export default DiceMeshBackground;
