// Lucian UX/UI Prompt #434 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#434
import { useState, useRef, useId } from 'react';
import './StatefulInput.css';

export default function StatefulInput({
  label = 'Họ và tên',
  value = '',
  onChange,
  placeholder = 'Nhập tên của bạn...',
  type = 'text',
  validate,
  errorText = 'Vui lòng nhập tên của bạn (tối thiểu 2 ký tự)',
  className = '',
}) {
  const [prevValue, setPrevValue] = useState(value);
  const [status, setStatus] = useState(() => {
    if (!value || !value.trim()) return 'idle';
    return (validate ? validate(value) : value.trim().length >= 2) ? 'ok' : 'err';
  });
  const [isFocus, setIsFocus] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const timerRef = useRef(null);
  const inputRef = useRef(null);
  const uid = useId();

  const defaultValidate = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return null;
    return trimmed.length >= 2;
  };

  const validator = validate || defaultValidate;

  // Adjust state during render when value is populated from outside (e.g., sample student selected or cleared)
  if (value !== prevValue) {
    setPrevValue(value);
    if (!value || !value.trim()) {
      setStatus('idle');
    } else {
      const result = validator(value);
      if (result === true) {
        setStatus('ok');
      } else if (result === false) {
        setStatus('err');
      } else {
        setStatus('idle');
      }
    }
  }

  const performCheck = (val) => {
    const trimmed = val.trim();
    if (!trimmed) {
      setStatus('idle');
      return;
    }
    const result = validator(trimmed);
    if (result === true) {
      setStatus('ok');
    } else if (result === false) {
      setStatus('err');
      // Trigger re-shake
      setIsShaking(false);
      requestAnimationFrame(() => {
        setIsShaking(true);
      });
    } else {
      setStatus('idle');
    }
  };

  const handleInput = (e) => {
    const val = e.target.value;
    onChange?.(val);

    if (timerRef.current) clearTimeout(timerRef.current);
    if (status !== 'idle') {
      setStatus('idle');
    }

    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timerRef.current = setTimeout(() => {
      performCheck(val);
    }, rm ? 300 : 700);
  };

  const handleFocus = () => {
    setIsFocus(true);
  };

  const handleBlur = () => {
    setIsFocus(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    performCheck(value);
  };

  const handleContainerClick = () => {
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`u434-w ${className}`} data-s={status}>
      {label && (
        <label htmlFor={uid} className="u434-lb">
          {label}
        </label>
      )}

      <div
        className={`u434-f ${isFocus ? 'is-focus' : ''} ${status === 'ok' ? 'is-ok' : ''} ${status === 'err' ? 'is-err' : ''} ${isShaking ? 'is-shaking' : ''}`}
        onClick={handleContainerClick}
      >
        <input
          ref={inputRef}
          id={uid}
          className="u434-in"
          type={type}
          value={value}
          onChange={handleInput}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck="false"
          aria-invalid={status === 'err'}
          aria-describedby={status === 'err' ? `${uid}-msg` : undefined}
        />

        {status === 'err' && (
          <span className="u434-ic" aria-hidden="true">
            <span className="no" style={{ opacity: 1, transform: 'none' }}>
              <svg viewBox="0 0 24 24">
                <path d="M12 7v6M12 17h.01" />
              </svg>
            </span>
          </span>
        )}
      </div>

      {status === 'err' && (
        <p id={`${uid}-msg`} className="u434-msg" aria-live="polite">
          <span className="e" style={{ opacity: 1, transform: 'none' }}>{errorText}</span>
        </p>
      )}
    </div>
  );
}
