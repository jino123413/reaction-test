import React, { useState, useRef, useEffect, useCallback } from 'react';
import { LightningIcon } from './BrandIcons';

type Phase = 'waiting' | 'ready' | 'go' | 'tapped' | 'early';

interface Props {
  onComplete: (trials: number[]) => void;
  onBack: () => void;
}

const TOTAL_ROUNDS = 5;
const MIN_DELAY = 2000;
const MAX_DELAY = 5000;

export function LightningTest({ onComplete, onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('waiting');
  const [round, setRound] = useState(1);
  const [lastTime, setLastTime] = useState<number | null>(null);
  const trialsRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const startReady = useCallback(() => {
    setPhase('ready');
    setLastTime(null);
    const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY);
    timerRef.current = setTimeout(() => {
      startRef.current = performance.now();
      setPhase('go');
    }, delay);
  }, []);

  const handleTap = useCallback(() => {
    if (phase === 'waiting') {
      startReady();
      return;
    }

    if (phase === 'ready') {
      clearTimer();
      setPhase('early');
      setTimeout(() => {
        setPhase('waiting');
      }, 1200);
      return;
    }

    if (phase === 'go') {
      const elapsed = Math.round(performance.now() - startRef.current);
      setLastTime(elapsed);
      trialsRef.current.push(elapsed);
      setPhase('tapped');

      if (trialsRef.current.length >= TOTAL_ROUNDS) {
        setTimeout(() => {
          onComplete([...trialsRef.current]);
        }, 800);
      }
      return;
    }

    if (phase === 'tapped') {
      setRound((r) => r + 1);
      startReady();
    }
  }, [phase, startReady, clearTimer, onComplete]);

  const areaClass =
    phase === 'go'
      ? 'test-area test-area--go'
      : phase === 'early'
        ? 'test-area test-area--early'
        : 'test-area test-area--waiting';

  return (
    <div className={areaClass} onClick={handleTap} onTouchEnd={(e) => { e.preventDefault(); handleTap(); }}>
      <button
        className="absolute top-4 left-4 z-10 text-white/70 text-sm px-3 py-1.5 rounded-lg bg-white/10"
        onClick={(e) => { e.stopPropagation(); clearTimer(); onBack(); }}
      >
        그만하기
      </button>

      <div className="test-round-indicator">
        {round} / {TOTAL_ROUNDS}
      </div>

      <div className="test-instruction">
        {phase === 'waiting' && (
          <>
            <div style={{ marginBottom: 16 }}><LightningIcon size={56} color="#FFFFFF" /></div>
            <div>화면을 터치하여 시작</div>
          </>
        )}
        {phase === 'ready' && '기다리세요...'}
        {phase === 'go' && (
          <>
            <div style={{ marginBottom: 8 }}><LightningIcon size={64} color="#FFFFFF" /></div>
            <div>지금!</div>
          </>
        )}
        {phase === 'early' && '너무 빨라요!'}
        {phase === 'tapped' && (
          <>
            <div className="test-time-display">{lastTime}ms</div>
            <div className="test-instruction--small">터치하여 다음</div>
          </>
        )}
      </div>
    </div>
  );
}
