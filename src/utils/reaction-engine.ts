import { TestMode, LightningLevel, TestResult } from '../types';
import { LIGHTNING_LEVELS } from '../data/lightning-levels';

/** 배열의 중앙값 */
export function median(arr: number[]): number {
  if (arr.length === 0) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0
    ? sorted[mid]
    : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

/** 배열의 평균 */
export function average(arr: number[]): number {
  if (arr.length === 0) return 0;
  return Math.round(arr.reduce((s, v) => s + v, 0) / arr.length);
}

/** 모드별 대표값 계산 */
export function computeValue(mode: TestMode, trials: number[]): number {
  if (mode === 'lightning') return median(trials);
  if (mode === 'precision') return average(trials);
  // sequence: 최고 레벨 = max
  return Math.max(...trials, 0);
}

/** 모드+값으로 번개 레벨 판정 */
export function getLevel(mode: TestMode, value: number): LightningLevel {
  for (const level of LIGHTNING_LEVELS) {
    if (mode === 'lightning' && value < level.lightningMax) return level;
    if (mode === 'precision' && value < level.precisionMax) return level;
    if (mode === 'sequence' && value >= level.sequenceMin) return level;
  }
  return LIGHTNING_LEVELS[LIGHTNING_LEVELS.length - 1];
}

/** 테스트 결과 생성 */
export function createResult(mode: TestMode, trials: number[]): TestResult {
  const value = computeValue(mode, trials);
  const level = getLevel(mode, value);
  return { mode, trials, value, level, timestamp: Date.now() };
}

/** 값이 더 좋은지 비교 (lower is better for lightning/precision, higher for sequence) */
export function isBetter(mode: TestMode, newVal: number, oldVal: number): boolean {
  if (mode === 'sequence') return newVal > oldVal;
  return newVal < oldVal;
}
