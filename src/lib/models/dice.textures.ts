import { TextureSet } from './dice.model';

export const DiceTextures: Record<string, TextureSet> = {
  emerald: {
    albedo: require('../../assets/DiceTexture/emerald/emerald_Albedo.jpg'),
    normal: require('../../assets/DiceTexture/emerald/emerald_Normal.jpg'),
    roughness: require('../../assets/DiceTexture/emerald/emerald_Roughness.jpg'),
    ao: require('../../assets/DiceTexture/emerald/emerald_AmbientOcclusion.jpg'),
    glossiness: require('../../assets/DiceTexture/emerald/emerald_Glossiness.jpg'),
    specular: require('../../assets/DiceTexture/emerald/emerald_Specular.jpg'),
  },
  fire: {
    albedo: require('../../assets/DiceTexture/fire/fire_Albedo.jpg'),
    normal: require('../../assets/DiceTexture/fire/fire_Normal.jpg'),
    roughness: require('../../assets/DiceTexture/fire/fire_Roughness.jpg'),
    ao: require('../../assets/DiceTexture/fire/fire_AmbientOcclusion.jpg'),
    glossiness: require('../../assets/DiceTexture/fire/fire_Glossiness.jpg'),
    specular: require('../../assets/DiceTexture/fire/fire_Specular.jpg'),
  },
  marble: {
    albedo: require('../../assets/DiceTexture/marble/marble_Albedo.jpg'),
    normal: require('../../assets/DiceTexture/marble/marble_Normal.jpg'),
    roughness: require('../../assets/DiceTexture/marble/marble_Roughness.jpg'),
    ao: require('../../assets/DiceTexture/marble/marble_AmbientOcclusion.jpg'),
    glossiness: require('../../assets/DiceTexture/marble/marble_Glossiness.jpg'),
    specular: require('../../assets/DiceTexture/marble/marble_Specular.jpg'),
  },
  wood: {
    albedo: require('../../assets/DiceTexture/wood/wood_Albedo.jpg'),
    normal: require('../../assets/DiceTexture/wood/wood_Normal.jpg'),
    roughness: require('../../assets/DiceTexture/wood/wood_Roughness.jpg'),
    ao: require('../../assets/DiceTexture/wood/wood_AmbientOcclusion.jpg'),
    glossiness: require('../../assets/DiceTexture/wood/wood_Glossiness.jpg'),
    specular: require('../../assets/DiceTexture/wood/wood_Specular.jpg'),
  },
};

export const DiceNumbers: Record<string, string> = {
  1: require('../../assets/Numbers/1.png'),
  2: require('../../assets/Numbers/2.png'),
  3: require('../../assets/Numbers/3.png'),
  4: require('../../assets/Numbers/4.png'),
  5: require('../../assets/Numbers/5.png'),
  6: require('../../assets/Numbers/6.png'),
  7: require('../../assets/Numbers/7.png'),
  8: require('../../assets/Numbers/8.png'),
  9: require('../../assets/Numbers/9.png'),
  10: require('../../assets/Numbers/10.png'),
  11: require('../../assets/Numbers/11.png'),
  12: require('../../assets/Numbers/12.png'),
  13: require('../../assets/Numbers/13.png'),
  14: require('../../assets/Numbers/14.png'),
  15: require('../../assets/Numbers/15.png'),
  16: require('../../assets/Numbers/16.png'),
  17: require('../../assets/Numbers/17.png'),
  18: require('../../assets/Numbers/18.png'),
  19: require('../../assets/Numbers/19.png'),
  20: require('../../assets/Numbers/20.png'),
};
