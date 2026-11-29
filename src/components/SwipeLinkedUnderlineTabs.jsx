/* Lucian UX/UI Prompt #048 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#048 */

import { useRef, useEffect, useCallback } from 'react';
import { NAV_TABS } from '../data/dashboardData';
import './SwipeLinkedUnderlineTabs.css';

export default function SwipeLinkedUnderlineTabs({
  activeTab,
  onTabChange,
  tabs = NAV_TABS,
  pagesRef,
  ariaLabel = 'Thanh điều hướng chính',
}) {
  const tabsRef = useRef(null);
  const tabRefs = useRef([]);
  const wrapperRef = useRef(null);
  const lineRef = useRef(null);
  const lastActiveIndexRef = useRef(0);
  const isNavigatingRef = useRef(false);
  const animFrameRef = useRef(null);
  const pagesContainerRef = useRef(null);

  useEffect(() => {
    pagesContainerRef.current = pagesRef?.current || null;
  });

  const activeIndex = tabs.findIndex((t) => t.id === activeTab);
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;

  // Direct calculation of underline position & sine stretch width
  const updateLineDirect = useCallback(
    (f) => {
      const tabsEl = tabsRef.current;
      const lineEl = lineRef.current;
      if (!tabsEl || !lineEl || tabRefs.current.length === 0) return;

      const total = tabs.length;
      const clampedF = Math.max(0, Math.min(total - 1, f));
      const i = Math.floor(clampedF);
      const t = clampedF - i;
      const a = tabRefs.current[i];
      const b = tabRefs.current[Math.min(i + 1, total - 1)];

      if (!a || !b) return;

      const pad = 12;
      const lA = a.offsetLeft + pad;
      const lB = b.offsetLeft + pad;
      const wA = Math.max(20, a.offsetWidth - pad * 2);
      const wB = Math.max(20, b.offsetWidth - pad * 2);

      // Prompt #048 rubber-band sine stretch
      const stretch = Math.sin(t * Math.PI) * 26;
      const l = lA + (lB - lA) * t - Math.sin(t * Math.PI) * 6;
      const wd = wA + (wB - wA) * t + stretch;

      lineEl.style.transform = `translateX(${l.toFixed(1)}px)`;
      lineEl.style.width = `${wd.toFixed(1)}px`;
    },
    [tabs.length]
  );

  // Smoothly center the chosen tab in horizontal scrollable tab list
  const centerTab = useCallback((idx) => {
    const bar = tabsRef.current;
    const t = tabRefs.current[idx];
    if (!bar || !t) return;
    const rm =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bar.scrollTo({
      left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2,
      behavior: rm ? 'auto' : 'smooth',
    });
  }, []);

  // Update edges fade hints (--fl, --fr)
  const updateEdges = useCallback(() => {
    const bar = tabsRef.current;
    const wrp = wrapperRef.current;
    if (!bar || !wrp) return;

    const max = bar.scrollWidth - bar.clientWidth;
    wrp.style.setProperty('--fl', bar.scrollLeft > 4 ? '1' : '0');
    wrp.style.setProperty('--fr', bar.scrollLeft < max - 4 ? '1' : '0');
  }, []);

  // Smooth custom requestAnimationFrame transition to eliminate sudden jumps and browser snap jarring
  const animateScrollTo = useCallback(
    (targetLeft, onDone) => {
      const pages = pagesContainerRef.current;
      if (!pages) {
        onDone?.();
        return;
      }
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }

      const startLeft = pages.scrollLeft;
      const distance = targetLeft - startLeft;
      const w = pages.clientWidth || 1;

      if (Math.abs(distance) < 2) {
        pages.scrollLeft = targetLeft;
        onDone?.();
        return;
      }

      // 580ms duration - luxurious, smooth, not rushed or jerky
      const duration = 580;
      const startTime = performance.now();

      // Temporarily remove scroll snap during animated transition to avoid stuttering
      pages.style.scrollSnapType = 'none';

      // Quartic ease-out deceleration curve
      const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutQuart(progress);

        const currentLeft = startLeft + distance * eased;
        pages.scrollLeft = currentLeft;

        const f = Math.max(0, Math.min(tabs.length - 1, currentLeft / w));
        updateLineDirect(f);

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(step);
        } else {
          pages.scrollLeft = targetLeft;
          pages.style.scrollSnapType = 'x mandatory';
          const finalF = Math.max(0, Math.min(tabs.length - 1, targetLeft / w));
          updateLineDirect(finalF);
          onDone?.();
        }
      };

      animFrameRef.current = requestAnimationFrame(step);
    },
    [tabs.length, updateLineDirect]
  );

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Navigate to a specific tab index
  const goTo = useCallback(
    (idx, focus = false) => {
      const targetIdx = Math.max(0, Math.min(tabs.length - 1, idx));
      lastActiveIndexRef.current = targetIdx;
      if (focus) {
        tabRefs.current[targetIdx]?.focus?.({ preventScroll: true });
      }
      const pages = pagesContainerRef.current;
      const rm =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      isNavigatingRef.current = true;
      centerTab(targetIdx);
      onTabChange?.(tabs[targetIdx].id);

      if (pages) {
        const w = pages.clientWidth || 1;
        const targetLeft = targetIdx * w;

        if (rm) {
          pages.scrollLeft = targetLeft;
          updateLineDirect(targetIdx);
          isNavigatingRef.current = false;
        } else {
          animateScrollTo(targetLeft, () => {
            isNavigatingRef.current = false;
          });
        }
      } else {
        updateLineDirect(targetIdx);
        isNavigatingRef.current = false;
      }
    },
    [tabs, updateLineDirect, centerTab, onTabChange, animateScrollTo]
  );

  // Listen for scroll on pagesRef to stretch the underline dynamically
  useEffect(() => {
    const pages = pagesRef?.current;
    if (!pages) return;

    let ticking = false;

    const handlePagesScroll = () => {
      if (isNavigatingRef.current) return;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const w = pages.clientWidth || 1;
        const f = Math.max(0, Math.min(tabs.length - 1, pages.scrollLeft / w));
        updateLineDirect(f);

        const targetIdx = Math.round(f);
        if (
          !isNavigatingRef.current &&
          targetIdx !== lastActiveIndexRef.current
        ) {
          lastActiveIndexRef.current = targetIdx;
          centerTab(targetIdx);
          onTabChange?.(tabs[targetIdx].id);
        }
      });
    };

    pages.addEventListener('scroll', handlePagesScroll, { passive: true });
    return () => {
      pages.removeEventListener('scroll', handlePagesScroll);
    };
  }, [pagesRef, tabs, updateLineDirect, centerTab, onTabChange]);

  // Pointer drag on pages container (swipe gestures on desktop)
  useEffect(() => {
    const pages = pagesRef?.current;
    if (!pages) return;

    let dragging = false;
    let sx = 0;
    let sl = 0;
    let v = 0;
    let lx = 0;
    let tm = null;

    const handlePointerDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      // Do not intercept clicks on interactive elements
      const interactive = e.target.closest(
        'button, a, input, select, textarea, [role="button"], [role="listbox"], [role="option"], [role="tab"], .u095m, .u095-chart, .u031-root, .u097-donut, .recharts-wrapper, table, .cursor-pointer, [tabindex="0"]'
      );
      if (interactive) return;

      dragging = true;
      sx = lx = e.clientX;
      sl = pages.scrollLeft;
      v = 0;
      pages.classList.add('drag');
      try {
        pages.setPointerCapture?.(e.pointerId);
      } catch {}
    };

    const handlePointerMove = (e) => {
      if (!dragging) return;
      v = e.clientX - lx;
      lx = e.clientX;
      pages.scrollLeft = sl - (e.clientX - sx);
    };

    const end = () => {
      if (!dragging) return;
      dragging = false;
      const w = pages.clientWidth || 1;
      const f = pages.scrollLeft / w;
      const n =
        Math.abs(v) > 4
          ? v < 0
            ? Math.ceil(f)
            : Math.floor(f)
          : Math.round(f);
      goTo(n);
      const done = () => {
        pages.removeEventListener('scrollend', done);
        if (tm) clearTimeout(tm);
        pages.classList.remove('drag');
      };
      tm = setTimeout(done, 600);
      pages.addEventListener('scrollend', done);
    };

    pages.addEventListener('pointerdown', handlePointerDown);
    pages.addEventListener('pointermove', handlePointerMove);
    pages.addEventListener('pointerup', end);
    pages.addEventListener('pointercancel', end);

    return () => {
      pages.removeEventListener('pointerdown', handlePointerDown);
      pages.removeEventListener('pointermove', handlePointerMove);
      pages.removeEventListener('pointerup', end);
      pages.removeEventListener('pointercancel', end);
      if (tm) clearTimeout(tm);
    };
  }, [pagesRef, goTo]);

  // Sync when activeTab changes externally
  useEffect(() => {
    if (safeIndex !== lastActiveIndexRef.current) {
      lastActiveIndexRef.current = safeIndex;
      const pages = pagesContainerRef.current;
      const rm =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (pages) {
        pages.scrollTo({
          left: safeIndex * pages.clientWidth,
          behavior: rm ? 'auto' : 'smooth',
        });
      }
      updateLineDirect(safeIndex);
      centerTab(safeIndex);
    }
  }, [safeIndex, pagesRef, updateLineDirect, centerTab]);

  // Initial mount & resize sync
  useEffect(() => {
    const timer = setTimeout(() => {
      lastActiveIndexRef.current = safeIndex;
      updateLineDirect(safeIndex);
      centerTab(safeIndex);
      updateEdges();
      if (pagesRef?.current) {
        pagesRef.current.scrollLeft = safeIndex * pagesRef.current.clientWidth;
      }
    }, 40);

    const handleResize = () => {
      if (pagesRef?.current) {
        pagesRef.current.scrollLeft =
          lastActiveIndexRef.current * pagesRef.current.clientWidth;
      }
      updateLineDirect(lastActiveIndexRef.current);
      updateEdges();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, [safeIndex, pagesRef, updateLineDirect, centerTab, updateEdges]);

  const handleTabClick = (idx) => {
    goTo(idx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleKeyDown = (e, index) => {
    const total = tabs.length;
    let nextIndex = null;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextIndex = (index + 1) % total;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIndex = (index - 1 + total) % total;
    } else if (e.key === 'Home') {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      goTo(nextIndex, true);
    }
  };

  return (
    <div className="ux u048-wrap">
      <div ref={wrapperRef} className="u048-tw">
        <div
          ref={tabsRef}
          className="u048-tabs"
          role="tablist"
          aria-label={ariaLabel}
          onScroll={updateEdges}
        >
          {/* Underline indicator with dynamic sine stretch */}
          <span
            ref={lineRef}
            className="u048-line"
            aria-hidden="true"
          />

          {tabs.map((tab, idx) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`u048-t-${tab.id}`}
                aria-controls={`u048-p-${tab.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                className="u048-tab"
                onClick={() => handleTabClick(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
