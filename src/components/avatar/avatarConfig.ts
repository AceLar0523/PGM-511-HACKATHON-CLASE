export type AvatarConfig = {
  size: number
  eyesType: 'Round' | 'Eyeshadow' | 'Eyes' | 'Smiling'
  backgroundType: 'Circle' | 'Square' | 'Rounded'
  backgroundColor: string
  skinColor: string
  earType: 'Round' | 'WithEarLobe'
  earRingType: 'None' | 'Stud' | 'Hoop'
  mouthType: 'Nervous' | 'Pucker' | 'Frown' | 'Sad' | 'Smirk' | 'Smile' | 'Surprised' | 'Laughing'
  hairType: 'Fonze' | 'MrT' | 'Doug' | 'Danny' | 'Full' | 'Turban' | 'Pixie' | 'Bald'
  hairColor: string
  noseType: 'Round' | 'Pointed' | 'Curved'
  eyebrowsType: 'Up' | 'Down' | 'EyeLashesUp' | 'EyeLashesDown'
  glassesType: 'None' | 'Round' | 'Square'
  facialHairType: 'None' | 'Stubble' | 'Beard'
  shirtType: 'Collared' | 'Crew' | 'Open'
  shirtColor: string
  collarColor: string
}

export const EYES: AvatarConfig['eyesType'][] = ['Round', 'Eyeshadow', 'Eyes', 'Smiling']
export const MOUTHS: AvatarConfig['mouthType'][] = [
  'Smile',
  'Laughing',
  'Smirk',
  'Surprised',
  'Nervous',
  'Pucker',
  'Sad',
  'Frown',
]
export const HAIR: AvatarConfig['hairType'][] = ['Full', 'Pixie', 'Danny', 'Doug', 'Fonze', 'MrT', 'Turban', 'Bald']
export const SKINS = ['#f7d7c1', '#e7ba96', '#cc8f66', '#8c5e3c']
export const SHIRTS = ['#2f5d8a', '#5e8a2f', '#8a2f59', '#1f3f5f']
export const BACKGROUNDS = ['#f6de8d', '#f0b36d', '#d87f71', '#88a4d1']

export const INITIAL_CONFIG: AvatarConfig = {
  size: 280,
  eyesType: 'Smiling',
  backgroundType: 'Rounded',
  backgroundColor: '#f6de8d',
  skinColor: '#e7ba96',
  earType: 'Round',
  earRingType: 'None',
  mouthType: 'Smile',
  hairType: 'Full',
  hairColor: '#2d1f1a',
  noseType: 'Round',
  eyebrowsType: 'Up',
  glassesType: 'Round',
  facialHairType: 'None',
  shirtType: 'Collared',
  shirtColor: '#2f5d8a',
  collarColor: '#f7f7f7',
}
