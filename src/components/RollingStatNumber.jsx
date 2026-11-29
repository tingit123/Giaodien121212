/* Lucian UX/UI Prompt #426 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#426 */

import {
  useRef,
  useEffect,
  useCallback,
  useImperativeHandle,
  forwardRef,
} from 'react';
import './RollingStatNumber.css';

const DIGITS = [
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
  '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
];

const RollingStatNumber = forwardRef(function RollingStatNumber(
  { value = '', className = '' },
  ref
) {
  const rootRef = useRef(null);
  const colsRef = useRef([]);
  const hasRevealedRef = useRef(false);
  const lastRollTimeRef = useRef(0);

  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const roll = useCallback(
    (from = null) => {
      if (isReducedMotion || !rootRef.current) return;
      const cols = colsRef.current;

      cols.forEach((col) => {
        if (!col) return;
        const targetDigit = Number(col.getAttribute('data-d')) || 0;
        col.style.transition = 'none';
        col.style.setProperty('--d', from === null ? targetDigit : from);
      });

      // Force layout reflow
      void rootRef.current.offsetWidth;

      cols.forEach((col) => {
        if (!col) return;
        const targetDigit = Number(col.getAttribute('data-d')) || 0;
        col.style.transition = '';
        col.style.setProperty('--d', targetDigit + 10);
      });
    },
    [isReducedMotion]
  );

  useImperativeHandle(
    ref,
    () => ({
      roll: () => {
        const now = Date.now();
        if (now - lastRollTimeRef.current < 850) return;
        lastRollTimeRef.current = now;
        roll(null);
      },
    }),
    [roll]
  );

  const handlePointerEnter = () => {
    const now = Date.now();
    if (!hasRevealedRef.current || isReducedMotion || now - lastRollTimeRef.current < 850) {
      return;
    }
    lastRollTimeRef.current = now;
    roll(null);
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reveal = () => {
      if (hasRevealedRef.current) return;
      hasRevealedRef.current = true;

      if (isReducedMotion) {
        colsRef.current.forEach((col) => {
          if (!col) return;
          const targetDigit = Number(col.getAttribute('data-d')) || 0;
          col.style.setProperty('--d', targetDigit + 10);
        });
        return;
      }

      roll(0);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            reveal();
            io.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      io.observe(el);
      return () => io.disconnect();
    } else {
      reveal();
    }
  }, [isReducedMotion, roll]);

  // Parse characters into digit items and symbols
  let digitIndex = 0;
  const items = String(value)
    .split('')
    .map((char, i) => {
      if (/\d/.test(char)) {
        const currentK = digitIndex++;
        return {
          type: 'digit',
          char,
          k: currentK,
          key: `d-${i}`,
        };
      }
      return {
        type: 'symbol',
        char,
        key: `s-${i}`,
      };
    });

  return (
    <span
      ref={rootRef}
      className={`u426-n ${className}`}
      aria-label={value}
      onPointerEnter={handlePointerEnter}
    >
      {items.map((item) => {
        if (item.type === 'digit') {
          return (
            <span key={item.key} className="u426-col" aria-hidden="true">
              <span
                ref={(el) => {
                  colsRef.current[item.k] = el;
                }}
                data-d={item.char}
                style={{
                  '--k': item.k,
                  '--d': Number(item.char) + 10,
                }}
              >
                {DIGITS.map((d, dIdx) => (
                  <b key={dIdx}>{d}</b>
                ))}
              </span>
            </span>
          );
        }
        return (
          <i key={item.key} aria-hidden="true">
            {item.char}
          </i>
        );
      })}
    </span>
  );
});

export default RollingStatNumber;
