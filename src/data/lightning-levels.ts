import { LightningLevel } from '../types';

export const LIGHTNING_LEVELS: LightningLevel[] = [
  {
    id: 'transcend',
    name: '초월의 번개',
    color: '#FFD700',
    lightningMax: 150,
    precisionMax: 200,
    sequenceMin: 10,
    iconScale: 1.6,
  },
  {
    id: 'lightning',
    name: '빛나는 번개',
    color: '#7C3AED',
    lightningMax: 200,
    precisionMax: 280,
    sequenceMin: 8,
    iconScale: 1.35,
  },
  {
    id: 'flame',
    name: '타오르는 불꽃',
    color: '#F97316',
    lightningMax: 280,
    precisionMax: 350,
    sequenceMin: 6,
    iconScale: 1.15,
  },
  {
    id: 'wind',
    name: '빠른 바람',
    color: '#06B6D4',
    lightningMax: 350,
    precisionMax: 450,
    sequenceMin: 5,
    iconScale: 1.0,
  },
  {
    id: 'wave',
    name: '잔잔한 물결',
    color: '#3B82F6',
    lightningMax: 500,
    precisionMax: 600,
    sequenceMin: 4,
    iconScale: 0.85,
  },
  {
    id: 'rock',
    name: '단단한 바위',
    color: '#6B7280',
    lightningMax: Infinity,
    precisionMax: Infinity,
    sequenceMin: 0,
    iconScale: 0.7,
  },
];

export const MODE_INFO = {
  lightning: {
    name: '번개 반응',
    description: '초록색이 되면 탭!',
    icon: 'ri-flashlight-line',
    trials: 5,
  },
  precision: {
    name: '정밀 터치',
    description: '번개를 잡아라!',
    icon: 'ri-focus-3-line',
    trials: 10,
  },
  sequence: {
    name: '순서 기억',
    description: '번개 순서를 외워라!',
    icon: 'ri-grid-line',
    trials: 0, // dynamic
  },
} as const;
