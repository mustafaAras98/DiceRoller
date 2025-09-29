import { BufferGeometry } from 'three';
import { DiceTexture } from './dice.textures';

export enum DiceType {
  D2 = 'D2',
  D4 = 'D4',
  D6 = 'D6',
  D20 = 'D20',
}

export interface TextureSet {
  albedo: string;
  normal: string;
  roughness: string;
  ao: string;
  specular: string;
  glossiness: string;
}

export interface BaseDiceModel {
  id: string;
  size: number;
  color: string;
  numberColor: string;
  texture?: DiceTexture;
  edgeColor?: string;
  weight?: number;
  bounce?: number;
  friction?: number;
  metalness?: number;
  roughness?: number;
}

export type DicePreset = {
  type: DiceType;
  sides: number;
  geometry: BufferGeometry;
  label: string;
  diceNumberTextures: string[];
};

export type DiceModel = BaseDiceModel & DicePreset;
