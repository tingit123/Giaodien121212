/* Lucian UX/UI Prompt #029 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#029 */

import { useState, useRef, useEffect } from 'react';
import InterestChipsSelect from './InterestChipsSelect';
import './ColoredTagInput.css';

const PALETTE = ['#7B61FF', '#E0457B', '#0E9F8E', '#D6731E', '#2F7FE0', '#B04FD0'];

function colorOf(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return PALETTE[h % PALETTE.length];
}

export default function ColoredTagInput({
  tags = [],
  onChange,
  max = 30,
  categories = [],
  placeholder = 'Nhập kỹ năng và bấm Enter...',
  title = 'Kỹ năng bạn hiện có',
  onClearAll,
}) {
  const [inputValue, setInputValue] = useState('');
  const [armedIndex, setArmedIndex] = useState(null);
  const [removingTags, setRemovingTags] = useState([]);
  const [isShaking, setIsShaking] = useState(false);
  const [msg, setMsg] = useState({ text: '', warn: false });

  const inputRef = useRef(null);
  const fieldRef = useRef(null);
  const msgTimerRef = useRef(null);
  const shakeTimerRef = useRef(null);

  const say = (text, warn = false) => {
    setMsg({ text, warn });
    clearTimeout(msgTimerRef.current);
    msgTimerRef.current = setTimeout(() => {
      setMsg({ text: '', warn: false });
    }, 1800);
  };

  const disarm = () => {
    setArmedIndex(null);
  };

  const addTag = (raw) => {
    const val = raw.trim().replace(/^#/, '');
    if (!val) return false;

    if (tags.length >= max) {
      say(`Bạn có thể chọn tối đa ${max} kỹ năng`, true);
      setIsShaking(true);
      clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = setTimeout(() => setIsShaking(false), 420);
      return false;
    }

    if (tags.some((t) => t.toLowerCase() === val.toLowerCase())) {
      say(`Kỹ năng "#${val}" đã có trong danh sách`, true);
      return false;
    }

    disarm();
    const updated = [...tags, val];
    onChange?.(updated);
    say(`Đã thêm #${val}`, false);
    return true;
  };

  const removeTag = (val) => {
    if (removingTags.includes(val)) return;
    setRemovingTags((prev) => [...prev, val]);
    say(`Đã gỡ #${val}`, false);

    setTimeout(() => {
      onChange?.(tags.filter((t) => t !== val));
      setRemovingTags((prev) => prev.filter((t) => t !== val));
      disarm();
    }, 280);
  };

  const handleChipClick = (skill) => {
    if (tags.includes(skill)) {
      removeTag(skill);
    } else {
      addTag(skill);
      inputRef.current?.focus?.();
    }
  };

  const handleKeyDown = (e) => {
    if (e.isComposing || e.keyCode === 229) return;

    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (addTag(inputValue)) {
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && !inputValue) {
      if (tags.length === 0) return;
      const lastIndex = tags.length - 1;
      const lastTag = tags[lastIndex];

      if (armedIndex === lastIndex) {
        removeTag(lastTag);
        setArmedIndex(null);
      } else {
        setArmedIndex(lastIndex);
      }
    } else {
      disarm();
    }
  };

  const handleFieldClick = (e) => {
    if (e.target === fieldRef.current) {
      inputRef.current?.focus();
    }
  };

  useEffect(() => {
    return () => {
      clearTimeout(msgTimerRef.current);
      clearTimeout(shakeTimerRef.current);
    };
  }, []);

  const isFull = tags.length >= max;

  return (
    <div className="ux u029">
      {/* Header with Title, Count and Clear All */}
      <div className="u029-head">
        <div className="flex items-center gap-3">
          <b>{title}</b>
          {tags.length > 0 && onClearAll && (
            <button
              type="button"
              onClick={onClearAll}
              className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
            >
              Bỏ chọn tất cả
            </button>
          )}
        </div>
        <span className={`u029-n ${isFull ? 'full' : ''}`}>
          {tags.length} / {max}
        </span>
      </div>

      {/* Tag Input Field Container */}
      <div
        ref={fieldRef}
        className={`u029-field ${isShaking ? 'shake' : ''}`}
        onClick={handleFieldClick}
      >
        {tags.map((tag, idx) => {
          const isArmed = armedIndex === idx;
          const isOut = removingTags.includes(tag);
          const color = colorOf(tag);

          return (
            <span
              key={tag}
              className={`u029-tag ${isArmed ? 'armed' : ''} ${isOut ? 'out' : ''}`}
              style={{ '--c': color }}
              data-v={tag}
            >
              <span>#{tag}</span>
              <button
                type="button"
                className="u029-x"
                aria-label={`Gỡ bỏ ${tag}`}
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(tag);
                  inputRef.current?.focus();
                }}
              >
                <svg viewBox="0 0 10 10" aria-hidden="true">
                  <path d="M2 2l6 6M8 2L2 8" />
                </svg>
              </button>
            </span>
          );
        })}

        <input
          ref={inputRef}
          type="text"
          className="u029-in"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            disarm();
          }}
          onKeyDown={handleKeyDown}
          onBlur={disarm}
          placeholder={tags.length === 0 ? placeholder : 'Thêm kỹ năng khác, Enter...'}
          aria-label="Nhập kỹ năng"
          autoComplete="off"
        />
      </div>

      {/* Polite feedback message */}
      <p className={`u029-msg ${msg.warn ? 'warn' : ''}`} aria-live="polite">
        {msg.text}
      </p>

      {/* Skill Categories Suggestion Chips Row / Grid */}
      {categories.length > 0 && (
        <div className="grid max-h-[340px] grid-cols-1 gap-4 overflow-y-auto rounded-[24px] border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/60 p-4 sm:grid-cols-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl border border-[rgba(22,21,27,0.08)] bg-white p-4 shadow-2xs"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#16151B]">{cat.name}</h3>
                <span className="text-[11px] font-medium text-[#8E8A97]">
                  {cat.count || cat.skills.length} kỹ năng
                </span>
              </div>

              <InterestChipsSelect
                items={cat.skills}
                selected={tags}
                max={max}
                onToggle={(skill) => handleChipClick(skill)}
                onMaxExceeded={() => {
                  say(`Bạn có thể chọn tối đa ${max} kỹ năng`, true);
                  setIsShaking(true);
                  clearTimeout(shakeTimerRef.current);
                  shakeTimerRef.current = setTimeout(() => setIsShaking(false), 420);
                }}
                ariaLabel={`Kỹ năng ${cat.name}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
