import { Canvas as ThreeCanvas } from '@react-three/fiber/native';
import { memo, useMemo } from 'react';

import { DynamicDice } from './Dice/DynamicDice';

interface DiceGridSingleCanvasProps {
  dices: any[];
  rows: number;
  cols: number;
  canvasWidth: number;
  canvasHeight: number;
}

const CAMERA_Z = 10;
const BASE_FOV = 50;
const DICE_SCALE_RATIO = 0.7;

export const DiceGridSingleCanvas = memo(
  ({
    dices,
    rows,
    cols,
    canvasWidth,
    canvasHeight,
  }: DiceGridSingleCanvasProps) => {
    const worldDimensions = useMemo(() => {
      const vFov = (BASE_FOV * Math.PI) / 180;
      const worldHeight = 2 * Math.tan(vFov / 2) * CAMERA_Z;
      const aspect = canvasWidth / canvasHeight;
      const worldWidth = worldHeight * aspect;

      const cellWorldWidth = worldWidth / cols;
      const cellWorldHeight = worldHeight / rows;
      const diceScale =
        Math.min(cellWorldWidth, cellWorldHeight) * DICE_SCALE_RATIO;

      return {
        worldWidth,
        worldHeight,
        cellWorldWidth,
        cellWorldHeight,
        diceScale,
      };
    }, [canvasWidth, canvasHeight, cols, rows]);

    const dicePositions = useMemo(() => {
      return dices.map((dice, index) => {
        const row = Math.floor(index / cols);
        const col = index % cols;

        const startX = -worldDimensions.worldWidth / 2;
        const startY = worldDimensions.worldHeight / 2;

        const offsetX = startX + worldDimensions.cellWorldWidth * (col + 0.5);
        const offsetY = startY - worldDimensions.cellWorldHeight * (row + 0.5);

        return {
          id: dice.id,
          position: [offsetX, offsetY, 0] as [number, number, number],
          dice,
        };
      });
    }, [dices, cols, worldDimensions]);

    return (
      <ThreeCanvas
        camera={{ position: [0, 0, CAMERA_Z], fov: BASE_FOV }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[10, 10, 10]} intensity={0.8} />

        {dicePositions.map(({ id, position, dice }) => (
          <group
            key={id}
            position={position}
            scale={[
              worldDimensions.diceScale,
              worldDimensions.diceScale,
              worldDimensions.diceScale,
            ]}
          >
            <DynamicDice diceConfig={dice} />
          </group>
        ))}
      </ThreeCanvas>
    );
  },
);
