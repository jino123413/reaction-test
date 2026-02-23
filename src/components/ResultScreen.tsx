import React, { useState } from 'react';
import { TestResult } from '../types';
import { LightningIcon } from './BrandIcons';
import { LevelGuideModal } from './LevelGuideModal';
import BannerAd from './BannerAd';

interface Props {
  result: TestResult;
  onRetry: () => void;
  onOtherMode: () => void;
  onProfile: () => void;
}

function getDescriptorLine(result: TestResult): string {
  if (result.mode === 'lightning') return `중앙값 ${result.value}ms`;
  if (result.mode === 'precision') return `평균 ${result.value}ms`;
  return `레벨 ${result.value}`;
}

function getTrialLabel(result: TestResult, val: number, idx: number): string {
  if (result.mode === 'sequence') return `${idx + 1}단계`;
  return `${val}ms`;
}

export function ResultScreen({ result, onRetry, onOtherMode, onProfile }: Props) {
  const [showGuide, setShowGuide] = useState(false);
  const { level, trials, mode } = result;

  // For bar widths: normalize relative to the max trial value
  const isSequence = mode === 'sequence';
  const maxTrial = isSequence
    ? Math.max(...trials, 1)
    : Math.max(...trials, 1);

  return (
    <div className="result-screen">
      {/* Hero */}
      <div className="result-hero">
        <div
          className="result-bolt"
          style={{ filter: `drop-shadow(0 0 20px ${level.color}60)` }}
        >
          <LightningIcon
            size={80 * level.iconScale}
            color={level.color}
          />
        </div>
        <div className="result-level-name" style={{ color: level.color }}>
          {level.name}
        </div>
        <div className="result-detail">
          {getDescriptorLine(result)}
        </div>
        <button className="btn-level-guide" style={{ marginTop: 12 }} onClick={() => setShowGuide(true)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="7" cy="4.5" r="0.75" fill="currentColor" />
          </svg>
          등급 가이드
        </button>
      </div>

      <LevelGuideModal open={showGuide} onClose={() => setShowGuide(false)} />

      {/* Trial Chart */}
      <div className="trial-chart">
        <div className="trial-chart__title">시행별 기록</div>
        <div>
          {trials.map((val, i) => {
            const widthPct = (val / maxTrial) * 100;

            return (
              <div key={i} className="trial-bar-row">
                <div className="trial-bar-label">{i + 1}</div>
                <div className="trial-bar-track">
                  <div
                    className="trial-bar-fill"
                    style={{
                      width: `${Math.max(widthPct, 12)}%`,
                      background: level.color,
                    }}
                  >
                    {getTrialLabel(result, val, i)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="result-buttons">
        <button className="btn-primary" onClick={onRetry}>
          다시 도전
        </button>
        <button className="btn-secondary" onClick={onOtherMode}>
          다른 모드
        </button>
      </div>

      {/* Profile */}
      <button className="btn-profile" onClick={onProfile}>
        <span>종합 프로필</span>
        <span className="ad-badge">AD</span>
      </button>
      <p className="ad-notice">광고 시청 후 종합 프로필을 확인할 수 있어요</p>

      {/* Banner Ad */}
      <div style={{ marginTop: 16, paddingBottom: 8 }}>
        <BannerAd adGroupId="ait.v2.live.8cca76c8f3d84037" />
      </div>
    </div>
  );
}
