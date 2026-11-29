/* Lucian UX/UI Prompt #002 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#002 */

import { useState, useRef, useEffect } from 'react';
import './MagneticArrowButton.css';

export default function MagneticArrowButton({
  label = 'TÌM VIỆC NGAY',
  activeLabel = 'ĐANG TÌM KIẾM',
  onClick,
  type = 'button',
}) {
  const [state, setState] = useState('idle'); // 'idle' | 'go'
  const [liveText, setLiveText] = useState('');

  const rootRef = useRef(null);
  const btnRef = useRef(null);
  const magRef = useRef(null);
  const txtRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const handlePointerMove = (e) => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || !btnRef.current || !magRef.current || !txtRef.current) return;

    const r = btnRef.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const p = Math.max(0, 1 - Math.hypot(dx, dy) / 220);

    magRef.current.style.translate = `${(dx * 0.12 * p).toFixed(1)}px ${(dy * 0.22 * p).toFixed(1)}px`;
    txtRef.current.style.translate = `${(dx * 0.05 * p).toFixed(1)}px ${(dy * 0.08 * p).toFixed(1)}px`;
  };

  const handlePointerLeave = () => {
    if (magRef.current) magRef.current.style.translate = '0px 0px';
    if (txtRef.current) txtRef.current.style.translate = '0px 0px';
  };

  const handleClick = (e) => {
    if (state === 'go') return;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(timerRef.current);

    setState('idle');
    requestAnimationFrame(() => {
      setState('go');
      setLiveText(activeLabel);
      onClick?.(e);

      timerRef.current = setTimeout(
        () => {
          setState('idle');
          setLiveText('');
        },
        rm ? 900 : 1900
      );
    });
  };

  return (
    <div
      ref={rootRef}
      className="ux u002"
      data-state={state}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Magnetic wrapper */}
      <div ref={magRef} className="u002-mag">
        <button
          ref={btnRef}
          type={type}
          className="u002-btn"
          onClick={handleClick}
        >
          {/* Animated Centered Text */}
          <span ref={txtRef} className="u002-txt">
            <span>{label}</span>
            <span aria-hidden="true">{activeLabel}</span>
          </span>
        </button>
      </div>

      {/* Screen Reader Live Region */}
      <span className="u002-live" aria-live="polite">
        {liveText}
      </span>
    </div>
  );
}
