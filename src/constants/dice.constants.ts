export const diceAddMenuItems = [
  { id: 'd2', label: '2', type: 'D2' },
  { id: 'd4', label: '4', type: 'D4' },
  { id: 'd6', label: '6', type: 'D6' },
  { id: 'd20', label: '20', type: 'D20' },
  { id: 'custom', label: '+', type: 'Custom' },
] as const;

export const diceImages = {
  D2: require('../assets/Dices/D2.png'),
  D4: require('../assets/Dices/D4.png'),
  D6: require('../assets/Dices/D6.png'),
  D20: require('../assets/Dices/D20.png'),
};

export enum DiceStatus {
  Idle = 'idle',
  Rotating = 'rotating',
  Rolling = 'rolling',
}

export type DiceStatusType = 'idle' | 'rotating' | 'rolling';

export const DiceRotationSpeed = {
  [DiceStatus.Idle]: 0,
  [DiceStatus.Rotating]: 0.4,
  [DiceStatus.Rolling]: 0,
};

import { Euler } from 'three';
import { DiceType } from '../lib/models/dice.model';

export const diceFaceRotations: Record<DiceType, Euler[]> = {
  [DiceType.D2]: [
    new Euler(Math.PI / 2, Math.PI / 2, 0),
    new Euler(-Math.PI / 2, Math.PI / 2, 0),
  ],
  [DiceType.D4]: [
    new Euler(-0.5, -0.75, Math.PI),
    new Euler(-0.75, Math.PI / 1.325, Math.PI),
    new Euler(1, 0, Math.PI / 1.325),
    new Euler(-0.75, -Math.PI / 1.325, Math.PI / 2),
  ],
  [DiceType.D6]: [
    new Euler(0, -Math.PI / 2, 0),
    new Euler(0, Math.PI / 2, 0),
    new Euler(Math.PI / 2, 0, 0),
    new Euler(-Math.PI / 2, 0, 0),
    new Euler(0, 0, 0),
    new Euler(0, Math.PI, 0),
  ],
  [DiceType.D20]: [
    new Euler((5.8 * Math.PI) / 6, (7.8 * Math.PI) / 6, (1 * Math.PI) / 6),
    new Euler((3.9 * Math.PI) / 6, (6 * Math.PI) / 6, (0 * Math.PI) / 6),
    new Euler((2 * Math.PI) / 6, (4.2 * Math.PI) / 6, (1 * Math.PI) / 6),
    new Euler((10.6 * Math.PI) / 6, (5 * Math.PI) / 6, (3.7 * Math.PI) / 6),
    new Euler((9.2 * Math.PI) / 6, (7 * Math.PI) / 6, (3.7 * Math.PI) / 6),
    new Euler((10.6 * Math.PI) / 6, (11 * Math.PI) / 6, (8.3 * Math.PI) / 6),
    new Euler((7 * Math.PI) / 6, (6 * Math.PI) / 6, (3 * Math.PI) / 6),
    new Euler((9.3 * Math.PI) / 6, (5 * Math.PI) / 6, (2.3 * Math.PI) / 6),
    new Euler((12 * Math.PI) / 6, (5.4 * Math.PI) / 6, (1 * Math.PI) / 6),
    new Euler((2.05 * Math.PI) / 6, (6.6 * Math.PI) / 6, (1.1 * Math.PI) / 6),

    new Euler((5.8 * Math.PI) / 6, (7.8 * Math.PI) / 6, (7 * Math.PI) / 6),
    new Euler((3.9 * Math.PI) / 6, (6 * Math.PI) / 6, (6 * Math.PI) / 6),
    new Euler((2 * Math.PI) / 6, (4.2 * Math.PI) / 6, (7 * Math.PI) / 6),
    new Euler((10.6 * Math.PI) / 6, (5 * Math.PI) / 6, (9.7 * Math.PI) / 6),
    new Euler((9.2 * Math.PI) / 6, (7 * Math.PI) / 6, (9.7 * Math.PI) / 6),
    new Euler((0.9 * Math.PI) / 6, (12 * Math.PI) / 6, (3 * Math.PI) / 6),
    new Euler((10.6 * Math.PI) / 6, (11 * Math.PI) / 6, (2.3 * Math.PI) / 6),
    new Euler((1.95 * Math.PI) / 6, (6.6 * Math.PI) / 6, (7 * Math.PI) / 6),
    new Euler((11.8 * Math.PI) / 6, (5.4 * Math.PI) / 6, (7 * Math.PI) / 6),
    new Euler((9.3 * Math.PI) / 6, (5 * Math.PI) / 6, (8.2 * Math.PI) / 6),
  ],
};

export const getRotationForNumber = (
  diceType: DiceType,
  number: number,
): Euler => {
  const rotations = diceFaceRotations[diceType];
  const index = Math.max(0, Math.min(number - 1, rotations.length - 1));
  return rotations[index];
};

export const lerpRotation = (
  current: Euler,
  target: Euler,
  alpha: number,
): Euler => {
  return new Euler(
    current.x + (target.x - current.x) * alpha,
    current.y + (target.y - current.y) * alpha,
    current.z + (target.z - current.z) * alpha,
  );
};

export const diceSizes: Record<DiceType, number> = {
  [DiceType.D2]: 0.5,
  [DiceType.D4]: 0.65,
  [DiceType.D6]: 0.7,
  [DiceType.D20]: 0.55,
};

export const getDefaultSizeForDiceType = (diceType: DiceType): number => {
  return diceSizes[diceType] || 0.8;
};
