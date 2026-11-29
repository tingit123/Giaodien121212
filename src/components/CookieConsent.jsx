/* Lucian UX/UI Prompt #225 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#225 */

import { useState, useEffect, useId, useRef } from 'react';
import './CookieConsent.css';

const COOKIE_CATEGORIES = [
  { id: 'essential', label: 'Essential', desc: 'Keeps you signed in and your cart', required: true },
  { id: 'analytics', label: 'Analytics', desc: 'Shows which pages help', required: false },
  { id: 'marketing', label: 'Marketing', desc: 'Shows news you may like', required: false },
];

export default function CookieConsent() {
  const [isOn, setIsOn] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBite, setIsBite] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isFab, setIsFab] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
  });

  const maskIdA = useId().replace(/:/g, '') + 'ck_a';
  const maskIdB = useId().replace(/:/g, '') + 'ck_b';
  const analyticsBtnRef = useRef(null);
  const fabBtnRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => {
      setIsOn(true);
    }, prefersReducedMotion ? 0 : 600);
    return () => clearTimeout(timer);
  }, []);

  const handleToggle = (id) => {
    if (id === 'essential') return;
    setPreferences((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const executeDone = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsBite(true);
    setIsDone(true);

    setTimeout(() => {
      setIsOn(false);
      setIsDone(false);
      setIsExpanded(false);
      setIsFab(true);
      setTimeout(() => {
        fabBtnRef.current?.focus?.({ preventScroll: true });
      }, 50);
    }, prefersReducedMotion ? 0 : 1050);
  };

  const handleAcceptAll = () => {
    setPreferences({
      essential: true,
      analytics: true,
      marketing: true,
    });
    executeDone();
  };

  const handleSaveChoices = () => {
    executeDone();
  };

  const handleOpenSettings = () => {
    setIsExpanded(true);
    setTimeout(() => {
      analyticsBtnRef.current?.focus?.({ preventScroll: true });
    }, 100);
  };

  const handleReopenFromFab = () => {
    setIsFab(false);
    setIsBite(false);
    setIsOn(true);
    setIsExpanded(true);
    setTimeout(() => {
      analyticsBtnRef.current?.focus?.({ preventScroll: true });
    }, 300);
  };

  const renderCookieSvg = (maskId, withBite = true) => (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <mask id={maskId} className="u225-bt">
          <rect width="44" height="44" fill="#fff" />
          {withBite && (
            <>
              <circle className="b" cx="38" cy="7" r="9" fill="#000" />
              <circle className="b" cx="42" cy="17" r="6" fill="#000" />
              <circle className="b" cx="30" cy="2" r="6" fill="#000" />
            </>
          )}
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <circle cx="22" cy="22" r="19" fill="#F2B866" />
        <circle cx="22" cy="22" r="19" fill="none" stroke="#D97706" strokeWidth="2" />
        <circle cx="15" cy="16" r="3" fill="#78350F" />
        <circle cx="26" cy="27" r="3.2" fill="#78350F" />
        <circle cx="14" cy="29" r="2.2" fill="#78350F" />
        <circle cx="29" cy="15" r="2" fill="#78350F" />
      </g>
    </svg>
  );

  const wrapperClasses = [
    'u225-wrapper',
    isOn ? 'is-on' : '',
    isExpanded ? 'is-x' : '',
    isBite ? 'is-bite' : '',
    isDone ? 'is-done' : '',
    isFab ? 'is-fab' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {/* Banner */}
      <div className="u225-bn" role="dialog" aria-label="Cookie consent">
        <div className="u225-tp">
          <span className="u225-ck" aria-hidden="true">
            {renderCookieSvg(maskIdA, true)}
            <i className="u225-cr" />
            <i className="u225-cr" />
            <i className="u225-cr" />
          </span>
          <div className="u225-tx">
            <b>Can we use cookies?</b>
            <span>Only to make the site easier to use.</span>
          </div>
        </div>

        {/* Expandable Settings */}
        <div className="u225-ex">
          <div>
            <div className="u225-ls">
              {COOKIE_CATEGORIES.map((cat) => {
                const isChecked = preferences[cat.id];
                return (
                  <div key={cat.id} className="u225-rw">
                    <div>
                      <b>{cat.label}</b>
                      <small>{cat.desc}</small>
                    </div>
                    {cat.required && <em>Always on</em>}
                    <button
                      ref={cat.id === 'analytics' ? analyticsBtnRef : undefined}
                      type="button"
                      className="u225-sw"
                      role="switch"
                      aria-checked={isChecked}
                      aria-label={cat.label}
                      disabled={cat.required}
                      onClick={() => handleToggle(cat.id)}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="u225-bs">
          <button type="button" className="u225-set" onClick={handleOpenSettings}>
            Settings
          </button>
          <button type="button" className="u225-sv" onClick={handleSaveChoices}>
            Save choices
          </button>
          <button type="button" className="u225-all" onClick={handleAcceptAll}>
            Accept all
          </button>
        </div>
      </div>

      {/* FAB to Reopen */}
      <button
        ref={fabBtnRef}
        type="button"
        className="u225-fab"
        aria-label="Reopen cookie settings"
        tabIndex={isFab ? 0 : -1}
        onClick={handleReopenFromFab}
      >
        {renderCookieSvg(maskIdB, false)}
      </button>
    </div>
  );
}
