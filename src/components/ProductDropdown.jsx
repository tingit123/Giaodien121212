/* Lucian UX/UI Prompt #413 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#413 */

import { useState, useRef, useEffect, useId } from 'react';
import './ProductDropdown.css';

export default function ProductDropdown({
  value,
  onChange,
  options = [],
  placeholder = 'Chọn mục...',
  ariaLabel = 'Dropdown menu',
}) {
  const [open, setOpen] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [hlTop, setHlTop] = useState(6);

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const itemRefs = useRef([]);

  const tOpenRef = useRef(null);
  const tCloseRef = useRef(null);
  const hoverAtRef = useRef(0);
  const uid = useId().replace(/:/g, '') + 'u413';

  const selectedOption = options.find((opt) => opt.id === value) || options[0];

  const clearTimers = () => {
    if (tOpenRef.current) clearTimeout(tOpenRef.current);
    if (tCloseRef.current) clearTimeout(tCloseRef.current);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  // Update highlight position
  const mark = (idx, focus = false) => {
    setHighlightIdx(idx);
    if (idx >= 0 && itemRefs.current[idx]) {
      setHlTop(itemRefs.current[idx].offsetTop);
      if (focus) {
        itemRefs.current[idx].focus({ preventScroll: true });
      }
    }
  };

  const setOpenState = (v, backToTrigger = false) => {
    clearTimers();
    setOpen(v);
    if (!v) {
      mark(-1);
      if (backToTrigger) {
        triggerRef.current?.focus({ preventScroll: true });
      }
    }
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse') {
      clearTimers();
      if (!open) {
        tOpenRef.current = setTimeout(() => {
          hoverAtRef.current = Date.now();
          setOpenState(true);
        }, 120);
      }
    }
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse') {
      clearTimers();
      if (open) {
        tCloseRef.current = setTimeout(() => {
          setOpenState(false);
        }, 220);
      }
    }
  };

  // Close on outside pointer click
  useEffect(() => {
    const handleOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpenState(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, []);

  const handleTriggerClick = () => {
    if (open && Date.now() - hoverAtRef.current < 450) return;
    setOpenState(!open);
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter') {
      e.preventDefault();
      setOpenState(true);
      mark(e.key === 'ArrowUp' ? options.length - 1 : 0, true);
    } else if (e.key === 'Escape' && open) {
      e.preventDefault();
      e.stopPropagation();
      setOpenState(false, true);
    }
  };

  const handlePanelKeyDown = (e) => {
    const n = options.length;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setOpenState(false, true);
      return;
    }

    let to = null;
    if (e.key === 'ArrowDown') to = highlightIdx + 1;
    else if (e.key === 'ArrowUp') to = highlightIdx - 1;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;

    if (to !== null) {
      e.preventDefault();
      const targetIdx = (to + n) % n;
      mark(targetIdx, true);
    }
  };

  const handleItemClick = (opt) => {
    onChange?.(opt.id, opt);
    setOpenState(false, true);
  };

  return (
    <div
      ref={rootRef}
      className={`ux u413 ${open ? 'is-open' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpenState(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="u413-tr"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={`${uid}-panel`}
        aria-label={`${ariaLabel}: ${selectedOption?.label || placeholder}`}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="u413-tr-left">
          {selectedOption?.icon && (
            <span className="u413-tr-ic" aria-hidden="true">
              {selectedOption.icon}
            </span>
          )}
          <span className="u413-tr-label">
            {selectedOption?.label || placeholder}
          </span>
        </span>
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.8 6 7.8l3-3" />
        </svg>
      </button>

      <div
        id={`${uid}-panel`}
        ref={panelRef}
        className={`u413-pn ${highlightIdx >= 0 ? 'is-hl' : ''}`}
        role="region"
        aria-label={ariaLabel}
        onKeyDown={handlePanelKeyDown}
        onPointerLeave={() => mark(-1)}
      >
        {/* Soft Gliding Highlight */}
        <span
          className="u413-hl"
          aria-hidden="true"
          style={{ '--hy': `${hlTop}px` }}
        />

        <ul className="u413-ls" role="menu">
          {options.map((opt, idx) => {
            const isSelected = opt.id === value;
            const isHover = highlightIdx === idx;
            const colorClass = opt.colorClass || `u413-c${(idx % 5) + 1}`;

            return (
              <li key={opt.id} role="none">
                <div
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                  className={`u413-it ${isHover ? 'is-on' : ''} ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  style={{ '--i': idx }}
                  onClick={() => handleItemClick(opt)}
                  onPointerEnter={() => mark(idx)}
                >
                  <span className={`u413-ic ${colorClass}`} aria-hidden="true">
                    {opt.icon || (
                      <svg viewBox="0 0 18 18">
                        <circle cx="9" cy="9" r="4.5" />
                      </svg>
                    )}
                  </span>
                  <div className="u413-tx">
                    <b>{opt.label}</b>
                    {opt.subtitle && <small>{opt.subtitle}</small>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
