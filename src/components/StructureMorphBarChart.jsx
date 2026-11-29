/* Lucian UX/UI Prompt #095 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#095 */

import { useState, useRef, useEffect, useCallback, useId } from 'react';
import './StructureMorphBarChart.css';

const SECTORS_INFO = [
  {
    key: 'it',
    sector: 'IT & Công nghệ',
    short: 'IT',
    color2026: '#3B82F6',
    y2025: 29.8,
    y2026: 38.5,
    delta: 8.7,
  },
  {
    key: 'logistics',
    sector: 'Logistics & XNK',
    short: 'Logistics',
    color2026: '#F59E0B',
    y2025: 19.9,
    y2026: 24.1,
    delta: 4.2,
  },
  {
    key: 'tourism',
    sector: 'Du lịch & Khách sạn',
    short: 'Du lịch',
    color2026: '#14B8A6',
    y2025: 22.0,
    y2026: 21.8,
    delta: -0.2,
  },
  {
    key: 'finance',
    sector: 'Kế toán – Tài chính',
    short: 'Kế toán',
    color2026: '#8B5CF6',
    y2025: 28.3,
    y2026: 15.6,
    delta: -12.7,
  },
];

// Reordered: So sánh -> Năm 2025 -> Năm 2026
const PERIOD_CONFIGS = [
  {
    key: 'compare',
    label: 'So sánh',
    title: 'So sánh cơ cấu 2025 vs 2026',
    sub: 'Tỷ trọng thị phần 4 ngành',
    overallDelta: '+8.7% IT',
    deltaDesc: 'IT dẫn đầu tăng trưởng thị phần',
    isPositive: true,
    totalVal: 38.5,
    totalUnit: '% (Đỉnh IT)',
    bars: [
      {
        id: 'it-25',
        label: 'IT 25',
        fullLabel: 'IT & Công nghệ (2025)',
        sector: 'IT & Công nghệ',
        year: '2025',
        val: 29.8,
        color: '#CBD5E1',
        is2025: true,
      },
      {
        id: 'it-26',
        label: 'IT 26',
        fullLabel: 'IT & Công nghệ (2026)',
        sector: 'IT & Công nghệ',
        year: '2026',
        val: 38.5,
        prevVal: 29.8,
        color: '#3B82F6',
      },
      {
        id: 'log-25',
        label: 'Log 25',
        fullLabel: 'Logistics & XNK (2025)',
        sector: 'Logistics & XNK',
        year: '2025',
        val: 19.9,
        color: '#CBD5E1',
        is2025: true,
      },
      {
        id: 'log-26',
        label: 'Log 26',
        fullLabel: 'Logistics & XNK (2026)',
        sector: 'Logistics & XNK',
        year: '2026',
        val: 24.1,
        prevVal: 19.9,
        color: '#F59E0B',
      },
      {
        id: 'tour-25',
        label: 'DL 25',
        fullLabel: 'Du lịch & KS (2025)',
        sector: 'Du lịch & Khách sạn',
        year: '2025',
        val: 22.0,
        color: '#CBD5E1',
        is2025: true,
      },
      {
        id: 'tour-26',
        label: 'DL 26',
        fullLabel: 'Du lịch & KS (2026)',
        sector: 'Du lịch & Khách sạn',
        year: '2026',
        val: 21.8,
        prevVal: 22.0,
        color: '#14B8A6',
      },
      {
        id: 'acc-25',
        label: 'KT 25',
        fullLabel: 'Kế toán – Tài chính (2025)',
        sector: 'Kế toán – Tài chính',
        year: '2025',
        val: 28.3,
        color: '#CBD5E1',
        is2025: true,
      },
      {
        id: 'acc-26',
        label: 'KT 26',
        fullLabel: 'Kế toán – Tài chính (2026)',
        sector: 'Kế toán – Tài chính',
        year: '2026',
        val: 15.6,
        prevVal: 28.3,
        color: '#8B5CF6',
      },
    ],
  },
  {
    key: 'y2025',
    label: 'Năm 2025',
    title: 'Cơ cấu phân bổ thị phần 2025',
    sub: 'Tỷ lệ thị phần theo ngành',
    overallDelta: '100%',
    deltaDesc: 'Kỳ khảo sát chuẩn năm 2025',
    isPositive: true,
    totalVal: 100,
    totalUnit: '% Tổng thị phần',
    bars: [
      {
        id: 'it-25-s',
        label: 'IT & CN',
        fullLabel: 'IT & Công nghệ (2025)',
        sector: 'IT & Công nghệ',
        year: '2025',
        val: 29.8,
        color: '#3B82F6',
      },
      {
        id: 'log-25-s',
        label: 'Logistics',
        fullLabel: 'Logistics & XNK (2025)',
        sector: 'Logistics & XNK',
        year: '2025',
        val: 19.9,
        color: '#F59E0B',
      },
      {
        id: 'tour-25-s',
        label: 'Du lịch',
        fullLabel: 'Du lịch & Khách sạn (2025)',
        sector: 'Du lịch & Khách sạn',
        year: '2025',
        val: 22.0,
        color: '#14B8A6',
      },
      {
        id: 'acc-25-s',
        label: 'Kế toán',
        fullLabel: 'Kế toán – Tài chính (2025)',
        sector: 'Kế toán – Tài chính',
        year: '2025',
        val: 28.3,
        color: '#8B5CF6',
      },
    ],
  },
  {
    key: 'y2026',
    label: 'Năm 2026',
    title: 'Cơ cấu phân bổ thị phần 2026',
    sub: 'Tỷ lệ thị phần theo ngành',
    overallDelta: '100%',
    deltaDesc: 'Tổng tỷ trọng toàn thị trường',
    isPositive: true,
    totalVal: 100,
    totalUnit: '% Tổng thị phần',
    bars: [
      {
        id: 'it-26-s',
        label: 'IT & CN',
        fullLabel: 'IT & Công nghệ (2026)',
        sector: 'IT & Công nghệ',
        year: '2026',
        val: 38.5,
        prevVal: 29.8,
        color: '#3B82F6',
      },
      {
        id: 'log-26-s',
        label: 'Logistics',
        fullLabel: 'Logistics & XNK (2026)',
        sector: 'Logistics & XNK',
        year: '2026',
        val: 24.1,
        prevVal: 19.9,
        color: '#F59E0B',
      },
      {
        id: 'tour-26-s',
        label: 'Du lịch',
        fullLabel: 'Du lịch & Khách sạn (2026)',
        sector: 'Du lịch & Khách sạn',
        year: '2026',
        val: 21.8,
        prevVal: 22.0,
        color: '#14B8A6',
      },
      {
        id: 'acc-26-s',
        label: 'Kế toán',
        fullLabel: 'Kế toán – Tài chính (2026)',
        sector: 'Kế toán – Tài chính',
        year: '2026',
        val: 15.6,
        prevVal: 28.3,
        color: '#8B5CF6',
      },
    ],
  },
];

const MAX_BARS = 8;
const MAX_Y = 40; // 0% to 40%

export default function StructureMorphBarChart() {
  const [periodIdx, setPeriodIdx] = useState(0);
  const [act, setAct] = useState(-1);
  const [pin, setPin] = useState(-1);
  const [hasEntered, setHasEntered] = useState(false);
  const [pillStyle, setPillStyle] = useState({ width: 70, x: 0 });

  const rootRef = useRef(null);
  const chRef = useRef(null);
  const barsRef = useRef(null);
  const segRef = useRef(null);
  const segBtnsRef = useRef([]);
  const tipRef = useRef(null);
  const chartId = useId().replace(/:/g, '') + 'u095m';

  const currentPeriod = PERIOD_CONFIGS[periodIdx];
  const activeBars = currentPeriod.bars;
  const numActive = activeBars.length;

  // Average line calculation
  const avgVal =
    numActive > 0
      ? activeBars.reduce((sum, b) => sum + b.val, 0) / numActive
      : 25.0;
  const avgRatio = Math.min(1, Math.max(0, avgVal / MAX_Y));

  // Determine active item & active sector (pin takes absolute priority)
  const selectedIdx = pin >= 0 ? pin : act;
  const activeItem = selectedIdx >= 0 && selectedIdx < numActive ? activeBars[selectedIdx] : null;

  const currentSector = (() => {
    const effectiveIdx = pin >= 0 ? pin : act;
    if (effectiveIdx >= 0 && effectiveIdx < numActive) {
      if (currentPeriod.key === 'compare') {
        const sIdx = Math.floor(effectiveIdx / 2);
        return SECTORS_INFO[sIdx] || SECTORS_INFO[0];
      }
      return SECTORS_INFO[effectiveIdx] || SECTORS_INFO[0];
    }
    return null;
  })();

  const [statsVal, setStatsVal] = useState({
    y2025: 0,
    y2026: 0,
    delta: 0,
  });
  const statsValRef = useRef({
    y2025: 0,
    y2026: 0,
    delta: 0,
  });
  const statAnimFrameRef = useRef(null);

  const rollStatsTo = useCallback((target) => {
    if (statAnimFrameRef.current) cancelAnimationFrame(statAnimFrameRef.current);
    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) {
      statsValRef.current = target;
      setStatsVal(target);
      return;
    }

    const t0 = performance.now();
    const from = { ...statsValRef.current };
    const dur = 320;

    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      const current = {
        y2025: from.y2025 + (target.y2025 - from.y2025) * ease,
        y2026: from.y2026 + (target.y2026 - from.y2026) * ease,
        delta: from.delta + (target.delta - from.delta) * ease,
      };
      statsValRef.current = current;
      setStatsVal(current);
      if (p < 1) {
        statAnimFrameRef.current = requestAnimationFrame(tick);
      } else {
        statsValRef.current = target;
        setStatsVal(target);
      }
    };
    statAnimFrameRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (statAnimFrameRef.current) cancelAnimationFrame(statAnimFrameRef.current);
    };
  }, []);

  // Update segment button sliding pill
  const updateSegPill = useCallback((idx) => {
    const btn = segBtnsRef.current[idx];
    if (btn) {
      setPillStyle({
        width: btn.offsetWidth,
        x: btn.offsetLeft,
      });
    }
  }, []);

  useEffect(() => {
    updateSegPill(periodIdx);
    const handleResize = () => updateSegPill(periodIdx);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [periodIdx, updateSegPill]);

  // Entrance animation trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasEntered(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);



  // Update floating tooltip position
  const updateTooltipPos = useCallback((idx) => {
    if (!barsRef.current || !chRef.current || !tipRef.current || idx < 0 || idx >= numActive) return;
    const barBtn = barsRef.current.children[idx];
    if (!barBtn) return;

    const b = activeBars[idx];
    const bHeightRatio = b.val / MAX_Y;
    const chW = chRef.current.clientWidth;
    const chH = chRef.current.clientHeight;

    const barLeft = barBtn.offsetLeft;
    const barWidth = barBtn.offsetWidth;
    const tipW = tipRef.current.offsetWidth || 140;

    const targetX = Math.max(8, Math.min(chW - tipW - 8, barLeft + barWidth / 2 - tipW / 2));
    const targetY = Math.max(0, chH - 28 - bHeightRatio * (chH - 28) - 48);

    tipRef.current.style.setProperty('--tx', `${targetX.toFixed(1)}px`);
    tipRef.current.style.setProperty('--ty', `${targetY.toFixed(1)}px`);
  }, [activeBars, numActive]);

  const getSectorByIndex = useCallback((i, periodKey) => {
    if (i >= 0) {
      if (periodKey === 'compare') {
        const sIdx = Math.floor(i / 2);
        return SECTORS_INFO[sIdx] || SECTORS_INFO[0];
      }
      return SECTORS_INFO[i] || SECTORS_INFO[0];
    }
    return SECTORS_INFO[0];
  }, []);

  const showBar = (idx) => {
    // If pinned, do not let hover overwrite the pinned bar
    if (pin >= 0) return;

    setAct(idx);
    if (idx >= 0 && idx < numActive) {
      const s = getSectorByIndex(idx, currentPeriod.key);
      rollStatsTo({
        y2025: s.y2025,
        y2026: s.y2026,
        delta: s.delta,
      });
      updateTooltipPos(idx);
    } else {
      rollStatsTo({
        y2025: 0,
        y2026: 0,
        delta: 0,
      });
    }
  };

  const handlePointerMove = (e) => {
    if (!barsRef.current || numActive === 0) return;
    // IF PINNED ("click cứng"): ignore hovering so stats don't jump!
    if (pin >= 0) return;

    const clientX = e.clientX;
    const buttons = barsRef.current.children;
    let best = 0;
    let minDistance = Infinity;

    for (let j = 0; j < numActive; j++) {
      const btn = buttons[j];
      if (!btn) continue;
      const rect = btn.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right) {
        showBar(j);
        return;
      }
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(clientX - center);
      if (dist < minDistance) {
        minDistance = dist;
        best = j;
      }
    }
    showBar(best);
  };

  const handlePointerLeave = () => {
    // IF PINNED: maintain the pinned bar's state firmly!
    if (pin >= 0) return;
    showBar(-1);
  };

  const handleBarClick = (idx) => {
    // Clicking the same bar unlocks it ("click vào chính ô đó để thoát ra")
    if (pin === idx) {
      setPin(-1);
      setAct(-1);
      rollStatsTo({
        y2025: 0,
        y2026: 0,
        delta: 0,
      });
      return;
    }

    // Clicking a bar locks it ("click cứng")
    setPin(idx);
    setAct(idx);
    const s = getSectorByIndex(idx, currentPeriod.key);
    rollStatsTo({
      y2025: s.y2025,
      y2026: s.y2026,
      delta: s.delta,
    });
    updateTooltipPos(idx);
  };

  const handleKeyDown = (e) => {
    const currentActive = act >= 0 ? act : pin >= 0 ? pin : 0;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (currentActive + 1) % numActive;
      showBar(next);
      setPin(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (currentActive - 1 + numActive) % numActive;
      showBar(prev);
      setPin(prev);
    } else if (e.key === 'Home') {
      e.preventDefault();
      showBar(0);
      setPin(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      showBar(numActive - 1);
      setPin(numActive - 1);
    }
  };

  const handlePeriodChange = (idx) => {
    if (idx === periodIdx) return;
    setAct(-1);
    setPin(-1);
    setPeriodIdx(idx);
    rollStatsTo({
      y2025: 0,
      y2026: 0,
      delta: 0,
    });
  };

  return (
    <div
      ref={rootRef}
      className={`u095m ${selectedIdx >= 0 ? 'has' : ''}`}
      onKeyDown={handleKeyDown}
    >
      {/* Top Header: strictly non-wrapping flex layout with fixed stat box (Image 1 style) */}
      <div className="u095m-h">
        <div className="u095m-h-left">
          <div className="u095m-top">
            <span
              className="u095m-sector-dot"
              style={{ backgroundColor: currentSector ? currentSector.color2026 : 'rgba(22,21,27,0.2)' }}
            />
            <span className="u095m-lab">
              Ngành: <strong>{currentSector ? currentSector.sector : 'Chưa chọn'}</strong>
            </span>
            {currentSector ? (
              <span className={`u095m-dl ${currentSector.delta >= 0 ? '' : 'dn'}`}>
                {currentSector.delta >= 0 ? `+${currentSector.delta.toFixed(1)}%` : `${currentSector.delta.toFixed(1)}%`}
              </span>
            ) : (
              <span className="u095m-dl" style={{ background: 'rgba(22,21,27,0.06)', color: '#8E8A97' }}>
                0%
              </span>
            )}
          </div>

          {/* Fixed Stat Box styled after user's reference Image 1 */}
          <div className="u095m-stat-box" aria-label={currentSector ? `Dữ liệu ngành ${currentSector.sector}` : 'Dữ liệu tỷ trọng'}>
            <div className="u095m-stat-col">
              <b className="u095m-stat-num">
                {selectedIdx >= 0 ? `${statsVal.y2025.toFixed(1)}%` : '0%'}
              </b>
              <span className="u095m-stat-lbl">Năm 2025</span>
            </div>
            <div className="u095m-stat-div" />
            <div className="u095m-stat-col">
              <b
                className="u095m-stat-num"
                style={{ color: currentSector ? currentSector.color2026 : undefined }}
              >
                {selectedIdx >= 0 ? `${statsVal.y2026.toFixed(1)}%` : '0%'}
              </b>
              <span className="u095m-stat-lbl">Năm 2026</span>
            </div>
            <div className="u095m-stat-div" />
            <div className="u095m-stat-col">
              <b
                className={`u095m-stat-num ${selectedIdx >= 0 ? (statsVal.delta >= 0 ? 'pos' : 'neg') : ''}`}
                style={selectedIdx < 0 ? { color: '#8E8A97' } : undefined}
              >
                {selectedIdx >= 0
                  ? statsVal.delta >= 0
                    ? `+${statsVal.delta.toFixed(1)}%`
                    : `${statsVal.delta.toFixed(1)}%`
                  : '0%'}
              </b>
              <span className="u095m-stat-lbl">
                {selectedIdx >= 0 && statsVal.delta < 0 ? 'Dịch chuyển' : 'Tăng trưởng'}
              </span>
            </div>
          </div>
        </div>

        {/* Period Segments strictly in top-right: So sánh | Năm 2025 | Năm 2026 */}
        <div
          ref={segRef}
          className="u095m-seg"
          role="group"
          aria-label="Chọn kỳ so sánh cơ cấu"
          style={{
            '--sw': `${pillStyle.width}px`,
            '--sx': `${pillStyle.x}px`,
          }}
        >
          {PERIOD_CONFIGS.map((period, idx) => (
            <button
              key={period.key}
              ref={(el) => {
                segBtnsRef.current[idx] = el;
              }}
              type="button"
              aria-pressed={periodIdx === idx}
              onClick={() => handlePeriodChange(idx)}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Chart Canvas with Explicit Height */}
      <div ref={chRef} className="u095m-ch">
        {/* Y Gridlines: 0%, 10%, 20%, 30%, 40% */}
        <div className="u095m-grid" aria-hidden="true">
          {[0, 10, 20, 30, 40].map((tick) => {
            const bottomPct = (tick / MAX_Y) * 100;
            const isNearAvg = Math.abs(tick / MAX_Y - avgRatio) < 0.08;
            return (
              <div
                key={tick}
                className="u095m-gl"
                style={{ bottom: `${bottomPct}%` }}
              >
                <span style={{ opacity: isNearAvg ? 0.3 : 1 }}>
                  {tick}%
                </span>
              </div>
            );
          })}
        </div>

        {/* Dynamic Average Line */}
        <div
          className="u095m-avg"
          aria-hidden="true"
          style={{ '--a': avgRatio.toFixed(3) }}
        >
          <span>TB {avgVal.toFixed(1)}%</span>
        </div>

        {/* Bar Elements Pool (MAX_BARS = 8) */}
        <div
          ref={barsRef}
          className="u095m-bars"
          role="group"
          aria-label="Biểu đồ tỷ trọng thị phần"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {Array.from({ length: MAX_BARS }).map((_, idx) => {
            const isVisible = idx < numActive;
            const item = isVisible ? activeBars[idx] : null;
            const fallbackItem = PERIOD_CONFIGS[0].bars[idx];
            const isPinned = pin === idx;
            const isHovered = pin >= 0 ? pin === idx : act === idx;
            const hRatio = hasEntered && item ? (item.val / MAX_Y).toFixed(3) : 0;

            // Grouped Bar Spacing:
            // 8-bar mode: 2025 and 2026 bars of each industry are tightly paired (5px gap).
            // Auto margins space out each industry group evenly across the chart.
            let mglVal = '0px';
            let mgrVal = '0px';
            let barW = '26px';

            if (numActive === 8) {
              barW = 'clamp(22px, 3.4vw, 28px)';
              if (idx === 0) {
                mglVal = 'auto';
                mgrVal = '5px';
              } else if (idx % 2 === 0) {
                mglVal = '0px';
                mgrVal = '5px';
              } else {
                mglVal = '0px';
                mgrVal = 'auto';
              }
            } else if (numActive === 4) {
              barW = 'clamp(42px, 8vw, 56px)';
              mglVal = 'auto';
              mgrVal = 'auto';
            }

            return (
              <button
                key={`bar-slot-${idx}`}
                type="button"
                className={`u095m-b ${!isVisible ? 'off' : ''} ${
                  isHovered ? 'on' : ''
                } ${isPinned ? 'pin' : ''}`}
                style={{
                  '--on': isVisible ? 1 : 0,
                  '--h': hRatio,
                  '--d': idx,
                  '--bw': isVisible ? barW : '0px',
                  '--mgl': isVisible ? mglVal : '0px',
                  '--mgr': isVisible ? mgrVal : '0px',
                  '--bar-color': item?.color || fallbackItem?.color || 'var(--ux-surface-3)',
                }}
                tabIndex={isVisible ? (idx === (selectedIdx >= 0 ? selectedIdx : 0) ? 0 : -1) : -1}
                aria-label={item ? `${item.fullLabel}: ${item.val}%` : undefined}
                onClick={() => isVisible && handleBarClick(idx)}
              >
                <i />
                <em>{item ? item.label : (fallbackItem?.label || '')}</em>
              </button>
            );
          })}
        </div>

        {/* Floating Tooltip */}
        <div
          ref={tipRef}
          id={`${chartId}-tip`}
          className="u095m-tip"
          aria-hidden="true"
        >
          <div className="u095m-tip-title">
            {activeItem ? activeItem.fullLabel : ''}
          </div>
          <div className="u095m-tip-body">
            <b>{activeItem ? `${activeItem.val}%` : ''}</b>
            {activeItem?.prevVal != null && (
              <small className={activeItem.val < activeItem.prevVal ? 'dn' : ''}>
                {activeItem.val >= activeItem.prevVal ? '+' : ''}
                {(activeItem.val - activeItem.prevVal).toFixed(1)}% vs 2025
              </small>
            )}
          </div>
        </div>
      </div>

      {/* Legend matching Image 1 */}
      <div className="u095m-legend">
        <div className="u095m-legend-item">
          <span
            className="u095m-legend-chip"
            style={{ backgroundColor: '#CBD5E1' }}
          />
          <span>Năm 2025 (%)</span>
        </div>
        <div className="u095m-legend-item">
          <span
            className="u095m-legend-chip"
            style={{ backgroundColor: '#3B82F6' }}
          />
          <span>Năm 2026 (%)</span>
        </div>

        {/* Sector Distinct Color Dots */}
        {SECTORS_INFO.map((s) => (
          <div key={s.key} className="u095m-legend-item">
            <span
              className="u095m-legend-dot"
              style={{ backgroundColor: s.color2026 }}
            />
            <span>{s.short}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
