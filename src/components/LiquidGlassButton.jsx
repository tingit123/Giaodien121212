/* Lucian UX/UI Prompt #211 / #001 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#211 */

import { useState, useRef, useEffect } from 'react';
import './LiquidGlassButton.css';

export default function LiquidGlassButton({
  label = 'CHẨN ĐOÁN KỸ NĂNG NGAY',
  loadingLabel = 'Đang phân tích...',
  successLabel = 'Đã chẩn đoán xong',
  onClick,
}) {
  const [state, setState] = useState('idle'); // 'idle' | 'load' | 'ok'
  const [liveText, setLiveText] = useState('');
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const later = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timersRef.current.push(t);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    if (state === 'load') return;

    const rm =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimers();

    setState('load');
    setLiveText(loadingLabel);

    later(() => {
      setState('ok');
      setLiveText(successLabel);
      onClick?.();
    }, rm ? 200 : 1300);

    later(() => {
      setState('idle');
      setLiveText('');
    }, rm ? 1000 : 3600);
  };

  return (
    <div className="ux u211-btn-wrap" data-state={state}>
      <button
        type="button"
        className={`u211-bt ${state === 'load' ? 'is-load' : ''} ${state === 'ok' ? 'is-done' : ''}`}
        aria-busy={state === 'load'}
        onClick={handleClick}
      >
        {/* Shockwave ripple on done */}
        <span className="u211-wv" aria-hidden="true" />

        <span className="u211-in">
          {/* Loading 3 bouncing dots */}
          <span className="u211-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>

          {/* Success Checkmark */}
          <svg className="u211-ck" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M3 8.5l3.2 3.2L13 5"
              fill="none"
              stroke="#fff"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Label */}
          <span className="u211-lb">
            {state === 'load'
              ? loadingLabel
              : state === 'ok'
              ? successLabel
              : label}
          </span>
        </span>
      </button>

      {/* Screen Reader Live Region */}
      <span className="u211-live" aria-live="polite">
        {liveText}
      </span>
    </div>
  );
}
