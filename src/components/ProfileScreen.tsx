import React, { useState, useCallback } from 'react';
import { TestMode, StorageData } from '../types';
import { LIGHTNING_LEVELS, MODE_INFO } from '../data/lightning-levels';
import { LightningIcon, TargetIcon, GridIcon } from './BrandIcons';

interface Props {
  records: StorageData;
  onBack: () => void;
  onStartTest: (mode: TestMode) => void;
}

const MODES: TestMode[] = ['lightning', 'precision', 'sequence'];

const MODE_ICONS: Record<TestMode, React.FC<{ size?: number; color?: string; className?: string }>> = {
  lightning: LightningIcon,
  precision: TargetIcon,
  sequence: GridIcon,
};

/** Map level id to 0-5 scale for radar chart */
function levelToScale(levelId: string): number {
  const idx = LIGHTNING_LEVELS.findIndex((l) => l.id === levelId);
  if (idx === -1) return 0;
  // transcend=0 in array → scale 5, rock=5 in array → scale 0
  return LIGHTNING_LEVELS.length - 1 - idx;
}

/** Generate radar triangle points for SVG (equilateral triangle layout) */
function getRadarPoints(records: StorageData): { filled: string; labels: { x: number; y: number; mode: TestMode }[] } {
  const cx = 120;
  const cy = 120;
  const maxR = 85;
  const angles = [-90, 150, 30]; // top, bottom-left, bottom-right in degrees

  const scales = MODES.map((mode) => {
    const rec = records[mode];
    if (!rec) return 0;
    return levelToScale(rec.bestLevel.id);
  });

  const maxScale = 5;

  const points = scales.map((s, i) => {
    const r = (s / maxScale) * maxR;
    const angle = (angles[i] * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  });

  const labelPoints = angles.map((a, i) => {
    const lr = maxR + 24;
    const angle = (a * Math.PI) / 180;
    return {
      x: cx + lr * Math.cos(angle),
      y: cy + lr * Math.sin(angle),
      mode: MODES[i],
    };
  });

  return {
    filled: points.map((p) => `${p.x},${p.y}`).join(' '),
    labels: labelPoints,
  };
}

/** Build grid lines for radar chart (3 concentric triangles) */
function getRadarGrid(): string[] {
  const cx = 120;
  const cy = 120;
  const maxR = 85;
  const angles = [-90, 150, 30];

  return [1, 2, 3, 4, 5].map((level) => {
    const r = (level / 5) * maxR;
    const pts = angles.map((a) => {
      const angle = (a * Math.PI) / 180;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    });
    return pts.join(' ');
  });
}

/** Build trend line SVG path from history values */
function buildTrendPath(values: number[], width: number, height: number, mode: TestMode): string {
  if (values.length < 2) return '';

  // For lightning/precision lower is better, for sequence higher is better
  const isInverted = mode !== 'sequence';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const pad = 8;
  const usableW = width - pad * 2;
  const usableH = height - pad * 2;

  return values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * usableW;
      let normalized = (v - min) / range;
      if (isInverted) normalized = 1 - normalized; // flip: lower = higher on chart
      const y = pad + (1 - normalized) * usableH;
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function ProfileScreen({ records, onBack, onStartTest }: Props) {
  const [shareComplete, setShareComplete] = useState(false);
  const radar = getRadarPoints(records);
  const gridLines = getRadarGrid();
  const hasAnyRecord = MODES.some((m) => records[m]);

  const handleShare = useCallback(async () => {
    const lines = MODES.map((mode) => {
      const rec = records[mode];
      const label = MODE_INFO[mode].name;
      return rec ? `${label}: ${rec.bestLevel.name}` : `${label}: --`;
    });
    const shareText = `번개손 종합 프로필\n${lines.join(' | ')}`;

    try {
      const { share, getTossShareLink } = await import('@apps-in-toss/web-framework');
      const tossLink = await getTossShareLink('intoss://reaction-test/home');
      await share({ message: `${shareText}\n${tossLink}` });
    } catch {
      try {
        if (navigator.share) {
          await navigator.share({ title: '번개손', text: shareText });
        } else {
          await navigator.clipboard.writeText(shareText);
          setShareComplete(true);
          setTimeout(() => setShareComplete(false), 2000);
        }
      } catch {}
    }
  }, [records]);
  const cx = 120;
  const cy = 120;
  const maxR = 85;
  const axisAngles = [-90, 150, 30];

  return (
    <div className="profile-screen">
      <button className="profile-back-btn" onClick={onBack}>
        <i className="ri-arrow-left-s-line" />
      </button>
      <h2 className="profile-title">종합 프로필</h2>

      {/* Radar Chart */}
      <div className="radar-chart">
        <svg viewBox="0 0 240 240" className="radar-chart__svg">
          {/* Grid */}
          {gridLines.map((pts, i) => (
            <polygon
              key={i}
              points={pts}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="1"
              opacity={0.5 + i * 0.1}
            />
          ))}

          {/* Axes */}
          {axisAngles.map((a, i) => {
            const angle = (a * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + maxR * Math.cos(angle)}
                y2={cy + maxR * Math.sin(angle)}
                stroke="#E5E7EB"
                strokeWidth="1"
              />
            );
          })}

          {/* Filled area */}
          {hasAnyRecord && (
            <polygon
              points={radar.filled}
              fill="#7C3AED"
              fillOpacity="0.2"
              stroke="#7C3AED"
              strokeWidth="2"
            />
          )}

          {/* Data points */}
          {hasAnyRecord &&
            radar.filled.split(' ').map((pt, i) => {
              const [x, y] = pt.split(',').map(Number);
              const rec = records[MODES[i]];
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="5"
                  fill={rec ? rec.bestLevel.color : '#D1D5DB'}
                  stroke="white"
                  strokeWidth="2"
                />
              );
            })}

          {/* Labels */}
          {radar.labels.map((lbl, i) => (
            <text
              key={i}
              x={lbl.x}
              y={lbl.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="11"
              fill="#6B7280"
              fontFamily="var(--font)"
            >
              {MODE_INFO[lbl.mode].name}
            </text>
          ))}
        </svg>
      </div>

      {/* Mode Summary Cards */}
      <div className="mode-summary">
        {MODES.map((mode) => {
          const rec = records[mode];
          const Icon = MODE_ICONS[mode];

          return (
            <div key={mode} className="mode-summary-card">
              <Icon size={24} color={rec ? rec.bestLevel.color : '#D1D5DB'} />
              <div className="mode-summary-card__icon">{MODE_INFO[mode].name}</div>
              {rec ? (
                <div className="mode-summary-card__level" style={{ color: rec.bestLevel.color }}>
                  <span
                    className="mode-summary-card__dot"
                    style={{ background: rec.bestLevel.color }}
                  />
                  {rec.bestLevel.name}
                </div>
              ) : (
                <div className="mode-summary-card__level">--</div>
              )}
            </div>
          );
        })}
      </div>

      {/* History Section */}
      <div className="history-section">
        <div className="history-title">변화 추이</div>
        {MODES.map((mode) => {
          const rec = records[mode];
          if (!rec || rec.history.length < 2) {
            if (!rec) {
              return (
                <div key={mode} className="empty-record">
                  <div className="history-label">{MODE_INFO[mode].name}</div>
                  <p className="empty-record__text">아직 기록이 없어요</p>
                  <button
                    className="empty-record__btn"
                    onClick={() => onStartTest(mode)}
                  >
                    도전하기
                  </button>
                </div>
              );
            }
            return (
              <div key={mode} className="history-chart">
                <div className="history-label">{MODE_INFO[mode].name}</div>
                <p className="text-xs text-gray-400 mt-1">기록이 더 쌓이면 추이를 볼 수 있어요</p>
              </div>
            );
          }

          const values = rec.history.slice(0, 5).reverse().map((h) => h.value);
          const trendPath = buildTrendPath(values, 200, 60, mode);

          return (
            <div key={mode} className="history-chart">
              <div className="history-label">{MODE_INFO[mode].name}</div>
              <svg viewBox="0 0 200 60" className="history-section__trend-svg">
                <path
                  d={trendPath}
                  fill="none"
                  stroke={rec.bestLevel.color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {values.map((v, i) => {
                  const isInverted = mode !== 'sequence';
                  const min = Math.min(...values);
                  const max = Math.max(...values);
                  const range = max - min || 1;
                  const pad = 8;
                  const x = pad + (i / (values.length - 1)) * (200 - pad * 2);
                  let normalized = (v - min) / range;
                  if (isInverted) normalized = 1 - normalized;
                  const y = pad + (1 - normalized) * (60 - pad * 2);
                  return (
                    <circle
                      key={i}
                      cx={x}
                      cy={y}
                      r="3.5"
                      fill={rec.bestLevel.color}
                      stroke="white"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
            </div>
          );
        })}
      </div>

      {/* Share */}
      <button className="btn-share" onClick={handleShare}>
        <i className="ri-share-line" />
        <span>{shareComplete ? '복사 완료!' : '공유하기'}</span>
      </button>
    </div>
  );
}
