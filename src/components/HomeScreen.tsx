import React, { useState } from 'react';
import { TestMode, StorageData } from '../types';
import { MODE_INFO } from '../data/lightning-levels';
import { LightningIcon, TargetIcon, GridIcon, SparkIcon } from './BrandIcons';
import { LevelGuideModal } from './LevelGuideModal';

interface Props {
  onStartTest: (mode: TestMode) => void;
  onOpenProfile: () => void;
  records: StorageData;
}

const MODE_ICONS: Record<TestMode, React.FC<{ size?: number; color?: string; className?: string }>> = {
  lightning: LightningIcon,
  precision: TargetIcon,
  sequence: GridIcon,
};

const MODES: TestMode[] = ['lightning', 'precision', 'sequence'];

export function HomeScreen({ onStartTest, onOpenProfile, records }: Props) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="home-screen">
      {/* Hero */}
      <div className="hero-section">
        <div className="hero-bolt">
          <LightningIcon size={72} color="#7C3AED" />
          <SparkIcon size={14} color="#A78BFA" className="spark spark-1" />
          <SparkIcon size={10} color="#7C3AED" className="spark spark-2" />
          <SparkIcon size={12} color="#A78BFA" className="spark spark-3" />
        </div>
        <h1 className="hero-title">번개손</h1>
        <p className="hero-subtitle">당신의 반응 속도를 측정해보세요</p>
        <button className="btn-level-guide" onClick={() => setShowGuide(true)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 6v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="7" cy="4.5" r="0.75" fill="currentColor" />
          </svg>
          등급 가이드
        </button>
      </div>

      <LevelGuideModal open={showGuide} onClose={() => setShowGuide(false)} />

      {/* Mode Cards */}
      <div className="mode-cards">
        {MODES.map((mode) => {
          const info = MODE_INFO[mode];
          const record = records[mode];
          const Icon = MODE_ICONS[mode];

          return (
            <button
              key={mode}
              className="mode-card"
              onClick={() => onStartTest(mode)}
            >
              <div className="mode-card__icon">
                <Icon size={32} color={record ? record.bestLevel.color : '#7C3AED'} />
              </div>
              <div className="mode-card__info">
                <div className="mode-card__name">{info.name}</div>
                <div className="mode-card__desc">{info.description}</div>
                {record && (
                  <div
                    className="mode-card__badge"
                    style={{ background: `${record.bestLevel.color}18`, color: record.bestLevel.color }}
                  >
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: record.bestLevel.color,
                        display: 'inline-block',
                      }}
                    />
                    {record.bestLevel.name}
                  </div>
                )}
              </div>
              <div className="mode-card__arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>

      {/* Profile Button */}
      <div style={{ width: '100%', marginTop: 8 }}>
        <button className="btn-profile" onClick={onOpenProfile}>
          <span>종합 프로필 보기</span>
          <span className="ad-badge">AD</span>
        </button>
        <p className="ad-notice">광고 시청 후 프로필을 확인할 수 있어요</p>
      </div>
    </div>
  );
}
