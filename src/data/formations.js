// formations.js — Formation configurations for Build XI feature.
// positions are expressed as { x: 0-100%, y: 0-100% } from top (goalkeeper end)

export const formations = {
  '4-3-3': {
    label: '4-3-3',
    positions: [
      // GK
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      // DEF
      { id: 'rb', label: 'RB', x: 80, y: 72 },
      { id: 'rcb', label: 'CB', x: 63, y: 72 },
      { id: 'lcb', label: 'CB', x: 37, y: 72 },
      { id: 'lb', label: 'LB', x: 20, y: 72 },
      // MID
      { id: 'rcm', label: 'CM', x: 68, y: 52 },
      { id: 'cm', label: 'CM', x: 50, y: 48 },
      { id: 'lcm', label: 'CM', x: 32, y: 52 },
      // FWD
      { id: 'rw', label: 'RW', x: 78, y: 22 },
      { id: 'st', label: 'ST', x: 50, y: 16 },
      { id: 'lw', label: 'LW', x: 22, y: 22 },
    ],
  },
  '4-2-3-1': {
    label: '4-2-3-1',
    positions: [
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      { id: 'rb', label: 'RB', x: 80, y: 72 },
      { id: 'rcb', label: 'CB', x: 63, y: 72 },
      { id: 'lcb', label: 'CB', x: 37, y: 72 },
      { id: 'lb', label: 'LB', x: 20, y: 72 },
      { id: 'rdm', label: 'CDM', x: 62, y: 58 },
      { id: 'ldm', label: 'CDM', x: 38, y: 58 },
      { id: 'ram', label: 'CAM', x: 72, y: 36 },
      { id: 'cam', label: 'CAM', x: 50, y: 32 },
      { id: 'lam', label: 'CAM', x: 28, y: 36 },
      { id: 'st', label: 'ST', x: 50, y: 16 },
    ],
  },
  '3-5-2': {
    label: '3-5-2',
    positions: [
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      { id: 'rcb', label: 'CB', x: 68, y: 74 },
      { id: 'cb', label: 'CB', x: 50, y: 74 },
      { id: 'lcb', label: 'CB', x: 32, y: 74 },
      { id: 'rwb', label: 'RWB', x: 85, y: 52 },
      { id: 'rcm', label: 'CM', x: 67, y: 50 },
      { id: 'cm', label: 'CM', x: 50, y: 46 },
      { id: 'lcm', label: 'CM', x: 33, y: 50 },
      { id: 'lwb', label: 'LWB', x: 15, y: 52 },
      { id: 'rst', label: 'ST', x: 63, y: 20 },
      { id: 'lst', label: 'ST', x: 37, y: 20 },
    ],
  },
  '4-4-2': {
    label: '4-4-2',
    positions: [
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      { id: 'rb', label: 'RB', x: 80, y: 72 },
      { id: 'rcb', label: 'CB', x: 63, y: 72 },
      { id: 'lcb', label: 'CB', x: 37, y: 72 },
      { id: 'lb', label: 'LB', x: 20, y: 72 },
      { id: 'rm', label: 'RM', x: 80, y: 48 },
      { id: 'rcm', label: 'CM', x: 62, y: 48 },
      { id: 'lcm', label: 'CM', x: 38, y: 48 },
      { id: 'lm', label: 'LM', x: 20, y: 48 },
      { id: 'rst', label: 'ST', x: 63, y: 20 },
      { id: 'lst', label: 'ST', x: 37, y: 20 },
    ],
  },
  '4-1-4-1': {
    label: '4-1-4-1',
    positions: [
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      { id: 'rb', label: 'RB', x: 80, y: 72 },
      { id: 'rcb', label: 'CB', x: 63, y: 72 },
      { id: 'lcb', label: 'CB', x: 37, y: 72 },
      { id: 'lb', label: 'LB', x: 20, y: 72 },
      { id: 'cdm', label: 'CDM', x: 50, y: 60 },
      { id: 'rm', label: 'RM', x: 80, y: 42 },
      { id: 'rcm', label: 'CM', x: 62, y: 42 },
      { id: 'lcm', label: 'CM', x: 38, y: 42 },
      { id: 'lm', label: 'LM', x: 20, y: 42 },
      { id: 'st', label: 'ST', x: 50, y: 16 },
    ],
  },
  '4-5-1': {
    label: '4-5-1',
    positions: [
      { id: 'gk', label: 'GK', x: 50, y: 88 },
      { id: 'rb', label: 'RB', x: 80, y: 72 },
      { id: 'rcb', label: 'CB', x: 63, y: 72 },
      { id: 'lcb', label: 'CB', x: 37, y: 72 },
      { id: 'lb', label: 'LB', x: 20, y: 72 },
      { id: 'rm', label: 'RM', x: 83, y: 48 },
      { id: 'rcm', label: 'CM', x: 66, y: 50 },
      { id: 'cm', label: 'CM', x: 50, y: 46 },
      { id: 'lcm', label: 'CM', x: 34, y: 50 },
      { id: 'lm', label: 'LM', x: 17, y: 48 },
      { id: 'st', label: 'ST', x: 50, y: 16 },
    ],
  },
}

export const formationKeys = Object.keys(formations)
