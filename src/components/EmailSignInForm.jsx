/* Lucian UX/UI Prompt #403 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#403 */

import { useState, useRef, useId, useEffect } from 'react';
import './EmailSignInForm.css';

export default function EmailSignInForm({
  mode = 'login',
  onSuccess,
  onSwitchMode,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'busy' | 'ok'
  const [errorMsg, setErrorMsg] = useState('');
  const [shakeField, setShakeField] = useState(null); // 'name' | 'email' | 'password'
  const [liveText, setLiveText] = useState('');

  const uid = useId().replace(/:/g, '') + 'u403';
  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const timeoutRef = useRef(null);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleFieldFocus = (field) => {
    setFocusedField(field);
    if (shakeField === field) {
      setShakeField(null);
      setErrorMsg('');
    }
  };

  const handleFieldBlur = () => {
    setFocusedField(null);
  };

  const handleInputChange = (field, val) => {
    if (field === 'name') setName(val);
    if (field === 'email') setEmail(val);
    if (field === 'password') setPassword(val);

    if (shakeField === field) {
      setShakeField(null);
      setErrorMsg('');
    }
  };

  const triggerShake = (field, msg) => {
    setShakeField(null);
    // Force re-trigger of CSS animation
    requestAnimationFrame(() => {
      setShakeField(field);
      setErrorMsg(msg);
      if (field === 'name') nameInputRef.current?.focus({ preventScroll: true });
      if (field === 'email') emailInputRef.current?.focus({ preventScroll: true });
      if (field === 'password') passwordInputRef.current?.focus({ preventScroll: true });
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'busy' || status === 'ok') return;

    // Check name for signup
    if (mode === 'signup' && !name.trim()) {
      triggerShake('name', 'Vui lòng nhập họ và tên của bạn');
      return;
    }

    // Check email format
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email.trim())) {
      triggerShake('email', 'Vui lòng nhập đúng định dạng email');
      return;
    }

    // Check password
    if (!password) {
      triggerShake('password', 'Vui lòng nhập mật khẩu');
      return;
    }

    // Demo password verification logic
    // Allows 'lucian2026' or any password >= 6 characters
    if (password.length < 6 && password !== 'lucian2026') {
      triggerShake('password', 'Mật khẩu phải từ 6 ký tự trở lên (thử: lucian2026)');
      return;
    }

    setStatus('busy');
    setLiveText(mode === 'signup' ? 'Đang tạo tài khoản...' : 'Đang kiểm tra thông tin...');

    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const busyDuration = rm ? 200 : 700;

    timeoutRef.current = setTimeout(() => {
      setStatus('ok');
      setLiveText(mode === 'signup' ? 'Đăng ký thành công!' : 'Đăng nhập thành công!');

      const okDuration = rm ? 800 : 1200;
      timeoutRef.current = setTimeout(() => {
        onSuccess?.(mode === 'signup' ? 'Đăng ký tài khoản thành công!' : 'Đăng nhập thành công!');
      }, okDuration);
    }, busyDuration);
  };

  return (
    <div className="u403">
      <form className="u403-form" noValidate onSubmit={handleSubmit}>
        {/* Full Name field for signup */}
        {mode === 'signup' && (
          <div
            className={`u403-f ${focusedField === 'name' ? 'is-f' : ''} ${
              focusedField === 'name' || name.length > 0 ? 'is-up' : ''
            } ${shakeField === 'name' ? 'is-err is-shake' : ''}`}
          >
            <input
              id={`${uid}-name`}
              ref={nameInputRef}
              className="u403-in"
              type="text"
              autoComplete="name"
              spellCheck="false"
              value={name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              onFocus={() => handleFieldFocus('name')}
              onBlur={handleFieldBlur}
              aria-invalid={shakeField === 'name'}
              aria-describedby={shakeField === 'name' ? `${uid}-msg` : undefined}
            />
            <label htmlFor={`${uid}-name`}>Họ và tên</label>
          </div>
        )}

        {/* Email field */}
        <div
          className={`u403-f ${focusedField === 'email' ? 'is-f' : ''} ${
            focusedField === 'email' || email.length > 0 ? 'is-up' : ''
          } ${shakeField === 'email' ? 'is-err is-shake' : ''}`}
        >
          <input
            id={`${uid}-email`}
            ref={emailInputRef}
            className="u403-in"
            type="email"
            autoComplete="username"
            spellCheck="false"
            value={email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onFocus={() => handleFieldFocus('email')}
            onBlur={handleFieldBlur}
            aria-invalid={shakeField === 'email'}
            aria-describedby={shakeField === 'email' ? `${uid}-msg` : undefined}
          />
          <label htmlFor={`${uid}-email`}>Email</label>
        </div>

        {/* Password field with Animated Eyelid button */}
        <div
          className={`u403-f u403-pw ${focusedField === 'password' ? 'is-f' : ''} ${
            focusedField === 'password' || password.length > 0 ? 'is-up' : ''
          } ${shakeField === 'password' ? 'is-err is-shake' : ''}`}
        >
          <input
            id={`${uid}-password`}
            ref={passwordInputRef}
            className="u403-in"
            type={showPassword ? 'text' : 'password'}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            value={password}
            onChange={(e) => handleInputChange('password', e.target.value)}
            onFocus={() => handleFieldFocus('password')}
            onBlur={handleFieldBlur}
            aria-invalid={shakeField === 'password'}
            aria-describedby={shakeField === 'password' ? `${uid}-msg` : undefined}
          />
          <label htmlFor={`${uid}-password`}>Mật khẩu</label>

          {/* Eye Icon with animated lid and lashes */}
          <button
            type="button"
            className="u403-eye"
            aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            aria-pressed={showPassword}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <g className="lid">
                <path d="M2 10s3-5.2 8-5.2S18 10 18 10s-3 5.2-8 5.2S2 10 2 10z" />
                <circle cx="10" cy="10" r="2.4" />
              </g>
              <g className="lash">
                <path d="M3 10.4c2 2.4 4.4 3.4 7 3.4s5-1 7-3.4M6 13l-1 1.6M10 14v1.8M14 13l1 1.6" />
              </g>
            </svg>
          </button>
        </div>

        {/* Error message */}
        <p
          id={`${uid}-msg`}
          className={`u403-msg ${errorMsg ? 'is-on' : ''}`}
          aria-live="polite"
        >
          {errorMsg}
        </p>

        {/* Morphing Submit Button: Normal -> Spinning Circle -> Green Checkmark */}
        <button
          type="submit"
          className={`u403-go ${status === 'busy' ? 'is-busy' : ''} ${
            status === 'ok' ? 'is-ok' : ''
          }`}
          aria-busy={status === 'busy'}
          disabled={status === 'busy' || status === 'ok'}
        >
          <span>{mode === 'signup' ? 'Đăng ký' : 'Đăng nhập'}</span>
          <i aria-hidden="true" />
          <svg viewBox="0 0 22 22" aria-hidden="true">
            <path d="M5.5 11.5l4 4L17 7.5" />
          </svg>
        </button>
      </form>

      {/* Screen Reader Live Status */}
      <p className="u403-live" role="status">
        {liveText}
      </p>

      {/* Switch mode links */}
      <p className="mt-4 text-center text-[11px] text-[#8E8A97]">
        {mode === 'signup' ? (
          <>
            Đã có tài khoản?{' '}
            <button
              type="button"
              onClick={() => onSwitchMode('login')}
              className="font-bold text-[#6A57F2] hover:underline"
            >
              Đăng nhập ngay
            </button>
          </>
        ) : (
          <>
            Chưa có tài khoản?{' '}
            <button
              type="button"
              onClick={() => onSwitchMode('signup')}
              className="font-bold text-[#6A57F2] hover:underline"
            >
              Tạo tài khoản mới
            </button>
          </>
        )}
      </p>
    </div>
  );
}
