import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LightningIcon, TargetIcon } from './BrandIcons';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const TOTAL_ROUNDS = 10;
const TIMEOUT_MS = 2000;
const PENALTY_MS = 200;
const CELLS = 9;

type CellFeedback = 'hit' | 'miss' | null;

function randomPosition(exclude: number): number {
  let pos: number;
  do {
    pos = Math.floor(Math.random() * CELLS);
  } while (pos === exclude);
  return pos;
}

export function PrecisionTest({ onComplete, onBack }: Props) {
  const [round, setRound] = useState(0);
  const [activeCell, setActiveCell] = useState(-1);
  const [feedback, setFeedback] = useState<{ cell: number; type: CellFeedback }>({ cell: -1, type: null });
  const [started, setStarted] = useState(false);
  const [showResult, setShowResult] = useState<number | null>(null);
  const trialsRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevPosRef = useRef(-1);
  const processingRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const nextRound = useCallback(() => {
    processingRef.current = false;
    const currentRound = trialsRef.current.length;
    if (currentRound >= TOTAL_ROUNDS) {
      onComplete([...trialsRef.current]);
      return;
    }
    setShowResult(null);
    setFeedback({ cell: -1, type: null });
    const pos = randomPosition(prevPosRef.current);
    prevPosRef.current = pos;
    setActiveCell(pos);
    setRound(currentRound + 1);
    startRef.current = performance.now();

    timerRef.current = setTimeout(() => {
      // timeout - penalty
      trialsRef.current.push(TIMEOUT_MS + PENALTY_MS);
      setFeedback({ cell: pos, type: 'miss' });
      setActiveCell(-1);
      setShowResult(TIMEOUT_MS + PENALTY_MS);
      setTimeout(() => nextRound(), 600);
    }, TIMEOUT_MS);
  }, [clearTimer, onComplete]);

  const start = useCallback(() => {
    setStarted(true);
    trialsRef.current = [];
    prevPosRef.current = -1;
    nextRound();
  }, [nextRound]);

  const handleCellTap = useCallback(
    (index: number) => {
      if (!started || activeCell === -1 || processingRef.current) return;
      processingRef.current = true;
      clearTimer();

      if (index === activeCell) {
        const elapsed = Math.round(performance.now() - startRef.current);
        trialsRef.current.push(elapsed);
        setFeedback({ cell: index, type: 'hit' });
        setActiveCell(-1);
        setShowResult(elapsed);
        setTimeout(() => nextRound(), 500);
      } else {
        const elapsed = Math.round(performance.now() - startRef.current);
        const penalized = elapsed + PENALTY_MS;
        trialsRef.current.push(penalized);
        setFeedback({ cell: index, type: 'miss' });
        setActiveCell(-1);
        setShowResult(penalized);
        setTimeout(() => nextRound(), 500);
      }
    },
    [started, activeCell, clearTimer, nextRound]
  );

  if (!started) {
    return (
      <div className="test-area test-area--waiting" onClick={start} onTouchEnd={(e) => { e.preventDefault(); start(); }}>
        <button
          className="absolute top-4 left-4 z-10 text-white/70 text-sm px-3 py-1.5 rounded-lg bg-white/10"
          onClick={(e) => { e.stopPropagation(); onBack(); }}
        >
          그만하기
        </button>
        <div className="test-instruction">
          <div style={{ marginBottom: 16 }}><TargetIcon size={56} color="#FFFFFF" /></div>
          <div>번개가 나타나면 빠르게 터치!</div>
          <div className="test-instruction--small">터치하여 시작</div>
        </div>
      </div>
    );
  }

  return (
    <div className="precision-container">
      <button
        className="absolute top-4 left-4 z-10 text-sm px-3 py-1.5 rounded-lg"
        style={{ color: 'var(--text-tertiary)', background: 'var(--surface)' }}
        onClick={onBack}
      >
        그만하기
      </button>

      <div className="precision-header">
        <span style={{ fontFamily: 'var(--font-main)', fontSize: 14, fontWeight: 500, color: 'var(--text-secondary)', background: 'var(--surface)', padding: '4px 14px', borderRadius: 20 }}>
          {round} / {TOTAL_ROUNDS}
        </span>
        {showResult !== null && (
          <span style={{ fontFamily: 'var(--font-main)', fontSize: 20, fontWeight: 700, color: 'var(--primary)' }}>
            {showResult}ms
          </span>
        )}
      </div>

      <div className="precision-grid">
        {Array.from({ length: CELLS }, (_, i) => {
          let cellClass = 'precision-cell';
          if (i === activeCell) cellClass += ' precision-cell--active';
          if (feedback.cell === i && feedback.type === 'hit') cellClass += ' precision-cell--hit';
          if (feedback.cell === i && feedback.type === 'miss') cellClass += ' precision-cell--miss';

          return (
            <div
              key={i}
              className={cellClass}
              onClick={() => handleCellTap(i)}
              onTouchEnd={(e) => { e.preventDefault(); handleCellTap(i); }}
            >
              {i === activeCell && <LightningIcon size={36} color="#FFFFFF" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
