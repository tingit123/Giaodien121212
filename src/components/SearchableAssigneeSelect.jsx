/* Lucian UX/UI Prompt #430 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#430 */

import { useState, useRef, useEffect, useId } from 'react';
import './SearchableAssigneeSelect.css';

const DEFAULT_ASSIGNEES = [
  {
    id: 'candidate',
    name: 'Nguyễn Văn An',
    role: 'Ứng viên (IT & AI)',
    badge: 'Candidate',
    color: '#6A57F2',
    avatar: 'A',
  },
  {
    id: 'employer',
    name: 'Trần Bích Ngọc',
    role: 'Nhà tuyển dụng (HR Tech)',
    badge: 'HR',
    color: '#2F8FE0',
    avatar: 'N',
  },
  {
    id: 'admin',
    name: 'Lê Hoàng Nam',
    role: 'Quản trị viên hệ thống',
    badge: 'Admin',
    color: '#E08A2F',
    avatar: 'L',
  },
  {
    id: 'guest',
    name: 'Khách trải nghiệm',
    role: 'Demo Role (Khách)',
    badge: 'Guest',
    color: '#16A37B',
    avatar: 'K',
  },
];

export default function SearchableAssigneeSelect({
  value = 'guest',
  onChange,
  items = DEFAULT_ASSIGNEES,
  placeholder = 'Tìm vai trò, tên nhân sự...',
  ariaLabel = 'Chọn vai trò / Người phụ trách',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [actIndex, setActIndex] = useState(-1);
  const [isNew, setIsNew] = useState(false);
  const [liveText, setLiveText] = useState('');

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const inputRef = useRef(null);
  const closeTimerRef = useRef(null);
  const uid = useId().replace(/:/g, '') + 'u430';

  // Find currently selected item
  const selectedItem =
    items.find((item) => item.id === value) || items[0] || DEFAULT_ASSIGNEES[0];

  // Derive filtered list
  const t = query.trim().toLowerCase();
  const filteredList = t
    ? items.filter(
        (item) =>
          item.name.toLowerCase().includes(t) ||
          item.role.toLowerCase().includes(t) ||
          item.badge?.toLowerCase().includes(t)
      )
    : items;

  // Reduced motion preference
  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Close on click outside
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  // Cleanup close timer
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    setIsOpen(true);
    setQuery('');
    setActIndex(filteredList.findIndex((p) => p.id === selectedItem.id));
    setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 20);
  };

  const closeDropdown = (focusTrigger = false) => {
    setIsOpen(false);
    if (focusTrigger) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  };

  const choose = (item, focusTrigger = false) => {
    if (!item) return;
    setLiveText(`Vai trò: ${item.name}`);

    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      onChange?.(item.id, item);
      setIsNew(true);
      closeDropdown(focusTrigger);
      setTimeout(() => setIsNew(false), 500);
    }, isReducedMotion ? 0 : 250);
  };

  const handleTriggerKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openDropdown();
    }
  };

  const handleInputKeyDown = (e) => {
    const total = filteredList.length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (total > 0) {
        setActIndex((prev) => (prev + 1) % total);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (total > 0) {
        setActIndex((prev) => (prev - 1 + total) % total);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (actIndex >= 0 && actIndex < total) {
        choose(filteredList[actIndex], true);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeDropdown(true);
    }
  };

  const renderHighlight = (text, q) => {
    if (!q) return text;
    const lower = text.toLowerCase();
    const idx = lower.indexOf(q);
    if (idx < 0) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark>{text.slice(idx, idx + q.length)}</mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div
      ref={rootRef}
      className={`ux u430 ${isOpen ? 'is-open' : ''}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <div className="u430-w">
        <button
          ref={triggerRef}
          type="button"
          className={`u430-tr ${isNew ? 'is-new' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`${ariaLabel}: ${selectedItem.name}`}
          onClick={() => {
            if (isOpen) {
              closeDropdown(false);
            } else {
              openDropdown();
            }
          }}
          onKeyDown={handleTriggerKeyDown}
        >
          <span className="u430-who">
            <span
              className="u430-av"
              style={{ '--c': selectedItem.color }}
              aria-hidden="true"
            >
              {selectedItem.avatar || selectedItem.name.charAt(0)}
            </span>
            <span className="u430-tx">
              <b>{selectedItem.name}</b>
              <small>{selectedItem.role}</small>
            </span>
          </span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m7 10 5 5 5-5" />
          </svg>
        </button>

        <div className="u430-pop">
          <label className="u430-s">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.2" />
            </svg>
            <input
              ref={inputRef}
              className="u430-q"
              type="text"
              role="combobox"
              aria-expanded={isOpen}
              aria-autocomplete="list"
              aria-controls={`${uid}lb`}
              aria-activedescendant={
                actIndex >= 0 ? `${uid}${actIndex}` : undefined
              }
              aria-label={placeholder}
              placeholder={placeholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              autoComplete="off"
              spellCheck="false"
            />
          </label>

          <div
            id={`${uid}lb`}
            className="u430-lb"
            role="listbox"
            aria-label={ariaLabel}
          >
            {filteredList.length > 0 ? (
              filteredList.map((item, idx) => {
                const isSelected = item.id === selectedItem.id;
                const isAct = actIndex === idx;

                return (
                  <div
                    key={item.id}
                    id={`${uid}${idx}`}
                    className={`u430-o ${isAct ? 'is-act' : ''}`}
                    role="option"
                    aria-selected={isSelected}
                    style={{ '--i': idx }}
                    onPointerMove={() => setActIndex(idx)}
                    onClick={() => choose(item, false)}
                  >
                    <span
                      className="u430-av"
                      style={{ '--c': item.color }}
                      aria-hidden="true"
                    >
                      {item.avatar || item.name.charAt(0)}
                    </span>
                    <div className="u430-o-info">
                      <b>{renderHighlight(item.name, t)}</b>
                      <small>{renderHighlight(item.role, t)}</small>
                    </div>
                    <svg
                      className="u430-ck"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </div>
                );
              })
            ) : (
              <div className="u430-no">Không tìm thấy vai trò phù hợp</div>
            )}
          </div>
        </div>
      </div>

      <p className="u430-live" role="status">
        {liveText}
      </p>
    </div>
  );
}
