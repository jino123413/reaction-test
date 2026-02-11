export type Screen = 'home' | 'test' | 'result' | 'profile';

export type TestMode = 'lightning' | 'precision' | 'sequence';

export interface LightningLevel {
  id: string;
  name: string;
  color: string;
  /** 번개 반응 ms 상한 (미만) */
  lightningMax: number;
  /** 정밀 터치 ms 상한 (미만) */
  precisionMax: number;
  /** 순서 기억 레벨 하한 (이상) */
  sequenceMin: number;
  iconScale: number;
}

export interface TestResult {
  mode: TestMode;
  /** 개별 시행 결과 (ms 또는 레벨) */
  trials: number[];
  /** 최종 대표값 (ms 또는 레벨) */
  value: number;
  /** 판정된 레벨 */
  level: LightningLevel;
  timestamp: number;
}

export interface ModeRecord {
  bestValue: number;
  bestLevel: LightningLevel;
  history: TestResult[];
}

export interface StorageData {
  lightning?: ModeRecord;
  precision?: ModeRecord;
  sequence?: ModeRecord;
}
