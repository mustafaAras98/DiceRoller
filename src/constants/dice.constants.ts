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
