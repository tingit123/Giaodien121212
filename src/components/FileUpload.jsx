/* Lucian UX/UI Prompt #432 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#432 */

import { useState, useRef, useEffect } from 'react';
import './FileUpload.css';

const EXT_COLORS = {
  pdf: '#E5484D',
  png: '#8E4EC6',
  jpg: '#0090FF',
  jpeg: '#0090FF',
  webp: '#119C72',
  doc: '#2B63D9',
  docx: '#2B63D9',
  txt: '#0E9F8E',
};

function formatSize(bytes) {
  if (bytes < 1048576) {
    return Math.max(1, Math.round(bytes / 1024)) + ' KB';
  }
  return (bytes / 1048576).toFixed(1) + ' MB';
}

export default function FileUpload({
  onFileSelect,
  accept = '.png,.jpg,.jpeg,.webp,.pdf,.docx,.txt',
  maxSize = 10485760, // 10MB
  currentFileName = '',
}) {
  const [isDrag, setIsDrag] = useState(false);
  const [isUp, setIsUp] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [isOut, setIsOut] = useState(false);
  const [isErr, setIsErr] = useState(false);

  const [fileName, setFileName] = useState('');
  const [fileExt, setFileExt] = useState('PDF');
  const [extColor, setExtColor] = useState('#E5484D');
  const [progressOffset, setProgressOffset] = useState(289);
  const [statusText, setStatusText] = useState('0%');
  const [liveMsg, setLiveMsg] = useState('');

  const fileInputRef = useRef(null);
  const depthRef = useRef(0);
  const isBusyRef = useRef(false);
  const rafRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
  };

  const later = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timersRef.current.push(t);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleUpload = (file) => {
    if (isBusyRef.current || !file) return;
    isBusyRef.current = true;

    const extMatch = (/\.([a-z0-9]+)$/i.exec(file.name) || [null, 'file'])[1].toLowerCase();
    const c = EXT_COLORS[extMatch] || '#6A57F2';
    const tagLabel = extMatch.slice(0, 4).toUpperCase();

    setFileExt(tagLabel);
    setExtColor(c);
    setFileName(file.name);

    setIsDone(false);
    setIsOut(false);
    setIsErr(false);
    setIsDrag(false);
    setIsUp(true);
    setProgressOffset(289);
    setStatusText('· 0%');

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tooBig = file.size > maxSize;
    const t0 = performance.now() + (rm ? 0 : 450);
    const dur = rm ? 300 : 1500;

    const step = (now) => {
      const k = Math.max(0, Math.min(1, (now - t0) / dur));
      let e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (tooBig) e = Math.min(e, 0.18);

      const offset = (289 * (1 - e)).toFixed(1);
      setProgressOffset(offset);
      setStatusText(`· ${Math.round(e * 100)}%`);

      if (k < 1) {
        rafRef.current = requestAnimationFrame(step);
        return;
      }

      if (tooBig) {
        setIsErr(true);
        setStatusText('· Quá 10 MB');
        setLiveMsg('Tệp vượt quá giới hạn 10 MB');
      } else {
        setIsDone(true);
        const sz = formatSize(file.size);
        setStatusText(`· ${sz}`);
        setLiveMsg(`Đã tải lên ${file.name} (${sz})`);
        onFileSelect?.(file);
      }

      later(() => {
        setIsOut(true);
        later(() => {
          setIsUp(false);
          setIsDone(false);
          setIsOut(false);
          setIsErr(false);
          isBusyRef.current = false;
        }, 350);
      }, rm ? 900 : 1800);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    depthRef.current++;
    if (!isBusyRef.current) setIsDrag(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleDragLeave = () => {
    depthRef.current = Math.max(0, depthRef.current - 1);
    if (!depthRef.current) setIsDrag(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    depthRef.current = 0;
    setIsDrag(false);
    if (e.dataTransfer && e.dataTransfer.files.length) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  const handleClick = (e) => {
    if (!isBusyRef.current && e.target !== fileInputRef.current) {
      fileInputRef.current?.click();
    }
  };

  const handleKeyDown = (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !isBusyRef.current) {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  };

  const rootClasses = [
    'ux',
    'u432',
    isDrag ? 'is-drag' : '',
    isUp ? 'is-up' : '',
    isDone ? 'is-done' : '',
    isOut ? 'is-out' : '',
    isErr ? 'is-err' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClasses}>
      <div
        className="u432-dz"
        tabIndex={0}
        role="button"
        aria-label="Up CV lên - Kéo thả hoặc click để chọn"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Idle View */}
        <div className="u432-idle">
          <span className="u432-ar" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 16V5M7 9.5 12 4.5l5 5" />
              <path d="M5 15v2.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V15" />
            </svg>
          </span>
          <b>Up CV lên</b>
          <b aria-hidden="true">Thả ra để tải lên CV</b>
          <small>
            hoặc <span className="u432-br">duyệt tệp</span> · tối đa 10 MB
            {currentFileName && !isUp && (
              <span className="mt-1 block font-bold text-[#119C72]">
                Đang nạp: {currentFileName}
              </span>
            )}
          </small>
        </div>

        {/* Upload Animation State */}
        <div className="u432-up" aria-hidden="true">
          <div className="u432-st">
            {/* Progress Circular Ring */}
            <svg className="u432-ring" viewBox="0 0 100 100">
              <circle className="tk" cx="50" cy="50" r="46" />
              <circle
                className="pg"
                cx="50"
                cy="50"
                r="46"
                style={{ strokeDashoffset: progressOffset }}
              />
            </svg>

            {/* Dropping Document Graphic */}
            <svg className="u432-doc" viewBox="0 0 50 62">
              <path
                className="pp"
                d="M6 1h26l15 15v39a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6z"
              />
              <path className="fd" d="M32 1v10a5 5 0 0 0 5 5h10z" />
              <rect className="ln" x="9" y="22" width="24" height="3" rx="1.5" />
              <rect className="ln" x="9" y="29" width="30" height="3" rx="1.5" />
              <rect
                className="tg"
                x="-4"
                y="40"
                width="28"
                height="14"
                rx="3.5"
                style={{ '--c': extColor }}
              />
              <text x="10" y="50" textAnchor="middle">
                {fileExt}
              </text>
            </svg>

            {/* Success Checkmark Badge */}
            <span className="u432-ok">
              <svg viewBox="0 0 24 24">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>

          <p className="u432-nm">
            {fileName} <small>{statusText}</small>
          </p>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          className="u432-file"
          type="file"
          accept={accept}
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            if (e.target.files?.[0]) {
              handleUpload(e.target.files[0]);
              e.target.value = '';
            }
          }}
        />
      </div>

      {/* Screen Reader Polite Status */}
      <p className="u432-live" role="status">
        {liveMsg}
      </p>
    </div>
  );
}
