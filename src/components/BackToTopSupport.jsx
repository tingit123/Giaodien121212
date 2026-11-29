/* Lucian UX/UI Prompt #450 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#450 */

import { useState, useEffect, useRef, useId } from 'react';
import './BackToTopSupport.css';

export default function BackToTopSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFly, setIsFly] = useState(false);
  const [isHide, setIsHide] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'bot',
      text: 'Xin chào! Hãy để lại câu hỏi, chuyên viên Skill Lens Lab sẽ hỗ trợ bạn ngay.',
    },
  ]);

  const panelId = useId().replace(/:/g, '') + 'sup_p';
  const topBtnRef = useRef(null);
  const openBtnRef = useRef(null);
  const inputRef = useRef(null);
  const genRef = useRef(0);

  // Track window scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const p = totalHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalHeight)) : 0;

      if (topBtnRef.current && !isFly) {
        topBtnRef.current.style.setProperty('--pd', '250ms');
        topBtnRef.current.style.setProperty('--p', p.toFixed(3));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isFly]);

  const handleBackToTop = () => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    genRef.current += 1;
    const currentGen = genRef.current;

    setIsFly(true);
    if (topBtnRef.current) {
      topBtnRef.current.style.setProperty('--pd', (rm ? 1 : 700) + 'ms');
      topBtnRef.current.style.setProperty('--p', '0');
    }

    window.scrollTo({
      top: 0,
      behavior: rm ? 'auto' : 'smooth',
    });

    setTimeout(() => {
      if (genRef.current === currentGen) {
        setIsHide(true);
      }
    }, rm ? 300 : 850);

    setTimeout(() => {
      if (genRef.current === currentGen) {
        setIsHide(false);
        setIsFly(false);
        const scrollY = window.scrollY;
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const p = totalHeight > 0 ? Math.min(1, Math.max(0, scrollY / totalHeight)) : 0;
        if (topBtnRef.current) {
          topBtnRef.current.style.setProperty('--pd', (rm ? 1 : 1000) + 'ms');
          topBtnRef.current.style.setProperty('--p', p.toFixed(3));
        }
      }
    }, rm ? 1400 : 1950);
  };

  const handleOpenChat = () => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsOpen(true);
    setTimeout(() => {
      inputRef.current?.focus?.({ preventScroll: true });
    }, rm ? 0 : 320);
  };

  const handleCloseChat = () => {
    setIsOpen(false);
    openBtnRef.current?.focus?.({ preventScroll: true });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      handleCloseChat();
    }
  };

  const handleSubmitMessage = (e) => {
    e.preventDefault();
    const trimmed = inputVal.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), from: 'me', text: trimmed };
    const replyMsg = {
      id: Date.now() + 1,
      from: 'bot',
      text: 'Cảm ơn bạn! Hệ thống phân tích kỹ năng và tư vấn viên đã tiếp nhận câu hỏi.',
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInputVal('');
  };

  return (
    <>
      {/* Back to top + Support buttons (Lucian UX/UI Prompt #450) */}
      <div className="u450-container">
        <div className={`ux u450 ${isOpen ? 'is-open' : ''}`}>
          {/* Back to top button with reading progress ring */}
          <button
            ref={topBtnRef}
            type="button"
            className={`u450-top ${isFly ? 'is-fly' : ''} ${isHide ? 'is-hide' : ''}`}
            aria-label="Back to top"
            onClick={handleBackToTop}
          >
            <svg className="rg" viewBox="0 0 44 44" aria-hidden="true">
              <circle className="tr" cx="22" cy="22" r="19.5" />
              <circle className="pr" cx="22" cy="22" r="19.5" />
            </svg>
            <svg className="ar" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M9 14.5V4M4.5 8 9 3.5 13.5 8" />
            </svg>
          </button>

          {/* Floating Action Button & Swelling Support Panel */}
          <div className="u450-fab">
            <button
              ref={openBtnRef}
              type="button"
              className="u450-open"
              aria-label="Open support chat"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={handleOpenChat}
            >
              <svg viewBox="0 0 26 26" aria-hidden="true">
                <path d="M13 3.5c5.8 0 10.5 3.9 10.5 8.8s-4.7 8.8-10.5 8.8c-1.2 0-2.4-.2-3.5-.5L4.6 22.4l1.3-4.3C4 16.5 2.5 14.5 2.5 12.3 2.5 7.4 7.2 3.5 13 3.5z" />
                <circle cx="8.6" cy="12.4" r="1.4" />
                <circle cx="13" cy="12.4" r="1.4" />
                <circle cx="17.4" cy="12.4" r="1.4" />
              </svg>
            </button>

            {/* Support Dialog */}
            <div
              id={panelId}
              className="u450-p"
              role="dialog"
              aria-label="Support"
              onKeyDown={handleKeyDown}
            >
              {/* Header */}
              <div className="u450-hd" style={{ '--i': 0 }}>
                <span className="u450-av" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M4 11V9.5a6 6 0 0 1 12 0V11" />
                    <rect x="2.6" y="10.2" width="3.4" height="5" rx="1.4" />
                    <rect x="14" y="10.2" width="3.4" height="5" rx="1.4" />
                    <path d="M15.7 15.2c0 1.6-1.6 2.6-4.2 2.6" />
                  </svg>
                </span>
                <div>
                  <b>How can we help?</b>
                  <span>Usually replies in 5 min</span>
                </div>
                <button
                  type="button"
                  className="u450-x"
                  aria-label="Close support chat"
                  onClick={handleCloseChat}
                >
                  <svg viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M3 3l8 8M11 3l-8 8" />
                  </svg>
                </button>
              </div>

              {/* Messages list */}
              <div className="u450-msgs" style={{ '--i': 1 }}>
                {messages.map((m) => (
                  <p
                    key={m.id}
                    className={`u450-bb ${m.from === 'me' ? 'is-me' : ''}`}
                  >
                    {m.text}
                  </p>
                ))}
              </div>

              {/* Input Form */}
              <form
                className="u450-f"
                style={{ '--i': 2 }}
                onSubmit={handleSubmitMessage}
              >
                <input
                  ref={inputRef}
                  className="u450-in"
                  type="text"
                  aria-label="Message"
                  placeholder="Type a message"
                  autoComplete="off"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
                <button
                  type="submit"
                  className="u450-sd"
                  aria-label="Send"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 13V3.5M3.8 7.4 8 3.2l4.2 4.2" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
