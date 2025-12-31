import { BufferGeometry } from 'three';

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
  texture?: TextureSet;
  edgeColor?: string;
  weight?: number;
  bounce?: number;
  friction?: number;
  metalness?: number;
  roughness?: number;
  rolledNumber?: number;
  isRolling?: boolean;
  rollId?: number;
}

export type DicePreset = {
  type: DiceType;
  sides: number;
  geometry: BufferGeometry;
  label: string;
  diceNumberTextures: string[];
};

export type DiceModel = BaseDiceModel & DicePreset;

export const rollDice = (dice: DiceModel): number => {
  return Math.floor(Math.random() * dice.sides) + 1;
};
