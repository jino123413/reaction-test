import React from 'react';
import { TestMode } from '../types';
import { LightningTest } from './LightningTest';
import { PrecisionTest } from './PrecisionTest';
import { SequenceTest } from './SequenceTest';

interface Props {
  mode: TestMode;
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

export function TestScreen({ mode, onComplete, onBack }: Props) {
  switch (mode) {
    case 'lightning':
      return <LightningTest onComplete={onComplete} onBack={onBack} />;
    case 'precision':
      return <PrecisionTest onComplete={onComplete} onBack={onBack} />;
    case 'sequence':
      return <SequenceTest onComplete={onComplete} onBack={onBack} />;
  }
}
