/* Lucian UX/UI Prompt #429 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#429 */

import { useState, useRef, useEffect, useId } from 'react';
import './SearchAutocomplete.css';

// Real suggestions dataset for jobs, companies and skills
const SUGGESTIONS_DATA = [
  // Companies
  ['company', 'Mekong Tech', 'Công ty'],
  ['company', 'Delta AI Solutions', 'Công ty'],
  ['company', 'Mekong Logistics Hub', 'Công ty'],
  ['company', 'FPT Software Academy', 'Doanh nghiệp'],
  ['company', 'Viện Logistics Cần Thơ', 'Viện nghiên cứu'],
  ['company', 'VNU Data Lab', 'Phòng nghiên cứu'],

  // Job Titles
  ['job', 'Python Backend Developer', 'Việc làm'],
  ['job', 'AI & Data Engineer (Junior)', 'Việc làm'],
  ['job', 'Chuyên Viên Vận Hành Logistics & Cảng', 'Việc làm'],
  ['job', 'Fullstack Engineer', 'Việc làm'],
  ['job', 'Frontend React Developer', 'Việc làm'],
  ['job', 'Kỹ Sư Phần Mềm (Software Engineer)', 'Việc làm'],

  // Skills
  ['skill', 'Python', 'Kỹ năng'],
  ['skill', 'Docker', 'Kỹ năng'],
  ['skill', 'PostgreSQL', 'Cơ sở dữ liệu'],
  ['skill', 'LLM & RAG', 'Kỹ năng AI'],
  ['skill', 'Machine Learning', 'Kỹ năng AI'],
  ['skill', 'Deep Learning', 'Kỹ năng AI'],
  ['skill', 'Java', 'Kỹ năng'],
  ['skill', 'ReactJS', 'Kỹ năng'],
  ['skill', 'TypeScript', 'Kỹ năng'],
  ['skill', 'Git', 'Kỹ năng'],
  ['skill', 'SQL', 'Cơ sở dữ liệu'],
  ['skill', 'Redis', 'Cơ sở dữ liệu'],
  ['skill', 'Incoterms 2020', 'Logistics'],
  ['skill', 'ERP Supply Chain', 'Logistics'],
  ['skill', 'Tiếng Anh', 'Kỹ năng mềm'],
  ['skill', 'Data Structures & Algorithms', 'Thuật toán'],
  ['skill', 'Object-Oriented Programming (OOP)', 'Lập trình'],
];

const ICONS = {
  company: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1" />
    </svg>
  ),
  job: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
    </svg>
  ),
  skill: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
};

function renderHighlighted(text, query) {
  if (!query) return text;
  const i = text.toLowerCase().indexOf(query.toLowerCase());
  if (i < 0) return text;

  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  );
}

export default function SearchAutocomplete({
  value = '',
  onChange,
  onSearch,
  placeholder = 'Vị trí, kỹ năng, công ty...',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const pillRef = useRef(null);
  const uid = useId().replace(/:/g, '') + 'ac';

  const isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');

  // Derive filtered list directly from value
  const query = value.trim().toLowerCase();
  const list = query
    ? SUGGESTIONS_DATA.filter(
        (d) =>
          d[1].toLowerCase().includes(query) || d[2].toLowerCase().includes(query)
      )
        .sort((a, b) => {
          const aStarts = a[1].toLowerCase().startsWith(query) ? 0 : 1;
          const bStarts = b[1].toLowerCase().startsWith(query) ? 0 : 1;
          return aStarts - bStarts;
        })
        .slice(0, 5)
    : [];

  const showDropdown = isOpen && Boolean(query);
  const liveText = query
    ? list.length > 0
      ? `${list.length} kết quả`
      : 'Không có kết quả'
    : '';

  // Update pill position
  useEffect(() => {
    if (pillRef.current) {
      pillRef.current.style.setProperty(
        '--py',
        `${Math.max(0, activeIndex) * 40}px`
      );
      pillRef.current.style.setProperty('--po', activeIndex >= 0 ? 1 : 0);
    }
  }, [activeIndex]);

  // Handle global Ctrl+K / Cmd+K
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        inputRef.current?.focus({ preventScroll: true });
        inputRef.current?.select();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const choose = (idx) => {
    const item = list[idx];
    if (!item) return;
    onChange?.(item[1]);
    setIsOpen(false);
    onSearch?.(item[1]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown' && list.length > 0) {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) => (prev + 1) % list.length);
    } else if (e.key === 'ArrowUp' && list.length > 0) {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
    } else if (e.key === 'Enter') {
      if (showDropdown && activeIndex >= 0 && list[activeIndex]) {
        e.preventDefault();
        choose(activeIndex);
      } else {
        onSearch?.(value);
      }
    } else if (e.key === 'Escape' && showDropdown) {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`ux u429 ${showDropdown ? 'is-open' : ''}`}
    >
      <div className="u429-w">
        <label className="u429-f">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
          </svg>
          <input
            ref={inputRef}
            className="u429-in"
            type="text"
            role="combobox"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls={`${uid}lb`}
            aria-activedescendant={
              activeIndex >= 0 ? `${uid}${activeIndex}` : undefined
            }
            aria-label="Tìm kiếm vị trí, kỹ năng hoặc công ty"
            placeholder={placeholder}
            value={value}
            onChange={(e) => {
              onChange?.(e.target.value);
              setIsOpen(true);
              setActiveIndex(0);
            }}
            onClick={() => {
              if (!isOpen && value.trim()) setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
          />
          <kbd className="u429-kb" aria-hidden="true">
            {isMac ? '⌘K' : 'Ctrl K'}
          </kbd>
        </label>

        {/* Dropdown Suggestions Panel */}
        <div className="u429-dd">
          <i ref={pillRef} className="u429-pill" aria-hidden="true" />
          <div id={`${uid}lb`} className="u429-lb" role="listbox">
            {list.length > 0 ? (
              list.map((item, idx) => {
                const isSelected = activeIndex === idx;
                const icon = ICONS[item[0]] || ICONS.skill;

                return (
                  <div
                    key={`${item[0]}-${item[1]}`}
                    id={`${uid}${idx}`}
                    className="u429-o"
                    role="option"
                    aria-selected={isSelected}
                    style={{ '--i': idx }}
                    onPointerMove={() => setActiveIndex(idx)}
                    onClick={() => choose(idx)}
                  >
                    <span className="u429-ic" aria-hidden="true">
                      {icon}
                    </span>
                    <span className="u429-t">
                      {renderHighlighted(item[1], value.trim())}
                    </span>
                    <span className="u429-m">{item[2]}</span>
                    <span className="u429-en" aria-hidden="true">
                      ↵
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="u429-no">Không tìm thấy kết quả phù hợp</div>
            )}
          </div>
        </div>
      </div>

      <p className="u429-live" role="status">
        {liveText}
      </p>
    </div>
  );
}
