/* Lucian UX/UI Prompt #096 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#096 */

import { useState, useRef, useId, useCallback } from 'react';
import { LINE_CHART_YEARS, LINE_CHART_SERIES } from '../data/dashboardData';
import './ScrubMultiLineChart.css';

// Catmull-Rom to Cubic Bezier converter for smooth flowing curves
function getSmoothCurvePath(pts, tension = 0.35) {
  if (!pts || pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const pPrev = pts[Math.max(0, i - 1)];
    const pCurr = pts[i];
    const pNext = pts[i + 1];
    const pNextNext = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = pCurr.x + (pNext.x - pPrev.x) * tension;
    const cp1y = pCurr.y + (pNext.y - pPrev.y) * tension;
    const cp2x = pNext.x - (pNextNext.x - pCurr.x) * tension;
    const cp2y = pNext.y - (pNextNext.y - pCurr.y) * tension;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${pNext.x.toFixed(1)} ${pNext.y.toFixed(1)}`;
  }
  return d;
}

// Generate smooth closed area for gradient fill under the curve
function getSmoothAreaPath(pts, bottomY, tension = 0.35) {
  if (!pts || pts.length === 0) return '';
  const curveD = getSmoothCurvePath(pts, tension);
  const firstX = pts[0].x.toFixed(1);
  const lastX = pts[pts.length - 1].x.toFixed(1);
  return `${curveD} L ${lastX} ${bottomY.toFixed(1)} L ${firstX} ${bottomY.toFixed(1)} Z`;
}

// Evaluate cubic spline at continuous parameter t in [0, pts.length - 1]
function evaluateSpline(pts, t, tension = 0.35) {
  const n = pts.length;
  if (t <= 0) return pts[0];
  if (t >= n - 1) return pts[n - 1];
  const i = Math.floor(t);
  const u = t - i;

  const pPrev = pts[Math.max(0, i - 1)];
  const pCurr = pts[i];
  const pNext = pts[i + 1];
  const pNextNext = pts[Math.min(n - 1, i + 2)];

  const cp1x = pCurr.x + (pNext.x - pPrev.x) * tension;
  const cp1y = pCurr.y + (pNext.y - pPrev.y) * tension;
  const cp2x = pNext.x - (pNextNext.x - pCurr.x) * tension;
  const cp2y = pNext.y - (pNextNext.y - pCurr.y) * tension;

  const invU = 1 - u;
  const b0 = invU * invU * invU;
  const b1 = 3 * invU * invU * u;
  const b2 = 3 * invU * u * u;
  const b3 = u * u * u;

  const x = b0 * pCurr.x + b1 * cp1x + b2 * cp2x + b3 * pNext.x;
  const y = b0 * pCurr.y + b1 * cp1y + b2 * cp2y + b3 * pNext.y;
  const val =
    b0 * pCurr.val +
    b1 * (pCurr.val + (pNext.val - pPrev.val) * tension) +
    b2 * (pNext.val - (pNextNext.val - pCurr.val) * tension) +
    b3 * pNext.val;

  return { x, y, val: Math.round(val) };
}

export function ScrubMultiLineChart() {
  const uid = useId().replace(/:/g, '');

  // Dynamic range boundaries: [rangeStart, rangeEnd] in 0..4 (e.g. 1 and 2 for 2024 và 2025)
  const [rangeStart, setRangeStart] = useState(0); // 0 = 2023
  const [rangeEnd, setRangeEnd] = useState(4); // 4 = 2027
  const [focusedSectorId, setFocusedSectorId] = useState(null); // null = all

  // Scrubber position in [0..4]
  const [scrubT, setScrubT] = useState(4);
  const [activeDragTarget, setActiveDragTarget] = useState(null); // 'left' | 'right' | 'scrub'

  const chartRef = useRef(null);

  const width = 560;
  const height = 260;
  const pad = { top: 16, right: 30, bottom: 30, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const maxY = 500;
  const yTicks = [0, 100, 200, 300, 400, 500];

  const getFullX = useCallback(
    (t) => pad.left + (t / 4) * plotW,
    [pad.left, plotW]
  );
  const getY = useCallback(
    (val) => pad.top + plotH - (val / maxY) * plotH,
    [pad.top, plotH]
  );

  // Raw base points
  const fullBasePoints = LINE_CHART_SERIES.map((s) => {
    const pts = s.values.map((v, i) => ({
      x: getFullX(i),
      y: getY(v),
      val: v,
    }));
    return {
      ...s,
      ptsFull: pts,
      curveD: getSmoothCurvePath(pts),
      areaD: getSmoothAreaPath(pts, pad.top + plotH),
    };
  });

  // Effective scrub position clamped within active window
  const clampedScrubT = Math.max(rangeStart, Math.min(rangeEnd, scrubT));

  // Coordinates on chart
  const leftHandleX = getFullX(rangeStart);
  const rightHandleX = getFullX(rangeEnd);
  const scrubX = getFullX(clampedScrubT);

  // Values of the 4 sectors at rangeStart (Dòng 1)
  const startRowValues = fullBasePoints.map((s) => ({
    id: s.id,
    name: s.name,
    color: s.color,
    val: evaluateSpline(s.ptsFull, rangeStart).val,
  }));

  // Values of the 4 sectors at rangeEnd (Dòng 2)
  const endRowValues = fullBasePoints.map((s) => ({
    id: s.id,
    name: s.name,
    color: s.color,
    val: evaluateSpline(s.ptsFull, rangeEnd).val,
  }));

  // Active values at current scrubX
  const currentIntersections = fullBasePoints.map((s) => {
    const evalPt = evaluateSpline(s.ptsFull, clampedScrubT);
    return {
      id: s.id,
      name: s.name,
      color: s.color,
      x: getFullX(clampedScrubT),
      y: getY(evalPt.val),
      val: evalPt.val,
    };
  });

  const totalCurrent = currentIntersections.reduce((acc, curr) => acc + curr.val, 0);

  // Helper to convert event X on chart to T (0..4)
  const getTFromChartEvent = useCallback(
    (clientX) => {
      if (!chartRef.current) return 0;
      const rect = chartRef.current.getBoundingClientRect();
      const relX = clientX - rect.left;
      const svgX = (relX / rect.width) * width;
      const t = ((svgX - pad.left) / plotW) * 4;
      return Math.max(0, Math.min(4, t));
    },
    [pad.left, plotW, width]
  );

  // Pointer drag events on chart handles
  const handlePointerDownChart = (e) => {
    const t = getTFromChartEvent(e.clientX);
    const distToLeft = Math.abs(t - rangeStart);
    const distToRight = Math.abs(t - rangeEnd);

    if (distToLeft < 0.38) {
      setActiveDragTarget('left');
    } else if (distToRight < 0.38) {
      setActiveDragTarget('right');
    } else {
      setActiveDragTarget('scrub');
      setScrubT(Math.max(rangeStart, Math.min(rangeEnd, t)));
    }

    if (e.target.setPointerCapture) {
      try {
        e.target.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const handlePointerMoveChart = (e) => {
    if (!activeDragTarget) return;
    const t = getTFromChartEvent(e.clientX);

    if (activeDragTarget === 'left') {
      const snapped = Math.round(t * 2) / 2;
      setRangeStart(Math.max(0, Math.min(rangeEnd - 0.5, snapped)));
    } else if (activeDragTarget === 'right') {
      const snapped = Math.round(t * 2) / 2;
      setRangeEnd(Math.min(4, Math.max(rangeStart + 0.5, snapped)));
    } else if (activeDragTarget === 'scrub') {
      setScrubT(Math.max(rangeStart, Math.min(rangeEnd, t)));
    }
  };

  const handlePointerUpChart = () => {
    setActiveDragTarget(null);
  };

  // Formatted year labels
  const formatYearLabel = (t) => {
    const yr = 2023 + t;
    if (Number.isInteger(t)) return `${Math.round(yr)}`;
    return `Giữa ${Math.floor(yr)}`;
  };

  const leftLabel = formatYearLabel(rangeStart);
  const rightLabel = formatYearLabel(rangeEnd);
  const isNarrowed = rangeStart > 0 || rangeEnd < 4;

  const currentYearInt = Math.min(4, Math.max(0, Math.round(clampedScrubT)));
  const scrubYearLabel = LINE_CHART_YEARS[currentYearInt];

  return (
    <div className="u096-container">
      {/* Top Meta Area: Title & Total on left, 2-ROW COMPARISON TABLE CARD on right (NO %) */}
      <div className="u096-top-meta">
        <div className="u096-meta-left">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8E8A97]">
              {isNarrowed ? `So sánh: ${leftLabel} vs ${rightLabel}` : `Đang xem: Năm ${scrubYearLabel}`}
            </span>
            {isNarrowed && (
              <button
                type="button"
                className="rounded-full bg-[#6A57F2]/10 px-2 py-0.5 text-[9.5px] font-bold text-[#6A57F2] hover:bg-[#6A57F2]/20 cursor-pointer transition"
                onClick={() => {
                  setRangeStart(0);
                  setRangeEnd(4);
                  setScrubT(4);
                }}
                title="Khôi phục toàn bộ giai đoạn"
              >
                ↺ Toàn kỳ (2023 – 2027)
              </button>
            )}
          </div>
          <div className="u096-metric-val mt-0.5">
            <span className="u096-total-num">
              {totalCurrent.toLocaleString('vi-VN')}
            </span>
            <span className="u096-total-unit">tin tại điểm chọn</span>
          </div>
        </div>

        {/* 2-Row Comparison Card with Year Column & 4 Industries (NO %) */}
        <div className="u096-period-table-card">
          {/* Header Row: Cột Năm + 4 Ngành */}
          <div className="u096-table-header-row">
            <div className="u096-th u096-th-year">Năm</div>
            {fullBasePoints.map((s) => (
              <div key={`th-${s.id}`} className="u096-th">
                <span
                  className="u096-th-dot"
                  style={{ backgroundColor: s.color }}
                />
                <span>{s.name}</span>
              </div>
            ))}
          </div>

          {/* Dòng 1: Mốc bắt đầu của biểu đồ do mình kéo */}
          <div className="u096-table-data-row">
            <div className="u096-td-year">{leftLabel}</div>
            {startRowValues.map((item) => {
              const isHighlight = !focusedSectorId || focusedSectorId === item.id;
              return (
                <div
                  key={`r1-${item.id}`}
                  className={`u096-td transition-opacity duration-200 ${
                    isHighlight ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  {item.val.toLocaleString('vi-VN')}
                </div>
              );
            })}
          </div>

          {/* Dòng 2: Mốc kết thúc của biểu đồ do mình kéo */}
          <div className="u096-table-data-row">
            <div className="u096-td-year">{rightLabel}</div>
            {endRowValues.map((item) => {
              const isHighlight = !focusedSectorId || focusedSectorId === item.id;
              return (
                <div
                  key={`r2-${item.id}`}
                  className={`u096-td transition-opacity duration-200 ${
                    isHighlight ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  {item.val.toLocaleString('vi-VN')}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SVG Chart Frame (CLEAN: Drag directly on 2 vertical border lines to narrow down years) */}
      <div
        ref={chartRef}
        className="u096-chart-area"
        tabIndex={0}
        role="region"
        aria-label="Biểu đồ chuyển dịch nhu cầu việc làm"
        onPointerDown={handlePointerDownChart}
        onPointerMove={handlePointerMoveChart}
        onPointerUp={handlePointerUpChart}
        onPointerLeave={handlePointerUpChart}
        onPointerCancel={handlePointerUpChart}
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="u096-svg" aria-hidden="true">
          <defs>
            {/* Linear gradients for area glow */}
            {fullBasePoints.map((s) => (
              <linearGradient
                key={`grad-${s.id}`}
                id={`${uid}-grad-${s.id}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.0" />
              </linearGradient>
            ))}

            {/* Active window clip path between leftHandleX and rightHandleX */}
            <clipPath id={`${uid}-active-window-clip`}>
              <rect
                x={leftHandleX}
                y={pad.top - 10}
                width={Math.max(0, rightHandleX - leftHandleX)}
                height={plotH + 20}
              />
            </clipPath>
          </defs>

          {/* Horizontal gridlines */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  x2={width - pad.right}
                  y1={y}
                  y2={y}
                  stroke={tick === 0 ? '#94a3b8' : '#e2e8f0'}
                  strokeWidth={tick === 0 ? 1.2 : 0.8}
                  strokeDasharray={tick === 0 ? 'none' : '3 3'}
                />
                <text
                  x={pad.left - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  className="fill-slate-400 text-[9.5px] font-semibold"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Vertical Year markers across all 5 years */}
          {LINE_CHART_YEARS.map((yr, i) => {
            const x = getFullX(i);
            const isInActiveRange = i >= rangeStart && i <= rangeEnd;
            return (
              <g key={`yr-${i}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={pad.top}
                  y2={pad.top + plotH}
                  stroke={isInActiveRange ? '#cbd5e1' : '#f1f5f9'}
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  className={`text-[10px] transition-all duration-150 ${
                    isInActiveRange ? 'fill-[#16151B] font-black' : 'fill-[#8E8A97] font-semibold'
                  }`}
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* 1. Base full smooth curves (soft muted stroke) */}
          {fullBasePoints.map((s) => (
            <path
              key={`base-${s.id}`}
              d={s.curveD}
              className="u096-base-path"
              style={{ stroke: s.color }}
            />
          ))}

          {/* 2. Vibrant curves & area glow inside the active narrowed window */}
          <g clipPath={`url(#${uid}-active-window-clip)`}>
            {fullBasePoints.map((s) => {
              const isDim = focusedSectorId && focusedSectorId !== s.id;
              const isHighlight = !focusedSectorId || focusedSectorId === s.id;
              return (
                <g key={`clipped-${s.id}`}>
                  {isHighlight && (
                    <path
                      d={s.areaD}
                      fill={`url(#${uid}-grad-${s.id})`}
                      opacity={focusedSectorId === s.id ? 0.75 : 0.22}
                    />
                  )}
                  <path
                    d={s.curveD}
                    className="u096-line-path"
                    style={{
                      stroke: s.color,
                      opacity: isDim ? 0.2 : 1,
                      strokeWidth: focusedSectorId === s.id ? 3.6 : 2.8,
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* 3. Left Curtain (shaded overlay for dimmed years to the left) */}
          {rangeStart > 0 && (
            <rect
              className="u096-curtain"
              x={pad.left}
              y={pad.top}
              width={leftHandleX - pad.left}
              height={plotH}
            />
          )}

          {/* 4. Right Curtain (shaded overlay for dimmed years to the right) */}
          {rangeEnd < 4 && (
            <rect
              className="u096-curtain"
              x={rightHandleX}
              y={pad.top}
              width={width - pad.right - rightHandleX}
              height={plotH}
            />
          )}

          {/* 5. Vertical Scrubber Column inside active window */}
          <line
            className="u096-cur-col"
            x1={scrubX}
            x2={scrubX}
            y1={pad.top}
            y2={pad.top + plotH}
          />

          {/* 6. Intersection dots on each of the 4 curves */}
          {currentIntersections.map((item) => {
            const isDim = focusedSectorId && focusedSectorId !== item.id;
            return (
              <circle
                key={`dot-${item.id}`}
                cx={item.x}
                cy={item.y}
                r={focusedSectorId === item.id ? 6.5 : 5}
                fill={item.color}
                stroke="#ffffff"
                strokeWidth={2.4}
                opacity={isDim ? 0.25 : 1}
              />
            );
          })}

          {/* 7. LEFT Boundary Line (drag to narrow from left) */}
          <g className={`u096-edge-handle ${activeDragTarget === 'left' ? 'is-active' : ''}`}>
            <line
              className="u096-handle-line"
              x1={leftHandleX}
              x2={leftHandleX}
              y1={pad.top}
              y2={pad.top + plotH}
            />
            {isNarrowed && rangeStart > 0 && (
              <g>
                <rect
                  className="u096-handle-bottom-badge"
                  x={leftHandleX - 18}
                  y={height - 18}
                  width={36}
                  height={15}
                />
                <text className="u096-handle-bottom-text" x={leftHandleX} y={height - 10.5}>
                  {leftLabel}
                </text>
              </g>
            )}
          </g>

          {/* 8. RIGHT Boundary Line (drag to narrow from right) */}
          <g className={`u096-edge-handle ${activeDragTarget === 'right' ? 'is-active' : ''}`}>
            <line
              className="u096-handle-line"
              x1={rightHandleX}
              x2={rightHandleX}
              y1={pad.top}
              y2={pad.top + plotH}
            />
            {isNarrowed && rangeEnd < 4 && (
              <g>
                <rect
                  className="u096-handle-bottom-badge"
                  x={rightHandleX - 18}
                  y={height - 18}
                  width={36}
                  height={15}
                />
                <text className="u096-handle-bottom-text" x={rightHandleX} y={height - 10.5}>
                  {rightLabel}
                </text>
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Interactive Legend: click to isolate a sector */}
      <div className="u096-legend">
        {fullBasePoints.map((s) => {
          const isFocused = focusedSectorId === s.id;
          const isDimmed = focusedSectorId && focusedSectorId !== s.id;
          return (
            <button
              key={s.id}
              type="button"
              className={`u096-legend-item ${isFocused ? 'is-focused' : ''} ${
                isDimmed ? 'is-dimmed' : ''
              }`}
              onClick={() => {
                setFocusedSectorId((prev) => (prev === s.id ? null : s.id));
              }}
              title={`Bấm để ${isFocused ? 'xem tất cả ngành' : `lọc riêng ngành ${s.name}`}`}
            >
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: s.color,
                  boxShadow: isFocused ? `0 0 8px ${s.color}` : 'none',
                }}
              />
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ScrubMultiLineChart;
