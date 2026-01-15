import { Canvas as ThreeCanvas } from '@react-three/fiber/native';
import { memo, useMemo } from 'react';

import { DiceStatus } from '@/src/constants/dice.constants';
import DynamicDice from '../Dice/DynamicDice';

interface DiceGridSingleCanvasProps {
  dices: any[];
  rows: number;
  cols: number;
  canvasWidth: number;
  canvasHeight: number;
}

const cameraZ = 10;
const baseFov = 50;
const diceScaleRatio = 0.7;

export const DiceGridSingleCanvas = memo(
  ({
    dices,
    rows,
    cols,
    canvasWidth,
    canvasHeight,
  }: DiceGridSingleCanvasProps) => {
    const worldDimensions = useMemo(() => {
      const vFov = (baseFov * Math.PI) / 180;
      const worldHeight = 2 * Math.tan(vFov / 2) * cameraZ;
      const aspect = canvasWidth / canvasHeight;
      const worldWidth = worldHeight * aspect * 0.95;

      const cellWorldWidth = worldWidth / cols;
      const cellWorldHeight = worldHeight / rows;
      const diceScale =
        Math.min(cellWorldWidth, cellWorldHeight) * diceScaleRatio;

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
        style={{ zIndex: 20, pointerEvents: 'none' }}
        camera={{ position: [0, 0, cameraZ], fov: baseFov }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[10, 10, 10]} intensity={0.8} />

        {dicePositions.map(({ id, position, dice }) => {
          let status;
          if (dice.isRolling) {
            status = DiceStatus.Rolling;
          } else if (dice.rolledNumber !== undefined) {
            status = DiceStatus.Idle;
          } else {
            status = DiceStatus.Rotating;
          }
          return (
            <group
              key={id}
              position={position}
              scale={[
                worldDimensions.diceScale,
                worldDimensions.diceScale,
                worldDimensions.diceScale,
              ]}
            >
              <DynamicDice
                diceConfig={dice}
                status={status}
                targetNumber={dice.rolledNumber}
              />
            </group>
          );
        })}
      </ThreeCanvas>
    );
  },
);
