/* Lucian UX/UI Prompt #444 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#444 */

import { useState, useRef } from 'react';
import './CheckoutSteps.css';

const DEFAULT_STEPS = [
  {
    badge: 'BƯỚC 1',
    title: 'Cung Cấp CV / Hồ Sơ',
    desc: (
      <>
        Kéo thả file <strong>PDF, DOCX, TXT</strong> hoặc tải <strong>Ảnh chụp CV</strong> ở khung bên trái. Hoặc nhấn <code className="rounded bg-black/5 px-1 font-mono">Ctrl + V</code> để dán ảnh tức thì.
      </>
    ),
  },
  {
    badge: 'BƯỚC 2',
    title: 'Gemini AI Quét Năng Lực',
    desc: (
      <>
        Bấm nút <strong>&quot;AI Phân Tích CV Ngay&quot;</strong>. Trí tuệ nhân tạo sẽ tự động nhận diện Họ tên, chức danh, học vấn và bóc tách Hard Skills &amp; Soft Skills.
      </>
    ),
  },
  {
    badge: 'BƯỚC 3',
    title: 'Nhận Kết Quả & Kê Đơn',
    desc: (
      <>
        Hệ thống đối chiếu <strong>% Phù Hợp</strong> với tiêu chuẩn doanh nghiệp, chỉ rõ <strong>kỹ năng còn thiếu (Skill Gap)</strong> và kê đơn lộ trình học bù đắp.
      </>
    ),
  },
  {
    badge: 'BƯỚC 4',
    title: 'Hoàn Tất Lộ Trình Học',
    desc: (
      <>
        Nhận báo cáo <strong>Lộ Trình Học Cá Nhân Hóa</strong>, xem danh sách khóa học đề xuất để bù đắp nhanh khoảng cách năng lực và tự tin ứng tuyển.
      </>
    ),
  },
];

export default function CheckoutSteps({
  currentStep = 0,
  steps = DEFAULT_STEPS,
}) {
  const rootRef = useRef(null);

  // Store information from previous renders in state (React compliant)
  const [prevStep, setPrevStep] = useState(currentStep);
  const [trackedStep, setTrackedStep] = useState(currentStep);

  if (currentStep !== trackedStep) {
    setPrevStep(trackedStep);
    setTrackedStep(currentStep);
  }

  const isReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lineDelay = (k) => {
    if (isReducedMotion) return 0;
    const step = 0.26;
    const from = prevStep;
    if (k < currentStep && k >= from) {
      return (k - from) * step;
    }
    if (k >= currentStep && k < from) {
      return (from - 1 - k) * step * 0.6;
    }
    return 0;
  };

  const stepDelay = (k) => {
    if (isReducedMotion) return 0;
    const step = 0.26;
    const from = prevStep;
    if (k < currentStep && k >= from) {
      return (k - from) * step + step;
    }
    return 0;
  };

  return (
    <div ref={rootRef} className="ux u444">
      <ol
        className="u444-st"
        aria-label="Tiến trình phân tích CV"
      >
        {/* Connecting Lines between nodes */}
        {steps.map((_, i) => {
          if (i === 0) return null;
          const lineIndex = i - 1;
          const isOn = lineIndex < currentStep;
          return (
            <li
              key={`line-${lineIndex}`}
              className={`u444-ln ${isOn ? 'is-on' : ''}`}
              aria-hidden="true"
              style={{
                left: `calc(${((lineIndex + 0.5) / steps.length) * 100}% + 18px)`,
                width: `calc(${100 / steps.length}% - 36px)`,
                '--d': `${lineDelay(lineIndex)}s`,
              }}
            >
              <i />
            </li>
          );
        })}

        {/* Step Nodes + Stems + Cards */}
        {steps.map((step, i) => {
          const isDone = i < currentStep;
          const isCur = i === currentStep;
          const isLast = i === steps.length - 1;
          const dotLabel = isLast ? 'DONE' : i + 1;
          const stepTitle = typeof step === 'string' ? step : step.title;
          const stepDesc = typeof step === 'object' ? step.desc : null;

          return (
            <li
              key={stepTitle}
              className={`u444-s ${isDone ? 'is-done' : ''} ${isCur ? 'is-cur' : ''}`}
              style={{ '--d': `${stepDelay(i)}s` }}
              aria-current={isCur ? 'step' : undefined}
            >
              {/* Number Dot Indicator - non-clickable, ticks only when step finishes */}
              <div
                className="u444-dot"
                aria-label={`${stepTitle}${isDone ? ', đã hoàn thành' : isCur ? ', bước hiện tại' : ''}`}
              >
                <b className={isLast ? 'is-text' : ''}>{dotLabel}</b>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m5.5 12.5 4 4 9-9.5" />
                </svg>
              </div>

              {/* Vertical connector stem straight down to card */}
              <div className="u444-stem" aria-hidden="true" />

              {/* Step Card Body */}
              <div className="u444-card">
                <div className="mb-2.5">
                  <span className="inline-block rounded-full bg-[#16151B] px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wide shadow-sm">
                    {step.badge || `BƯỚC ${i + 1}`}
                  </span>
                </div>
                <h3 className="text-xs font-black text-[#16151B]">
                  {stepTitle}
                </h3>
                {stepDesc && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#57535F]">
                    {stepDesc}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="u444-live" role="status">
        {typeof steps[currentStep] === 'string'
          ? steps[currentStep]
          : steps[currentStep]?.title || 'Đã hoàn tất tất cả các bước'}
      </p>
    </div>
  );
}
