import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GridIcon } from './BrandIcons';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const CELLS = 9;
const FLASH_DURATION = 500;
const FLASH_GAP = 300;
const START_LENGTH = 3;

type GamePhase = 'idle' | 'showing' | 'input' | 'correct' | 'wrong';

export function SequenceTest({ onComplete, onBack }: Props) {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [level, setLevel] = useState(START_LENGTH);
  const [flashingCell, setFlashingCell] = useState(-1);
  const [inputIndex, setInputIndex] = useState(0);
  const [cellFeedback, setCellFeedback] = useState<{ cell: number; type: 'correct' | 'wrong' } | null>(null);
  const sequenceRef = useRef<number[]>([]);
  const maxLevelRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showingRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const generateSequence = useCallback((length: number): number[] => {
    const seq: number[] = [];
    for (let i = 0; i < length; i++) {
      let next: number;
      do {
        next = Math.floor(Math.random() * CELLS);
      } while (seq.length > 0 && next === seq[seq.length - 1]);
      seq.push(next);
    }
    return seq;
  }, []);

  const showSequence = useCallback((seq: number[]) => {
    setPhase('showing');
    showingRef.current = true;
    let i = 0;

    const showNext = () => {
      if (!showingRef.current) return;
      if (i >= seq.length) {
        setFlashingCell(-1);
        setPhase('input');
        setInputIndex(0);
        return;
      }
      setFlashingCell(seq[i]);
      timerRef.current = setTimeout(() => {
        setFlashingCell(-1);
        i++;
        timerRef.current = setTimeout(showNext, FLASH_GAP);
      }, FLASH_DURATION);
    };

    timerRef.current = setTimeout(showNext, 600);
  }, []);

  const startLevel = useCallback(
    (lvl: number) => {
      setLevel(lvl);
      setCellFeedback(null);
      const seq = generateSequence(lvl);
      sequenceRef.current = seq;
      showSequence(seq);
    },
    [generateSequence, showSequence]
  );

  const startGame = useCallback(() => {
    maxLevelRef.current = 0;
    startLevel(START_LENGTH);
  }, [startLevel]);

  const handleCellTap = useCallback(
    (index: number) => {
      if (phase !== 'input') return;

      const expected = sequenceRef.current[inputIndex];

      if (index === expected) {
        setCellFeedback({ cell: index, type: 'correct' });
        setTimeout(() => setCellFeedback(null), 200);

        const nextIndex = inputIndex + 1;
        if (nextIndex >= sequenceRef.current.length) {
          // completed this level
          const newLevel = level + 1;
          maxLevelRef.current = Math.max(maxLevelRef.current, level);
          setPhase('correct');
          setTimeout(() => {
            startLevel(newLevel);
          }, 600);
        } else {
          setInputIndex(nextIndex);
        }
      } else {
        // wrong
        maxLevelRef.current = Math.max(maxLevelRef.current, level - 1);
        setCellFeedback({ cell: index, type: 'wrong' });
        setPhase('wrong');
        setTimeout(() => {
          const finalLevel = Math.max(maxLevelRef.current, START_LENGTH - 1);
          onComplete([finalLevel]);
        }, 1000);
      }
    },
    [phase, inputIndex, level, startLevel, onComplete]
  );

  const handleBack = useCallback(() => {
    showingRef.current = false;
    clearTimer();
    onBack();
  }, [clearTimer, onBack]);

  if (phase === 'idle') {
    return (
      <div
        className="test-area test-area--waiting"
        onClick={startGame}
        onTouchEnd={(e) => { e.preventDefault(); startGame(); }}
      >
        <button
          className="absolute top-4 left-4 z-10 text-white/70 text-sm px-3 py-1.5 rounded-lg bg-white/10"
          onClick={(e) => { e.stopPropagation(); onBack(); }}
        >
          그만하기
        </button>
        <div className="test-instruction">
          <div style={{ marginBottom: 16 }}><GridIcon size={56} color="#FFFFFF" /></div>
          <div>번개가 빛나는 순서를 기억하세요</div>
          <div className="test-instruction--small">터치하여 시작</div>
        </div>
      </div>
    );
  }

  return (
    <div className="sequence-container">
      <button
        className="absolute top-4 left-4 z-10 text-sm px-3 py-1.5 rounded-lg"
        style={{ color: 'var(--text-tertiary)', background: 'var(--surface)' }}
        onClick={handleBack}
      >
        그만하기
      </button>

      <div className="sequence-level">
        레벨 {level - START_LENGTH + 1}
      </div>

      <div className="sequence-status">
        {phase === 'showing' && '순서를 기억하세요...'}
        {phase === 'input' && `${inputIndex + 1} / ${sequenceRef.current.length} 번째를 터치`}
        {phase === 'correct' && '정답!'}
        {phase === 'wrong' && '틀렸습니다!'}
      </div>

      <div className="sequence-grid">
        {Array.from({ length: CELLS }, (_, i) => {
          let cellClass = 'sequence-cell';
          if (flashingCell === i) cellClass += ' sequence-cell--flash';
          if (cellFeedback?.cell === i && cellFeedback.type === 'correct') cellClass += ' sequence-cell--correct';
          if (cellFeedback?.cell === i && cellFeedback.type === 'wrong') cellClass += ' sequence-cell--wrong';

          return (
            <div
              key={i}
              className={cellClass}
              onClick={() => handleCellTap(i)}
              onTouchEnd={(e) => { e.preventDefault(); handleCellTap(i); }}
            />
          );
        })}
      </div>
    </div>
  );
}
