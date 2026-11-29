/* Lucian UX/UI Prompt #095 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#095 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { SAMPLE_SKILL_GAPS } from '../data/dashboardData';
import './SkillGapBarChart.css';

export default function SkillGapBarChart({
  data = SAMPLE_SKILL_GAPS,
  orientation = 'vertical',
}) {
  const [act, setAct] = useState(-1);
  const [pin, setPin] = useState(-1);
  const [isLoaded, setIsLoaded] = useState(false);
  const [tipPos, setTipPos] = useState({ x: 0, y: 0 });

  const chartRef = useRef(null);
  const groupsRef = useRef(null);
  const tipRef = useRef(null);

  const n = data.length;
  const meanGap =
    data.reduce((sum, item) => sum + item.gap, 0) / (n > 0 ? n : 1);
  const avgRatio = Math.min(1, Math.max(0, meanGap / 100));

  // Trigger smooth entrance animation on mount or orientation change
  useEffect(() => {
    const r1 = requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    return () => cancelAnimationFrame(r1);
  }, [orientation]);

  // Update floating tooltip coordinates
  const updateTooltip = useCallback(
    (idx) => {
      if (idx < 0 || !groupsRef.current || !chartRef.current) return;
      const groupEl = groupsRef.current.children[idx];
      if (!groupEl) return;

      const item = data[idx];
      const maxVal = Math.max(item.demand, item.supply, item.gap);
      const chH = chartRef.current.clientHeight - 34;
      const barH = (maxVal / 100) * chH;

      const gLeft = groupEl.offsetLeft;
      const gW = groupEl.offsetWidth;
      const targetX = gLeft + gW / 2 - 70;
      const targetY = Math.max(6, chH - barH - 46);

      setTipPos({
        x: Math.max(10, Math.min(chartRef.current.clientWidth - 150, targetX)),
        y: targetY,
      });
    },
    [data]
  );

  const show = (idx) => {
    setAct(idx);
    if (idx >= 0) {
      updateTooltip(idx);
    }
  };

  const handlePointerMove = (e) => {
    if (!groupsRef.current) return;
    const rect = groupsRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const groupWidth = rect.width / n;
    const idx = Math.max(0, Math.min(n - 1, Math.floor(relX / groupWidth)));
    show(idx);
  };

  const handlePointerLeave = () => {
    show(-1);
  };

  const handleClickGroup = (idx) => {
    setPin((prev) => (prev === idx ? -1 : idx));
    show(idx);
  };

  const handleKeyDown = (e) => {
    const activeIdx = act >= 0 ? act : pin >= 0 ? pin : 0;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (activeIdx + 1) % n;
      show(next);
      setPin(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (activeIdx - 1 + n) % n;
      show(prev);
      setPin(prev);
    }
  };

  const currentIdx = act >= 0 ? act : pin;
  const currentItem = currentIdx >= 0 ? data[currentIdx] : null;

  // Horizontal Row Mode (Ngang)
  if (orientation === 'horizontal') {
    return (
      <div
        className={`ux u095-chart ${currentIdx >= 0 ? 'has-hover' : ''}`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <div className="u095-row-list">
          {data.map((item, idx) => {
            const isHover = currentIdx === idx;
            const isPinned = pin === idx;

            return (
              <div
                key={item.skill}
                className={`u095-row-item ${isHover ? 'is-hover' : ''} ${
                  isPinned ? 'pin' : ''
                }`}
                onMouseEnter={() => show(idx)}
                onMouseLeave={() => show(-1)}
                onClick={() => handleClickGroup(idx)}
              >
                <div className="u095-row-head">
                  <span>{item.skill}</span>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-[#2563EB]">Cầu: {item.demand}%</span>
                    <span className="text-[#14B8A6]">Cung: {item.supply}%</span>
                    <span className="font-extrabold text-[#8B5CF6]">
                      Gap: {item.gap}%
                    </span>
                  </div>
                </div>

                <div className="u095-row-bars">
                  <div className="u095-row-track" title={`Nhu cầu: ${item.demand}%`}>
                    <div
                      className="u095-row-fill bg-[#2563EB]"
                      style={{
                        '--w': isLoaded ? item.demand / 100 : 0,
                        '--d': idx,
                      }}
                    />
                  </div>

                  <div className="u095-row-track" title={`Cung: ${item.supply}%`}>
                    <div
                      className="u095-row-fill bg-[#14B8A6]"
                      style={{
                        '--w': isLoaded ? item.supply / 100 : 0,
                        '--d': idx,
                      }}
                    />
                  </div>

                  <div className="u095-row-track" title={`Thiếu hụt: ${item.gap}%`}>
                    <div
                      className="u095-row-fill bg-[#8B5CF6]"
                      style={{
                        '--w': isLoaded ? item.gap / 100 : 0,
                        '--d': idx,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Vertical Column Mode (Cột)
  const yTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <div
      ref={chartRef}
      className={`ux u095-chart ${currentIdx >= 0 ? 'has-hover' : ''}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Biểu đồ cột so sánh Nhu cầu, Cung và Thiếu hụt"
    >
      <div className="u095-ch">
        {/* Y Gridlines and Labels */}
        <div className="u095-grid" aria-hidden="true">
          {yTicks.map((tick) => (
            <div
              key={tick}
              className="u095-gl"
              style={{ bottom: `${tick}%` }}
            >
              <span>{tick}%</span>
            </div>
          ))}
        </div>

        {/* Average Line (Avg Gap) */}
        <div
          className="u095-avg"
          style={{ '--a': avgRatio }}
          aria-hidden="true"
        >
          <span>Avg {Math.round(meanGap)}%</span>
        </div>

        {/* Groups of 3 vertical bars */}
        <div
          ref={groupsRef}
          className="u095-groups"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {data.map((item, idx) => {
            const isHover = currentIdx === idx;
            const isPinned = pin === idx;

            return (
              <div
                key={item.skill}
                className={`u095-group ${isHover ? 'is-hover' : ''} ${
                  isPinned ? 'pin' : ''
                }`}
                onClick={() => handleClickGroup(idx)}
                aria-label={`${item.skill}: Cầu ${item.demand}%, Cung ${item.supply}%, Thiếu hụt ${item.gap}%`}
              >
                <div className="u095-bars-3">
                  {/* Demand Bar (Red) */}
                  <span
                    className="u095-bar-item u095-bar-demand"
                    style={{
                      '--hd': isLoaded ? item.demand / 100 : 0,
                      '--d': idx * 3,
                    }}
                    title={`Nhu cầu: ${item.demand}%`}
                  />

                  {/* Supply Bar (Teal) */}
                  <span
                    className="u095-bar-item u095-bar-supply"
                    style={{
                      '--hs': isLoaded ? item.supply / 100 : 0,
                      '--d': idx * 3 + 1,
                    }}
                    title={`Cung: ${item.supply}%`}
                  />

                  {/* Gap Bar (Purple) */}
                  <span
                    className="u095-bar-item u095-bar-gap"
                    style={{
                      '--hg': isLoaded ? item.gap / 100 : 0,
                      '--d': idx * 3 + 2,
                    }}
                    title={`Thiếu hụt: ${item.gap}%`}
                  />
                </div>

                <em className="u095-lbl">{item.skill}</em>
              </div>
            );
          })}
        </div>

        {/* Floating Tooltip */}
        {currentItem && (
          <div
            ref={tipRef}
            className="u095-tip"
            style={{
              '--tx': `${tipPos.x}px`,
              '--ty': `${tipPos.y}px`,
            }}
            aria-hidden="true"
          >
            <div className="u095-tip-title">{currentItem.skill}</div>
            <div className="u095-tip-row">
              <span className="text-[#2563EB]">Nhu cầu (Demand):</span>
              <b>{currentItem.demand}%</b>
            </div>
            <div className="u095-tip-row">
              <span className="text-[#14B8A6]">Cung lao động (Supply):</span>
              <b>{currentItem.supply}%</b>
            </div>
            <div className="u095-tip-row">
              <span className="text-[#8B5CF6]">Thiếu hụt (Gap):</span>
              <b>{currentItem.gap}%</b>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
