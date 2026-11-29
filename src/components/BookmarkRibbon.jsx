/* Lucian UX/UI Prompt #012 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#012 */

import { useState, useRef, useEffect, useId } from 'react';
import './BookmarkRibbon.css';

const PARTICLES = [
  { angle: '0deg', color: '#FFC14D' },
  { angle: '45deg', color: '#FF6B6B' },
  { angle: '90deg', color: '#8B6CFF' },
  { angle: '135deg', color: '#22C3A6' },
  { angle: '180deg', color: '#FFC14D' },
  { angle: '225deg', color: '#FF6B6B' },
  { angle: '270deg', color: '#3D8BFF' },
  { angle: '315deg', color: '#FF9F5A' },
];

export default function BookmarkRibbon({
  isSaved = false,
  saveCount = 42,
  onToggle,
  size = 'md', // 'sm' | 'md'
  showMeta = false,
  labelIdle = 'Lưu tin',
  labelActive = 'Đã lưu',
  ariaLabel,
}) {
  const [isBurst, setIsBurst] = useState(false);
  const burstTimerRef = useRef(null);
  const gradientId = useId();

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
    };
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    const nextSaved = !isSaved;
    if (nextSaved) {
      const rm =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!rm) {
        setIsBurst(true);
        if (burstTimerRef.current) clearTimeout(burstTimerRef.current);
        burstTimerRef.current = setTimeout(() => {
          setIsBurst(false);
        }, 850);
      }
    } else {
      setIsBurst(false);
    }
    onToggle?.(nextSaved, e);
  };

  const displayCount = isSaved ? saveCount + 1 : saveCount;

  return (
    <div
      className={`ux u012 ${size === 'sm' ? 'is-sm' : ''} ${isSaved ? 'is-on' : ''} ${
        isBurst ? 'is-burst' : ''
      }`}
    >
      <button
        type="button"
        className="u012-btn"
        aria-pressed={isSaved}
        aria-label={
          ariaLabel || (isSaved ? 'Bỏ lưu việc làm này' : 'Lưu việc làm này')
        }
        title={isSaved ? 'Bỏ lưu việc làm' : 'Lưu việc làm'}
        onClick={handleClick}
      >
        <span className="u012-ring" aria-hidden="true" />

        <span className="u012-icon" aria-hidden="true">
          <svg viewBox="0 0 44 56">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFC14D" />
                <stop offset="100%" stopColor="#FF6B6B" />
              </linearGradient>
            </defs>
            <path
              className="u012-in"
              fill={`url(#${gradientId})`}
              d="M6 4h32a2 2 0 0 1 2 2v46l-18-12L4 52V6a2 2 0 0 1 2-2z"
            />
            <path
              className="u012-out"
              d="M6 4h32a2 2 0 0 1 2 2v46l-18-12L4 52V6a2 2 0 0 1 2-2z"
            />
          </svg>
        </span>

        {/* Confetti Particles */}
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="u012-p"
            style={{ '--a': p.angle, '--c': p.color }}
            aria-hidden="true"
          />
        ))}
      </button>

      {/* Meta Label & Count Rollover */}
      {showMeta && (
        <p className="u012-meta" aria-live="polite">
          <span className="u012-roll u012-lab">
            <span>{labelIdle}</span>
            <span>{labelActive}</span>
          </span>
          <span className="u012-dot" aria-hidden="true" />
          <span className="u012-num">{displayCount}</span>
        </p>
      )}
    </div>
  );
}
