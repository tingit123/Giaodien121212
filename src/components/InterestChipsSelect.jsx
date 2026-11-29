/* Lucian UX/UI Prompt #019 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#019 */
import React, { useState } from 'react';
import './InterestChipsSelect.css';

export default function InterestChipsSelect({
  items = [],
  selected = [],
  onToggle,
  max = 35,
  onMaxExceeded,
  className = '',
  ariaLabel = 'Danh sách kỹ năng gợi ý',
}) {
  const [shakingItem, setShakingItem] = useState(null);

  const handleClick = (item, e) => {
    const isSelected = selected.includes(item);
    if (!isSelected && selected.length >= max) {
      setShakingItem(item);
      setTimeout(() => setShakingItem(null), 420);
      onMaxExceeded?.(item, e);
      return;
    }
    onToggle?.(item, e);
  };

  return (
    <div className={`u019-list ${className}`} role="group" aria-label={ariaLabel}>
      {items.map((item) => {
        const isSelected = selected.includes(item);
        const isShaking = shakingItem === item;

        return (
          <button
            key={item}
            type="button"
            className={`u019-chip ${isShaking ? 'is-no' : ''}`}
            aria-pressed={isSelected}
            aria-label={`${isSelected ? 'Bỏ chọn' : 'Chọn'} ${item}`}
            onClick={(e) => handleClick(item, e)}
          >
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M3.5 8.4l3 3 6-6.4" />
              </svg>
            </i>
            <span>{item}</span>
          </button>
        );
      })}
    </div>
  );
}
