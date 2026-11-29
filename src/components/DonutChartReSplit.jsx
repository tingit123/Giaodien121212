/* Lucian UX/UI Prompt #097 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#097 */

import { useState, useMemo } from 'react';
import './DonutChartReSplit.css';

const DEFAULT_SECTORS = [
  { id: 'it', name: 'IT & Công nghệ', count: 355, color: '#0D9488' },
  { id: 'tourism', name: 'Du lịch', count: 250, color: '#10B981' },
  { id: 'logistics', name: 'Logistics', count: 180, color: '#F59E0B' },
  { id: 'economy', name: 'Kinh tế', count: 201, color: '#EF4444' },
];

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
    startOuter.x.toFixed(2),
    startOuter.y.toFixed(2),
    'A',
    rOuter,
    rOuter,
    0,
    largeArcFlag,
    0,
    endOuter.x.toFixed(2),
    endOuter.y.toFixed(2),
    'L',
    startInner.x.toFixed(2),
    startInner.y.toFixed(2),
    'A',
    rInner,
    rInner,
    0,
    largeArcFlag,
    1,
    endInner.x.toFixed(2),
    endInner.y.toFixed(2),
    'Z',
  ].join(' ');
}

export default function DonutChartReSplit({
  items = DEFAULT_SECTORS,
  title = 'PHÂN BỐ NGÀNH NGHỀ',
  subtitle = 'Tỷ lệ tin tuyển dụng theo ngành',
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const cx = 115;
  const cy = 115;
  const rOuter = 92;
  const rInner = 55;

  // Total count of all sectors (permanently fixed)
  const totalCount = useMemo(
    () => items.reduce((acc, curr) => acc + (curr.count || 0), 0),
    [items]
  );

  const visualTotal = useMemo(
    () =>
      items.reduce(
        (acc, curr) => acc + (curr.count > 0 ? curr.count : curr.visualWeight || 35),
        0
      ),
    [items]
  );

  // Compute donut slices (fixed, all sectors always present)
  const slices = useMemo(() => {
    if (items.length === 0 || visualTotal === 0) return [];

    let currentAngle = 0;
    const result = [];

    for (let idx = 0; idx < items.length; idx += 1) {
      const item = items[idx];
      const countVal = item.count > 0 ? item.count : item.visualWeight || 35;
      const sliceAngle = (countVal / visualTotal) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sliceAngle;
      currentAngle = endAngle;

      result.push({
        ...item,
        startAngle,
        endAngle,
        d: describeDonutSlice(cx, cy, rInner, rOuter, startAngle, endAngle),
      });
    }
    return result;
  }, [items, visualTotal, cx, cy, rInner, rOuter]);

  const hoveredItem = items.find((i) => i.id === hoveredId);

  const handleChipClick = (id) => {
    setHoveredId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={`u097-wrap ${hoveredId ? 'has-hover' : ''}`}
      role="region"
      aria-label={`${title} - ${subtitle}`}
    >
      {/* Donut Stage */}
      <div className="u097-stage">
        <svg
          viewBox={`0 0 ${cx * 2} ${cy * 2}`}
          className="u097-svg"
          aria-hidden="true"
        >
          {slices.map((slice) => {
            const isHover = hoveredId === slice.id;
            return (
              <path
                key={slice.id}
                d={slice.d}
                fill={slice.color}
                className={`u097-slice ${isHover ? 'is-hover' : ''}`}
                onMouseEnter={() => setHoveredId(slice.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleChipClick(slice.id)}
              />
            );
          })}
        </svg>

        {/* Center Text with Live Hover Inspection */}
        <div className="u097-center">
          <span className="u097-sub">
            {hoveredItem ? hoveredItem.name : 'TỔNG CỘNG'}
          </span>

          <b className="u097-val">
            {hoveredItem
              ? hoveredItem.count.toLocaleString('vi-VN')
              : totalCount.toLocaleString('vi-VN')}
          </b>

          <span className="u097-foot">
            {hoveredItem
              ? `${(
                  (hoveredItem.count / (totalCount || 1)) *
                  100
                ).toFixed(1)}% thị phần`
              : 'tin tuyển dụng'}
          </span>
        </div>
      </div>

      {/* Category Chips Below (Fixed, always solid) */}
      <div className="u097-chips" role="group" aria-label="Danh mục ngành nghề">
        {items.map((item) => {
          const isHover = hoveredId === item.id;

          return (
            <button
              key={item.id}
              type="button"
              className={`u097-chip ${isHover ? 'is-hover' : ''}`}
              style={{ '--c': item.color }}
              onClick={() => handleChipClick(item.id)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={`Ngành ${item.name}: ${item.count} tin tuyển dụng`}
            >
              <div className="u097-chip-l">
                <span className="u097-dot" aria-hidden="true" />
                <span className="u097-chip-name">{item.name}</span>
              </div>
              <span className="u097-chip-num">{item.count}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
