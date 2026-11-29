/* Lucian UX/UI Prompt #031 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#031 */

import { useState, useRef, useEffect, useId } from 'react';
import './CustomSelectListbox.css';

const DEFAULT_GRADIENTS = [
  'linear-gradient(140deg,#6A57F2,#3D8BFF)',
  'linear-gradient(140deg,#38D9A9,#4DABF7)',
  'linear-gradient(140deg,#FFA94D,#F783AC)',
  'linear-gradient(140deg,#FF7A93,#8B6CFF)',
  'linear-gradient(140deg,#22C3A6,#0EA5E9)',
];

export default function CustomSelectListbox({
  options = [],
  value,
  onChange,
  placeholder = 'Chọn một mục...',
  ariaLabel = 'Select option',
  showBadge = false,
  openOnHover = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = options.findIndex((o) => o.id === value || o.value === value);
  const initialIndex = selectedIndex >= 0 ? selectedIndex : 0;
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const hlRef = useRef(null);
  const typedRef = useRef('');
  const typeTimeoutRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const uid = useId().replace(/:/g, '') + 'sel';

  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
      if (typeTimeoutRef.current) clearTimeout(typeTimeoutRef.current);
    };
  }, []);

  const scrollActiveIntoView = (idx) => {
    if (!listRef.current) return;
    const optionEls = listRef.current.querySelectorAll('.u031-o');
    const optEl = optionEls[idx];
    if (optEl) {
      optEl.scrollIntoView({ block: 'nearest' });
    }
  };

  const handleOpen = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    const idx = selectedIndex >= 0 ? selectedIndex : 0;
    setActiveIndex(idx);
    setIsOpen(true);
    setTimeout(() => {
      if (hlRef.current) {
        if (selectedIndex >= 0) {
          hlRef.current.style.opacity = '1';
          hlRef.current.style.setProperty('--i', idx);
        } else {
          hlRef.current.style.opacity = '0';
        }
      }
      if (selectedIndex >= 0) scrollActiveIntoView(idx);
      listRef.current?.focus?.({ preventScroll: true });
    }, 30);
  };

  const handleClose = (refocus = false) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsOpen(false);
    if (refocus) {
      btnRef.current?.focus?.({ preventScroll: true });
    }
  };

  const handleMouseEnter = () => {
    if (!openOnHover) return;
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    handleOpen();
  };

  const handleMouseLeave = () => {
    if (!openOnHover) return;
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 180);
  };

  const handleChoose = (idx) => {
    const opt = options[idx];
    if (opt) {
      onChange?.(opt.id ?? opt.value ?? opt);
    }
    handleClose(true);
  };

  const handlePointerMove = (idx) => {
    if (activeIndex !== idx) {
      setActiveIndex(idx);
      if (hlRef.current) {
        hlRef.current.style.setProperty('--i', idx);
      }
    }
  };

  const handleKeyDownList = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.min(options.length - 1, activeIndex + 1);
      setActiveIndex(next);
      if (hlRef.current) hlRef.current.style.setProperty('--i', next);
      scrollActiveIntoView(next);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = Math.max(0, activeIndex - 1);
      setActiveIndex(prev);
      if (hlRef.current) hlRef.current.style.setProperty('--i', prev);
      scrollActiveIntoView(prev);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
      if (hlRef.current) hlRef.current.style.setProperty('--i', 0);
      scrollActiveIntoView(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      const end = options.length - 1;
      setActiveIndex(end);
      if (hlRef.current) hlRef.current.style.setProperty('--i', end);
      scrollActiveIntoView(end);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleChoose(activeIndex);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleClose(true);
    } else if (e.key === 'Tab') {
      handleClose(false);
    } else if (e.key.length === 1) {
      typedRef.current += e.key.toLowerCase();
      clearTimeout(typeTimeoutRef.current);
      typeTimeoutRef.current = setTimeout(() => {
        typedRef.current = '';
      }, 600);

      const hit = options.findIndex((o) => {
        const text = (o.label || o.name || '').toLowerCase();
        return text.indexOf(typedRef.current) === 0;
      });

      if (hit >= 0) {
        setActiveIndex(hit);
        if (hlRef.current) hlRef.current.style.setProperty('--i', hit);
        scrollActiveIntoView(hit);
      }
    }
  };

  const displayBadge = selectedOption?.badge || (selectedOption?.label ? selectedOption.label.slice(0, 2).toUpperCase() : '•');
  const displayGradient = selectedOption?.gradient || DEFAULT_GRADIENTS[selectedIndex >= 0 ? selectedIndex % DEFAULT_GRADIENTS.length : 0];
  const hasSelection = Boolean(selectedOption && selectedOption.id !== '');

  return (
    <div
      ref={rootRef}
      className={`u031-f ${isOpen ? 'is-open' : ''} ${!showBadge ? 'no-badge' : ''} ${hasSelection ? 'is-ok' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Trigger Button */}
      <button
        ref={btnRef}
        type="button"
        className="u031-btn"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={uid}
        onClick={() => (isOpen ? handleClose(true) : handleOpen())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            handleOpen();
          }
        }}
      >
        {showBadge && selectedOption && (
          <span
            className="u031-flag"
            style={{ '--c': displayGradient }}
            aria-hidden="true"
          >
            {displayBadge}
          </span>
        )}
        <span className="u031-v">
          <b className={!selectedOption ? 'is-placeholder' : ''}>
            {selectedOption?.label || selectedOption?.name || placeholder}
          </b>
          {selectedOption?.sublabel && <small>{selectedOption.sublabel}</small>}
        </span>
        <svg className="u031-car" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M4.5 7l4.5 4.5L13.5 7" />
        </svg>
      </button>

      {/* Dropdown Listbox with Gliding Highlight Bar */}
      <ul
        id={uid}
        ref={listRef}
        className={`u031-list ${isOpen ? 'is-open' : ''}`}
        role="listbox"
        tabIndex={-1}
        aria-label={ariaLabel}
        onKeyDown={handleKeyDownList}
      >
        {/* Gliding highlight bar */}
        <li
          ref={hlRef}
          className="u031-hl"
          role="presentation"
          aria-hidden="true"
        />

        {options.map((opt, idx) => {
          const isSelected = idx === selectedIndex;
          const optBadge = opt.badge || (opt.label ? opt.label.slice(0, 2).toUpperCase() : `${idx + 1}`);
          const optGradient = opt.gradient || DEFAULT_GRADIENTS[idx % DEFAULT_GRADIENTS.length];

          return (
            <li
              key={opt.id ?? opt.value ?? idx}
              id={`${uid}-${idx}`}
              className="u031-o"
              role="option"
              aria-selected={isSelected}
              onPointerMove={() => handlePointerMove(idx)}
              onClick={() => handleChoose(idx)}
            >
              {showBadge && (
                <span
                  className="u031-flag"
                  style={{ '--c': optGradient }}
                  aria-hidden="true"
                >
                  {optBadge}
                </span>
              )}
              <b>{opt.label || opt.name}</b>
              {opt.sublabel && <small>{opt.sublabel}</small>}
              <svg className="u031-ck" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M4 9.5l3.5 3.5L14 6" />
              </svg>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
