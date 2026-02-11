import React from 'react';
import { LIGHTNING_LEVELS } from '../data/lightning-levels';
import { LightningIcon } from './BrandIcons';

interface Props {
  open: boolean;
  onClose: () => void;
}

const MODE_COLUMNS = [
  { key: 'lightning', label: '번개 반응' },
  { key: 'precision', label: '정밀 터치' },
  { key: 'sequence', label: '순서 기억' },
] as const;

function formatCondition(level: typeof LIGHTNING_LEVELS[number], mode: string): string {
  if (mode === 'lightning') {
    return level.lightningMax === Infinity ? '500ms+' : `~${level.lightningMax}ms`;
  }
  if (mode === 'precision') {
    return level.precisionMax === Infinity ? '600ms+' : `~${level.precisionMax}ms`;
  }
  // sequence
  return level.sequenceMin === 0 ? 'Lv.3' : `Lv.${level.sequenceMin}+`;
}

export function LevelGuideModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="level-modal-overlay" onClick={onClose}>
      <div className="level-modal" onClick={(e) => e.stopPropagation()}>
        <div className="level-modal__header">
          <h3 className="level-modal__title">등급 가이드</h3>
          <button className="level-modal__close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="level-modal__list">
          {LIGHTNING_LEVELS.map((level) => (
            <div key={level.id} className="level-modal__row">
              <div className="level-modal__icon">
                <LightningIcon
                  size={28 * level.iconScale}
                  color={level.color}
                />
              </div>
              <div className="level-modal__info">
                <div className="level-modal__name" style={{ color: level.color }}>
                  {level.name}
                </div>
                <div className="level-modal__conditions">
                  {MODE_COLUMNS.map((col) => (
                    <span key={col.key} className="level-modal__cond">
                      {col.label} {formatCondition(level, col.key)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="level-modal__note">
          낮은 반응 시간 / 높은 기억 레벨일수록 상위 등급
        </p>
      </div>
    </div>
  );
}
