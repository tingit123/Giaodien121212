/* Lucian UX/UI Prompt #039 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#039 */

import { useRef, useEffect, useState, useId } from 'react';
import './SlidingPillTabs.css';

export default function SlidingPillTabs({
  tabs = [],
  activeTab,
  onChange,
  ariaLabel = 'Categories',
}) {
  const containerRef = useRef(null);
  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({ x: 0, width: 0, animated: false });
  const listId = useId().replace(/:/g, '') + 'tablist';

  const currentIndex = tabs.findIndex((t) => t === activeTab);
  const safeIndex = currentIndex >= 0 ? currentIndex : 0;

  const updatePill = (index, animate = true) => {
    const tabEl = tabRefs.current[index];
    if (tabEl) {
      setPillStyle({
        x: tabEl.offsetLeft,
        width: tabEl.offsetWidth,
        animated: animate,
      });
    }
  };

  useEffect(() => {
    // Initial pill setup
    updatePill(safeIndex, false);
    const timeout = setTimeout(() => updatePill(safeIndex, true), 50);

    const handleResize = () => updatePill(safeIndex, false);
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [safeIndex, tabs]);

  const handleSelect = (index, focus = false) => {
    if (index === safeIndex) return;
    const direction = index > safeIndex ? 1 : -1;
    updatePill(index, true);
    onChange?.(tabs[index], direction);

    if (focus && tabRefs.current[index]) {
      tabRefs.current[index].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % tabs.length;
      handleSelect(nextIndex, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + tabs.length) % tabs.length;
      handleSelect(prevIndex, true);
    }
  };

  return (
    <div className="u039-tabs-wrapper">
      <div
        id={listId}
        ref={containerRef}
        className="u039-tabs"
        role="tablist"
        aria-label={ariaLabel}
      >
        {/* Sliding black pill */}
        <span
          className="u039-pill"
          aria-hidden="true"
          style={{
            transform: `translateX(${pillStyle.x}px)`,
            width: `${pillStyle.width}px`,
            transition: pillStyle.animated
              ? 'transform .5s cubic-bezier(.34,1.45,.64,1), width .5s cubic-bezier(.34,1.45,.64,1)'
              : 'none',
          }}
        />

        {/* Tab Buttons */}
        {tabs.map((tab, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={tab}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className="u039-tab"
              onClick={() => handleSelect(idx, false)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
}
