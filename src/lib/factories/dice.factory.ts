import 'react-native-get-random-values';
import { generateUUID } from 'three/src/math/MathUtils.js';
import { BaseDiceModel, DiceModel, DiceType } from '../models/dice.model';
import { DicePresets } from '../models/dice.preset';

export function createDice(
  config: Partial<Omit<BaseDiceModel, 'id'>> & { type: DiceType },
): DiceModel;

export function createDice(
  type: DiceType,
  config?: Partial<Omit<BaseDiceModel, 'id'>>,
): DiceModel;

export function createDice(
  arg1: DiceType | (Partial<Omit<BaseDiceModel, 'id'>> & { type: DiceType }),
  arg2?: Partial<Omit<BaseDiceModel, 'id'>>,
): DiceModel {
  const { type, ...rest } =
    typeof arg1 === 'string' ? { type: arg1, ...(arg2 ?? {}) } : arg1;
  const preset = DicePresets[type];

  const defaults: Omit<BaseDiceModel, 'id'> = {
    size: 0.6,
    color: '#ffffff',
    numberColor: '#000000',
    edgeColor: undefined,
    weight: 1,
    bounce: 0.5,
    friction: 0.5,
    metalness: 0.2,
    roughness: 0.8,
  };

  return {
    id: generateUUID(),
    type,
    sides: preset.sides,
    geometry: preset.geometry,
    label: preset.label,
    diceNumberTextures: preset.diceNumberTextures,
    ...defaults,
    ...rest,
  } as DiceModel;
}
