import {
  BoxGeometry,
  CylinderGeometry,
  IcosahedronGeometry,
  TetrahedronGeometry,
} from 'three';
import { DicePreset, DiceType } from './dice.model';
import { DiceNumbers } from './dice.textures';

export const DicePresets: Record<DiceType, DicePreset> = {
  [DiceType.D2]: {
    type: DiceType.D2,
    sides: 2,
    geometry: new CylinderGeometry(1, 1, 0.1, 32),
    label: 'Coin (D2)',
    diceNumberTextures: Object.values(DiceNumbers).slice(0, 2),
  },
  [DiceType.D4]: {
    type: DiceType.D4,
    sides: 4,
    geometry: new TetrahedronGeometry(1, 0),
    label: 'Tetrahedron (D4)',
    diceNumberTextures: Object.values(DiceNumbers).slice(0, 4),
  },
  [DiceType.D6]: {
    type: DiceType.D6,
    sides: 6,
    geometry: new BoxGeometry(1, 1, 1),
    label: 'Cube (D6)',
    diceNumberTextures: Object.values(DiceNumbers).slice(0, 6),
  },
  [DiceType.D20]: {
    type: DiceType.D20,
    sides: 20,
    geometry: new IcosahedronGeometry(1, 0),
    label: 'Icosahedron (D20)',
    diceNumberTextures: Object.values(DiceNumbers).slice(0, 20),
  },
} as const;
