/* Lucian UX/UI Prompt #004 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#004 */

import { useState, useRef, useEffect, useCallback } from 'react';
import './ProgressDownloadButton.css';

export default function ProgressDownloadButton({
  label = 'Xuất Báo Cáo',
  fileSize = '2.4 MB',
  fileName = '2026_quarterly_report.pdf',
  onDownload,
  showFileInfo = true,
  doneLabel = 'Đã xuất báo cáo',
}) {
  const [state, setState] = useState('idle'); // 'idle' | 'run' | 'fold' | 'done'
  const [progress, setProgress] = useState(0);
  const [etaText, setEtaText] = useState('Đang tính thời gian');
  const [liveText, setLiveText] = useState('');

  const btnRef = useRef(null);
  const rafRef = useRef(0);
  const timersRef = useRef([]);

  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const setProgressVal = useCallback((v) => {
    setProgress(v);
    if (btnRef.current) {
      btnRef.current.style.setProperty('--p', v.toFixed(4));
    }
  }, []);

  const curve = (x) => {
    return Math.min(1, x + Math.sin(x * Math.PI * 3) * 0.045 * (1 - x));
  };

  const finish = useCallback(() => {
    setState('fold');
    setLiveText('Hoàn tất xuất báo cáo');
    onDownload?.();

    const t1 = setTimeout(() => {
      setState('done');
    }, isReducedMotion ? 100 : 650);

    const t2 = setTimeout(() => {
      clearTimers();
      setState('idle');
      setProgressVal(0);
      setLiveText('');
    }, isReducedMotion ? 1600 : 3400);

    timersRef.current.push(t1, t2);
  }, [isReducedMotion, onDownload, clearTimers, setProgressVal]);

  const handleClick = () => {
    if (state === 'run') {
      // Cancel download
      clearTimers();
      setState('idle');
      setProgressVal(0);
      setLiveText('Đã huỷ xuất báo cáo');
      return;
    }

    if (state !== 'idle') {
      clearTimers();
      setState('idle');
      setProgressVal(0);
      setLiveText('');
      return;
    }

    // Start download
    clearTimers();
    setProgressVal(0);
    setState('run');
    setLiveText('Bắt đầu xuất báo cáo');

    const duration = isReducedMotion ? 600 : 2800;
    const startDelay = setTimeout(() => {
      const t0 = performance.now();
      const step = (now) => {
        const x = Math.min(1, (now - t0) / duration);
        const curved = curve(x);
        setProgressVal(curved);

        const left = Math.max(0, Math.ceil(((1 - x) * duration) / 1000 * 2.2));
        setEtaText(left > 0 ? `${left}s còn lại` : 'Đang hoàn tất...');

        if (x < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          finish();
        }
      };
      rafRef.current = requestAnimationFrame(step);
    }, isReducedMotion ? 0 : 260);

    timersRef.current.push(startDelay);
  };

  return (
    <div className="ux u004" data-state={state}>
      {showFileInfo && (
        <p className="u004-file">
          <span className="u004-pdf" aria-hidden="true" />
          <span>{fileName}</span>
          <small>{fileSize}</small>
        </p>
      )}

      <button
        ref={btnRef}
        type="button"
        className="u004-btn"
        aria-label={`${label} - ${fileName}`}
        onClick={handleClick}
      >
        <span className="u004-track" aria-hidden="true">
          <span className="u004-bar" />
        </span>

        <span className="u004-idle" aria-hidden="true">
          <span className="u004-arw">
            <svg viewBox="0 0 24 24">
              <g className="u004-a">
                <path d="M12 4.5v11M7 11l5 5 5-5" />
              </g>
              <path d="M5 19.5h14" />
            </svg>
          </span>
          <b>{label}</b>
          <small>{fileSize}</small>
        </span>

        <span className="u004-run" aria-hidden="true">
          <b className="u004-pct">{Math.round(progress * 100)}%</b>
          <small className="u004-eta">{etaText}</small>
        </span>

        <span className="u004-ok" aria-hidden="true">
          <i>
            <svg viewBox="0 0 16 16">
              <path d="M3.5 8.4l3 3 6-6.4" />
            </svg>
          </i>
          <span>{doneLabel}</span>
        </span>
      </button>

      <span className="u004-live" aria-live="polite">
        {liveText}
      </span>
    </div>
  );
}
