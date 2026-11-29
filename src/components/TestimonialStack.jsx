// Lucian UX/UI Prompt #422 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#422
import { useEffect, useRef, useState, useCallback } from 'react';
import './TestimonialStack.css';

const SAMPLE_STUDENT_PROFILES = [
  {
    id: 'sv-it',
    name: 'Trần Văn An',
    role: 'Sinh viên CNTT • Năm 4',
    badge: 'IT & Công nghệ',
    quote: 'Sinh viên CNTT muốn định hướng thăng tiến lên Backend Python Developer tại Mekong Tech.',
    initial: 'VA',
    color: '#6A57F2',
    industry: 'cntt',
    targetRole: 'backend-python',
    experience: 'Năm 4 (Chuẩn bị tốt nghiệp)',
    currentRole: 'Sinh viên CNTT / Thực tập',
    skills: ['Java', 'Python', 'Git', 'SQL', 'MySQL', 'Object-Oriented Programming (OOP)', 'RESTful API', 'Docker'],
  },
  {
    id: 'sv-acc',
    name: 'Nguyễn Thị Thu Hà',
    role: 'Cử nhân Kế toán • Fresher',
    badge: 'Kế toán – Tài chính',
    quote: 'Thực tập sinh Kế toán cần bổ sung chuyên môn lên Kế Toán Tổng Hợp vững vàng.',
    initial: 'TH',
    color: '#E11D48',
    industry: 'finance',
    targetRole: 'general-accountant',
    experience: 'Năm 4 (Chuẩn bị tốt nghiệp)',
    currentRole: 'Thực tập sinh Kế toán',
    skills: ['Kế toán tổng hợp', 'MISA', 'Excel nâng cao', 'Lập báo cáo tài chính', 'Thuế GTGT'],
  },
  {
    id: 'sv-log',
    name: 'Lê Hoàng Nam',
    role: 'Kinh doanh quốc tế • Logistics',
    badge: 'Logistics & XNK',
    quote: 'Thực tập kho vận ĐBSCL muốn bứt phá lên Chuyên Viên Xuất Nhập Khẩu.',
    initial: 'HN',
    color: '#0284C7',
    industry: 'logistics',
    targetRole: 'import-export-specialist',
    experience: 'Mới tốt nghiệp (Fresher)',
    currentRole: 'Thực tập kho vận',
    skills: ['Incoterms 2020', 'Tiếng Anh thương mại', 'Quản lý kho bãi', 'Khai báo hải quan'],
  },
  {
    id: 'sv-ai',
    name: 'Lê Thảo Vy',
    role: 'Khoa học dữ liệu • Năm 3',
    badge: 'AI & Machine Learning',
    quote: 'Sinh viên muốn bứt phá lên AI / Machine Learning Engineer chuyên sâu.',
    initial: 'TV',
    color: '#10B981',
    industry: 'cntt',
    targetRole: 'ai-engineer',
    experience: 'Năm 3 / Thực tập sinh AI',
    currentRole: 'Sinh viên Khoa học dữ liệu',
    skills: ['Python', 'Machine Learning', 'PyTorch', 'Prompt Engineering', 'Vector Databases', 'Scikit-learn'],
  },
];

const STAR_PATH = 'm7 1.2 1.75 3.6 3.95.55-2.86 2.78.68 3.92L7 10.2l-3.52 1.85.68-3.92L1.3 5.35l3.95-.55z';
const DEPTH = [
  [0, 1, 1],
  [10, 0.94, 1],
  [20, 0.88, 1],
  [20, 0.86, 0],
];

export default function TestimonialStack({
  profiles = SAMPLE_STUDENT_PROFILES,
  onSelectStudent,
  className = '',
}) {
  const stRef = useRef(null);
  const cardElsRef = useRef([]);
  const orderRef = useRef([]);
  const busyRef = useRef(false);
  const autoTimerRef = useRef(null);
  const heldRef = useRef(false);
  const dragRef = useRef(null);
  const handleNextRef = useRef(null);
  const [topIndex, setTopIndex] = useState(0);

  const place = (cardEl, depth) => {
    if (!cardEl) return;
    const p = DEPTH[Math.min(depth, 3)];
    cardEl.style.setProperty('--dy', `${p[0]}px`);
    cardEl.style.setProperty('--s', p[1]);
    cardEl.style.setProperty('--o', p[2]);
    cardEl.style.zIndex = 10 - depth;
    cardEl.classList.toggle('is-top', depth === 0);
    cardEl.setAttribute('aria-hidden', String(depth !== 0));
  };

  const layout = useCallback(() => {
    orderRef.current.forEach((cardEl, idx) => {
      place(cardEl, idx);
    });
  }, []);

  const triggerStars = (cardEl) => {
    if (!cardEl) return;
    cardEl.classList.remove('is-on');
    void cardEl.offsetWidth;
    cardEl.classList.add('is-on');
  };

  const clearPose = (cardEl) => {
    if (!cardEl) return;
    ['--x', '--y', '--r'].forEach((k) => cardEl.style.removeProperty(k));
  };

  const schedule = useCallback(() => {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm || heldRef.current) return;
    autoTimerRef.current = setTimeout(() => {
      if (!heldRef.current) {
        handleNextRef.current?.(-1);
      }
    }, 4000);
  }, []);

  const handleNext = useCallback((dir = -1) => {
    if (busyRef.current || orderRef.current.length < 2) return;
    busyRef.current = true;

    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const topEl = orderRef.current[0];
    topEl.classList.add('is-fly');
    topEl.style.zIndex = 12;
    topEl.style.setProperty('--x', `${dir * 130}%`);
    topEl.style.setProperty('--y', '-14px');
    topEl.style.setProperty('--r', `${dir * 14}deg`);
    topEl.style.setProperty('--o', '0');

    const first = orderRef.current.shift();
    orderRef.current.push(first);
    orderRef.current.slice(0, -1).forEach((el, idx) => place(el, idx));

    const newTop = orderRef.current[0];
    triggerStars(newTop);
    const pIdx = Number(newTop.dataset.idx || 0);
    setTopIndex(pIdx);

    setTimeout(() => {
      topEl.classList.remove('is-fly');
      topEl.style.transition = 'none';
      clearPose(topEl);
      place(topEl, orderRef.current.length - 1);
      void topEl.offsetWidth;
      topEl.style.transition = '';
      busyRef.current = false;
      schedule();
    }, rm ? 0 : 460);
  }, [schedule]);

  useEffect(() => {
    handleNextRef.current = handleNext;
  }, [handleNext]);

  const handlePrev = useCallback(() => {
    if (busyRef.current || orderRef.current.length < 2) return;
    busyRef.current = true;

    const rm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lastEl = orderRef.current.pop();
    lastEl.style.transition = 'none';
    lastEl.style.setProperty('--x', '-130%');
    lastEl.style.setProperty('--y', '-14px');
    lastEl.style.setProperty('--r', '-14deg');
    lastEl.style.setProperty('--o', '0');
    lastEl.style.zIndex = 11;
    void lastEl.offsetWidth;
    lastEl.style.transition = '';

    orderRef.current.unshift(lastEl);
    clearPose(lastEl);
    layout();
    triggerStars(lastEl);

    const pIdx = Number(lastEl.dataset.idx || 0);
    setTopIndex(pIdx);

    setTimeout(() => {
      busyRef.current = false;
      schedule();
    }, rm ? 0 : 400);
  }, [layout, schedule]);

  const hold = useCallback((v) => {
    heldRef.current = v;
    if (v) {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    } else {
      schedule();
    }
  }, [schedule]);

  // Pointer dragging logic
  const handlePointerDown = (e) => {
    const topEl = orderRef.current[0];
    if (busyRef.current || !topEl || !topEl.contains(e.target) || (e.button && e.button !== 0)) return;
    // Don't drag if user clicked directly on the "Nạp hồ sơ này" button
    if (e.target.closest('.u422-btn-load')) return;

    const rootBounds = stRef.current?.getBoundingClientRect();
    const k = rootBounds ? rootBounds.width / (stRef.current?.offsetWidth || 1) : 1;

    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      t: performance.now(),
      lx: e.clientX,
      lt: performance.now(),
      dx: 0,
      k,
    };

    topEl.classList.add('is-drag');
    try {
      stRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    hold(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const topEl = orderRef.current[0];
    if (!topEl) return;

    const drag = dragRef.current;
    drag.dx = (e.clientX - drag.x) / drag.k;
    const dy = ((e.clientY - drag.y) / drag.k) * 0.25;
    drag.v = (e.clientX - drag.lx) / Math.max(1, performance.now() - drag.lt);
    drag.lx = e.clientX;
    drag.lt = performance.now();

    topEl.style.setProperty('--x', `${drag.dx}px`);
    topEl.style.setProperty('--y', `${dy}px`);
    topEl.style.setProperty('--r', `${drag.dx / 18}deg`);

    const p = Math.min(1, Math.abs(drag.dx) / 140);
    const nextEl = orderRef.current[1];
    if (nextEl) {
      nextEl.style.setProperty('--dy', `${10 - 10 * p}px`);
      nextEl.style.setProperty('--s', `${0.94 + 0.06 * p}`);
    }
  };

  const handlePointerUp = () => {
    if (!dragRef.current) return;
    const topEl = orderRef.current[0];
    const d = dragRef.current;
    dragRef.current = null;

    if (topEl) {
      topEl.classList.remove('is-drag');
      if (Math.abs(d.dx) > 60 || Math.abs(d.v || 0) > 0.45) {
        handleNext(d.dx < 0 ? -1 : 1);
      } else {
        clearPose(topEl);
        if (orderRef.current[1]) place(orderRef.current[1], 1);
      }
    }

    const isHovered = stRef.current?.matches(':hover') || stRef.current?.matches(':focus-visible');
    hold(Boolean(isHovered));
  };

  // Keyboard controls
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext(-1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'Enter') {
      const topProfile = profiles[topIndex];
      if (topProfile) {
        onSelectStudent?.(topProfile);
      }
    }
  };

  useEffect(() => {
    orderRef.current = cardElsRef.current.filter(Boolean);
    layout();
    if (orderRef.current[0]) triggerStars(orderRef.current[0]);
    schedule();

    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, [layout, schedule]);

  const handleLoadCurrent = (e, profile) => {
    e.stopPropagation();
    onSelectStudent?.(profile);
  };

  return (
    <div className={`u422 ${className}`}>
      <div
        ref={stRef}
        className="u422-st"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Hồ sơ sinh viên mẫu"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={() => hold(true)}
        onPointerLeave={() => {
          if (!dragRef.current) hold(Boolean(stRef.current?.matches(':focus-visible')));
        }}
        onFocus={() => hold(true)}
        onBlur={() => hold(Boolean(stRef.current?.matches(':hover')))}
        onKeyDown={handleKeyDown}
      >
        {profiles.map((student, idx) => (
          <figure
            key={student.id}
            ref={(el) => {
              cardElsRef.current[idx] = el;
            }}
            data-idx={idx}
            className="u422-cd"
            onClick={() => onSelectStudent?.(student)}
          >
            {/* Top Bar: 5 stars & Industry tag */}
            <div className="u422-top-bar">
              <div className="u422-sr" role="img" aria-label="5 trên 5 sao đánh giá hồ sơ">
                {Array.from({ length: 5 }).map((_, k) => (
                  <i key={k} style={{ '--i': k }}>
                    <svg className="bg" viewBox="0 0 14 14" aria-hidden="true">
                      <path d={STAR_PATH} />
                    </svg>
                    <svg className="fg" viewBox="0 0 14 14" aria-hidden="true">
                      <path d={STAR_PATH} />
                    </svg>
                  </i>
                ))}
              </div>
              <span className="u422-badge">{student.badge}</span>
            </div>

            {/* Testimonial Quote */}
            <blockquote className="u422-q">
              {student.quote}
            </blockquote>

            {/* Bottom Bar: Avatar + Name & Role + Nạp Hồ Sơ CTA */}
            <figcaption className="u422-by">
              <div className="u422-user">
                <span
                  className="u422-av"
                  style={{ backgroundColor: student.color }}
                  aria-hidden="true"
                >
                  {student.initial}
                </span>
                <div className="u422-user-info">
                  <b>{student.name}</b>
                  <small>{student.role}</small>
                </div>
              </div>

              <button
                type="button"
                className="u422-btn-load"
                onClick={(e) => handleLoadCurrent(e, student)}
                aria-label={`Nạp hồ sơ ${student.name}`}
              >
                <span>Nạp hồ sơ</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Navigation hints & dots */}
      <div className="u422-hint">
        <span>Kéo sang để đổi • Bấm để nạp</span>
        <div className="u422-hint-dots">
          {profiles.map((_, i) => (
            <span
              key={i}
              className={`u422-hint-dot ${i === topIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
