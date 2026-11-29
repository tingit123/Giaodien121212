/* Lucian UX/UI Prompt #354 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#354 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import { NAV_TABS } from '../data/dashboardData';
import './MorphingMegaMenu.css';

export default function MorphingMegaMenu({ activeTab, onTabChange }) {
  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({ x: 0, width: 0 });

  const activeIndex = NAV_TABS.findIndex((t) => t.id === activeTab);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;

  const updatePill = useCallback((idx) => {
    const el = tabRefs.current[idx];
    if (el) {
      setPillStyle({
        x: el.offsetLeft,
        width: el.offsetWidth,
      });
    }
  }, []);

  useEffect(() => {
    updatePill(safeIndex);
    const timeout = setTimeout(() => updatePill(safeIndex), 50);

    const handleResize = () => updatePill(safeIndex);
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', handleResize);
    };
  }, [safeIndex, updatePill]);

  const handleTabClick = (tabId, idx) => {
    updatePill(idx);
    onTabChange(tabId);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (index + 1) % NAV_TABS.length;
      tabRefs.current[next]?.focus();
      handleTabClick(NAV_TABS[next].id, next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (index - 1 + NAV_TABS.length) % NAV_TABS.length;
      tabRefs.current[prev]?.focus();
      handleTabClick(NAV_TABS[prev].id, prev);
    } else if (e.key === 'Home') {
      e.preventDefault();
      tabRefs.current[0]?.focus();
      handleTabClick(NAV_TABS[0].id, 0);
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = NAV_TABS.length - 1;
      tabRefs.current[last]?.focus();
      handleTabClick(NAV_TABS[last].id, last);
    }
  };

  return (
    <div className="u354-wrapper">
      {/* Top Navbar with Gliding Pill (Prompt #354 & #039) */}
      <nav
        className="u354-nav"
        role="tablist"
        aria-label="Thanh điều hướng chính"
      >
        {/* Sliding Pill Indicator */}
        <span
          className="u354-pill"
          aria-hidden="true"
          style={{
            transform: `translateX(${pillStyle.x}px)`,
            width: `${pillStyle.width}px`,
          }}
        />

        {NAV_TABS.map((tab, idx) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`u354-tab ${isActive ? 'is-active-app' : ''}`}
              onClick={() => handleTabClick(tab.id, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              {tab.hasSparkle && (
                <Sparkles
                  className={`h-3.5 w-3.5 transition-colors ${
                    isActive ? 'text-amber-300' : 'text-amber-500'
                  }`}
                />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
