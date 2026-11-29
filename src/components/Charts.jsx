import { useState } from 'react';
import {
  BAR_COMPARISON_DATA,
  SAMPLE_SKILL_GAPS,
  SAMPLE_INDUSTRY_DIST,
} from '../data/dashboardData';

import { ScrubMultiLineChart } from './ScrubMultiLineChart';

export { ScrubMultiLineChart };
export const DemandShiftLineChart = ScrubMultiLineChart;

export function StructureComparisonBarChart() {
  const [hoveredSector, setHoveredSector] = useState(null);

  const width = 520;
  const height = 250;
  const pad = { top: 18, right: 20, bottom: 38, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yTicks = [0, 5, 10, 15, 20, 25, 30, 35, 40];
  const maxY = 40;
  const getY = (val) => pad.top + plotH - (val / maxY) * plotH;

  const groupW = plotW / BAR_COMPARISON_DATA.length;
  const barW = Math.min(34, groupW * 0.3);
  const gapBetweenBars = 6;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none overflow-visible"
        role="img"
        aria-label="So Sánh Cơ Cấu Tỷ Trọng (2025 vs 2026)"
      >
        {/* Y-axis label */}
        <text
          x={13}
          y={pad.top + plotH / 2}
          transform={`rotate(-90 13 ${pad.top + plotH / 2})`}
          textAnchor="middle"
          className="fill-slate-500 text-[9.5px] font-medium"
        >
          Tỷ trọng thị phần 4 ngành (%)
        </text>

        {/* Horizontal gridlines & Y ticks */}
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
                strokeWidth={tick === 0 ? 1.2 : 0.9}
              />
              <text
                x={pad.left - 7}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-500 text-[9px]"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Grouped Bars */}
        {BAR_COMPARISON_DATA.map((item, idx) => {
          const centerX = pad.left + groupW * idx + groupW / 2;
          const x2025 = centerX - barW - gapBetweenBars / 2;
          const x2026 = centerX + gapBetweenBars / 2;
          const y2025 = getY(item.y2025);
          const y2026 = getY(item.y2026);
          const h2025 = pad.top + plotH - y2025;
          const h2026 = pad.top + plotH - y2026;
          const isHovered = hoveredSector === idx;

          return (
            <g
              key={item.sector}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredSector(idx)}
              onMouseLeave={() => setHoveredSector(null)}
            >
              {/* 2025 bar */}
              <rect
                x={x2025}
                y={y2025}
                width={barW}
                height={h2025}
                rx={4}
                fill={isHovered ? '#94a3b8' : '#cbd5e1'}
                className="transition-colors duration-150"
              />
              {/* 2026 bar */}
              <rect
                x={x2026}
                y={y2026}
                width={barW}
                height={h2026}
                rx={4}
                fill={item.color2026}
                opacity={isHovered ? 1 : 0.9}
                className="transition-opacity duration-150"
              />
              {/* X-axis 2-line labels */}
              <text
                x={centerX}
                y={pad.top + plotH + 14}
                textAnchor="middle"
                className="fill-slate-600 text-[9px] font-medium"
              >
                {item.shortLabel[0]}
              </text>
              <text
                x={centerX}
                y={pad.top + plotH + 25}
                textAnchor="middle"
                className="fill-slate-600 text-[9px]"
              >
                {item.shortLabel[1]}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Tooltip */}
      {hoveredSector !== null && (
        <div className="pointer-events-none absolute right-3 top-2 z-10 rounded-lg border border-slate-200 bg-white/95 px-3 py-2 text-xs shadow-lg">
          <div className="mb-1 font-bold text-slate-800">
            {BAR_COMPARISON_DATA[hoveredSector].sector}
          </div>
          <div className="flex items-center justify-between gap-4 text-slate-600">
            <span>Năm 2025:</span>
            <span className="font-semibold text-slate-800">
              {BAR_COMPARISON_DATA[hoveredSector].y2025}%
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-slate-600">
            <span>Năm 2026:</span>
            <span className="font-semibold text-slate-900">
              {BAR_COMPARISON_DATA[hoveredSector].y2026}%
            </span>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="mt-2 flex items-center justify-center gap-5 text-[11px] text-slate-600">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-5 rounded-sm bg-slate-300" />
          <span>Năm 2025 (%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-5 rounded-sm bg-blue-500" />
          <span>Năm 2026 (%)</span>
        </div>
      </div>
    </div>
  );
}

export function SkillGapBarChart({ orientation = 'vertical' }) {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [pinnedSkill, setPinnedSkill] = useState(null);

  const activeSkill = pinnedSkill !== null ? pinnedSkill : hoveredSkill;

  if (orientation === 'horizontal') {
    return (
      <div className="space-y-3 py-3">
        {SAMPLE_SKILL_GAPS.map((item, idx) => {
          const isSelected = activeSkill === idx;
          return (
            <div
              key={item.skill}
              className={`space-y-1 p-2 rounded-xl transition-all cursor-pointer ${
                isSelected ? 'bg-[#F5F3EF] ring-1 ring-[#6A57F2]' : 'hover:bg-slate-50'
              }`}
              onClick={() => {
                setPinnedSkill((prev) => (prev === idx ? null : idx));
                setHoveredSkill((prev) => (prev === idx ? null : idx));
              }}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">{item.skill}</span>
                <span className="text-[11px] font-bold text-[#8B5CF6]">
                  Thiếu hụt (Gap): {item.gap}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#3B82F6] transition-all duration-300"
                    style={{ width: `${item.demand}%` }}
                    title={`Nhu cầu: ${item.demand}%`}
                  />
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#14B8A6] transition-all duration-300"
                    style={{ width: `${item.supply}%` }}
                    title={`Cung: ${item.supply}%`}
                  />
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#8B5CF6] transition-all duration-300"
                    style={{ width: `${item.gap}%` }}
                    title={`Thiếu hụt: ${item.gap}%`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Exact vertical 3-bar column chart matching screenshot
  const width = 560;
  const height = 280;
  const pad = { top: 22, right: 18, bottom: 58, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const maxY = 100;
  const getY = (val) => pad.top + plotH - (val / maxY) * plotH;

  const groupW = plotW / SAMPLE_SKILL_GAPS.length;
  const barW = Math.min(18, groupW * 0.22);
  const barGap = 3;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none overflow-visible"
        role="img"
        aria-label="Top 5 Kỹ Năng Thiếu Hụt Nhiều Nhất"
      >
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
                stroke={tick === 0 ? '#cbd5e1' : '#f1f5f9'}
                strokeWidth={tick === 0 ? 1.4 : 0.8}
              />
              <text
                x={pad.left - 6}
                y={y + 3.5}
                textAnchor="end"
                className="fill-slate-400 text-[9.5px] font-medium"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Vertical divider lines between categories */}
        {SAMPLE_SKILL_GAPS.map((_, idx) => {
          const lineX = pad.left + groupW * idx;
          return (
            <line
              key={idx}
              x1={lineX}
              x2={lineX}
              y1={pad.top}
              y2={pad.top + plotH}
              stroke="#f1f5f9"
              strokeWidth="0.8"
            />
          );
        })}
        {/* Right outer vertical line */}
        <line
          x1={width - pad.right}
          x2={width - pad.right}
          y1={pad.top}
          y2={pad.top + plotH}
          stroke="#f1f5f9"
          strokeWidth="0.8"
        />

        {/* Average reference line */}
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={getY(45)}
          y2={getY(45)}
          stroke="#8B5CF6"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <rect
          x={width - pad.right - 54}
          y={getY(45) - 9}
          width={52}
          height={18}
          rx={5}
          fill="#8B5CF6"
        />
        <text
          x={width - pad.right - 28}
          y={getY(45) + 3.5}
          textAnchor="middle"
          className="fill-white text-[9.5px] font-bold"
        >
          Avg 45%
        </text>

        {/* Grouped Bars */}
        {SAMPLE_SKILL_GAPS.map((item, idx) => {
          const centerX = pad.left + groupW * idx + groupW / 2;
          const xDemand = centerX - barW * 1.5 - barGap;
          const xSupply = centerX - barW / 2;
          const xGap = centerX + barW / 2 + barGap;

          const yDemand = getY(item.demand);
          const ySupply = getY(item.supply);
          const yGap = getY(item.gap);

          const hDemand = pad.top + plotH - yDemand;
          const hSupply = pad.top + plotH - ySupply;
          const hGap = pad.top + plotH - yGap;

          const isSelected = activeSkill === idx;

          return (
            <g
              key={item.skill}
              className="cursor-pointer"
              onClick={() => {
                setPinnedSkill((prev) => (prev === idx ? null : idx));
                setHoveredSkill((prev) => (prev === idx ? null : idx));
              }}
              onMouseEnter={() => {
                if (pinnedSkill === null) setHoveredSkill(idx);
              }}
              onMouseLeave={() => {
                if (pinnedSkill === null) setHoveredSkill(null);
              }}
            >
              {/* Highlight background column when pinned or hovered */}
              {isSelected && (
                <rect
                  x={pad.left + groupW * idx}
                  y={pad.top}
                  width={groupW}
                  height={plotH}
                  fill="rgba(106, 87, 242, 0.08)"
                  rx={4}
                  pointerEvents="none"
                />
              )}

              {/* Demand Bar (Blue) */}
              <rect
                x={xDemand}
                y={yDemand}
                width={barW}
                height={hDemand}
                rx={2.5}
                fill="#3B82F6"
                opacity={isSelected ? 1 : 0.8}
                className="transition-opacity"
              />

              {/* Supply Bar (Teal) */}
              <rect
                x={xSupply}
                y={ySupply}
                width={barW}
                height={hSupply}
                rx={2.5}
                fill="#14B8A6"
                opacity={isSelected ? 1 : 0.8}
                className="transition-opacity"
              />

              {/* Gap Bar (Purple) */}
              <rect
                x={xGap}
                y={yGap}
                width={barW}
                height={hGap}
                rx={2.5}
                fill="#8B5CF6"
                opacity={isSelected ? 1 : 0.8}
                className="transition-opacity"
              />

              {/* X-axis tilted label */}
              <text
                x={centerX}
                y={pad.top + plotH + 16}
                textAnchor="end"
                transform={`rotate(-15 ${centerX} ${pad.top + plotH + 16})`}
                className={`text-[9.5px] transition-colors ${
                  isSelected ? 'fill-[#16151B] font-bold' : 'fill-slate-600 font-medium'
                }`}
              >
                {item.skill}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Dark Tooltip matching screenshot */}
      {activeSkill !== null && (
        <div className="pointer-events-none absolute right-4 top-2 z-10 rounded-xl bg-[#13141C] text-white px-3.5 py-2.5 text-xs shadow-xl border border-white/10">
          <div className="mb-1.5 font-extrabold text-white text-[12px]">
            {SAMPLE_SKILL_GAPS[activeSkill].skill}
          </div>
          <div className="flex items-center justify-between gap-5 py-0.5 text-[#38BDF8] font-semibold text-[11px]">
            <span>Nhu cầu (Demand):</span>
            <span className="font-bold text-white">{SAMPLE_SKILL_GAPS[activeSkill].demand}%</span>
          </div>
          <div className="flex items-center justify-between gap-5 py-0.5 text-[#2DD4BF] font-semibold text-[11px]">
            <span>Cung lao động (Supply):</span>
            <span className="font-bold text-white">{SAMPLE_SKILL_GAPS[activeSkill].supply}%</span>
          </div>
          <div className="flex items-center justify-between gap-5 py-0.5 text-[#C084FC] font-semibold text-[11px]">
            <span>Thiếu hụt (Gap):</span>
            <span className="font-bold text-white">{SAMPLE_SKILL_GAPS[activeSkill].gap}%</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper to calculate SVG donut arc path
function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeDonutSlice(cx, cy, rInner, rOuter, startAngle, endAngle) {
  const safeEnd = endAngle >= startAngle + 360 ? startAngle + 359.99 : endAngle;
  const startOuter = polarToCartesian(cx, cy, rOuter, safeEnd);
  const endOuter = polarToCartesian(cx, cy, rOuter, startAngle);
  const startInner = polarToCartesian(cx, cy, rInner, startAngle);
  const endInner = polarToCartesian(cx, cy, rInner, safeEnd);

  const largeArcFlag = safeEnd - startAngle <= 180 ? '0' : '1';

  return [
    'M',
    startOuter.x,
    startOuter.y,
    'A',
    rOuter,
    rOuter,
    0,
    largeArcFlag,
    0,
    endOuter.x,
    endOuter.y,
    'L',
    startInner.x,
    startInner.y,
    'A',
    rInner,
    rInner,
    0,
    largeArcFlag,
    1,
    endInner.x,
    endInner.y,
    'Z',
  ].join(' ');
}

export function IndustryDistributionChart() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const totalCount = SAMPLE_INDUSTRY_DIST.reduce(
    (sum, item) => sum + (item.count || 0),
    0
  );

  const cx = 150;
  const cy = 120;
  const rOuter = 95;
  const rInner = 52;

  // Compute angles for each slice
  const slices = [];
  let accAngle = 0;
  for (let idx = 0; idx < SAMPLE_INDUSTRY_DIST.length; idx += 1) {
    const item = SAMPLE_INDUSTRY_DIST[idx];
    const sliceCount = item.count > 0 ? item.count : 40; // give small visual arc to 0
    const sliceAngle = (sliceCount / (totalCount + 40)) * 360;
    const startAngle = accAngle;
    const endAngle = accAngle + sliceAngle;
    accAngle = endAngle;

    slices.push({
      ...item,
      idx,
      startAngle,
      endAngle,
      d: describeDonutSlice(cx, cy, rInner, rOuter, startAngle, endAngle),
    });
  }

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="relative">
        <svg
          viewBox="0 0 300 240"
          className="h-[210px] w-[260px] select-none overflow-visible"
          role="img"
          aria-label="Biểu đồ phân bố ngành nghề"
        >
          {slices.map((slice) => {
            const isHovered = hoveredIdx === slice.idx;
            return (
              <path
                key={slice.name}
                d={slice.d}
                fill={slice.color}
                opacity={isHovered ? 1 : 0.92}
                className="cursor-pointer transition-all duration-200 hover:opacity-100"
                style={{
                  transformOrigin: `${cx}px ${cy}px`,
                  transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                }}
                onMouseEnter={() => setHoveredIdx(slice.idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        {/* Center label */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <span className="block text-[11px] font-bold text-slate-400">
            TỔNG CỘNG
          </span>
          <span className="block text-base font-black text-slate-800">
            {totalCount.toLocaleString('vi-VN')}
          </span>
        </div>

        {/* Tooltip on hover */}
        {hoveredIdx !== null && (
          <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs shadow-md">
            <span
              className="font-bold"
              style={{ color: SAMPLE_INDUSTRY_DIST[hoveredIdx].color }}
            >
              {SAMPLE_INDUSTRY_DIST[hoveredIdx].name}:
            </span>{' '}
            <span className="font-semibold text-slate-800">
              {SAMPLE_INDUSTRY_DIST[hoveredIdx].count} tin
            </span>
          </div>
        )}
      </div>

      {/* Legend below donut matching Image 1 */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-[#57535F]">
        {SAMPLE_INDUSTRY_DIST.map((item) => (
          <span key={item.name} className="inline-flex items-center gap-1.5 font-medium">
            <span
              className="h-3 w-4 rounded-xs"
              style={{ backgroundColor: item.color }}
            />
            <span>
              {item.name} ({item.count})
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
