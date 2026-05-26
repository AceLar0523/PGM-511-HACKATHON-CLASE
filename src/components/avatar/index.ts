/**
 * components/avatar/index.ts
 * Barrel de exportaciones del módulo avatar.
 */

export { AvatarHead3D }          from './AvatarHead3D'
export { AvatarViewport3D }      from './AvatarViewport3D'
export { AvatarControlsPanel }   from './AvatarControlsPanel'

export type { AvatarHead3DProps, EyesType, MouthType, HairStyle } from './AvatarHead3D'
export type { AvatarConfig }     from './AvatarControlsPanel'

// ─── Paletas ─────────────────────────────────────────────────────────────────

export const EYES: EyesType[]  = ['Normal', 'Guiño', 'Alegre', 'Triste']
export const MOUTHS: MouthType[] = ['Sonrisa', 'Risa', 'Triste', 'Beso', 'Abierta']
export const HAIRS: HairStyle[] = ['Normal', 'Corto', 'Largo', 'Mohawk', 'Pixie', 'Calvo']

export const EYE_COLORS  = ['#3d5a80', '#5c4033', '#2e7d32', '#7b1fa2', '#616161', '#0288d1']
export const HAIR_COLORS = ['#1a0a00', '#5c3317', '#b5651d', '#f4a460', '#e0c080', '#c0c0c0', '#111111', '#e53935']
export const SKIN_COLORS = ['#FDBCB4', '#F0A07A', '#C68642', '#8D5524', '#4a2c17']
export const SHIRT_COLORS = ['#1565C0', '#c62828', '#2e7d32', '#e65100', '#4a148c', '#37474f', '#f9a825', '#ffffff']

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function nextInList<T>(list: T[], current: T): T {
  const idx = list.indexOf(current)
  return list[(idx + 1) % list.length]
}

export function randomItem<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)]
}

// ─── Config inicial ───────────────────────────────────────────────────────────

import type { AvatarConfig } from './AvatarControlsPanel'
import type { EyesType, MouthType, HairStyle } from './AvatarHead3D'

export const INITIAL_CONFIG: AvatarConfig = {
  skinColor:  '#F0A07A',
  hairColor:  '#1a0a00',
  shirtColor: '#1565C0',
  eyeColor:   '#3d5a80',
  eyesType:   'Normal',
  mouthType:  'Sonrisa',
  hairStyle:  'Normal',
  hasBeard:   false,
}