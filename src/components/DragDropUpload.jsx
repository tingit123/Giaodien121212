/* Lucian UX/UI Prompt #032 & #470 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#032 https://lucianlabs.dev/uxui-prompt/#470 */

import { useState, useRef, useEffect, useCallback } from 'react';
import './DragDropUpload.css';

const TYPE_COLORS = {
  pdf: '#E5484D',
  png: '#3D8BFF',
  jpg: '#22A06B',
  jpeg: '#22A06B',
  doc: '#2B63D9',
  docx: '#2B63D9',
  fig: '#8B6CFF',
  txt: '#0E9F8E',
};

const LIFE = 5000;
const C = 2 * Math.PI * 10; // ~62.8318

function formatSize(b) {
  if (b > 1048576) {
    return (b / 1048576).toFixed(1) + ' MB';
  }
  return Math.max(1, Math.round(b / 1024)) + ' KB';
}

export default function DragDropUpload({
  onFileSelect,
  onFileDelete,
  accept = '.pdf,.docx,.doc,.png,.jpg,.jpeg,.txt',
  maxSize = 10485760, // 10MB
}) {
  const [isOver, setIsOver] = useState(false);
  const [items, setItems] = useState([]);
  const [deletedSlot, setDeletedSlot] = useState(null);
  const [liveMsg, setLiveMsg] = useState('');

  const fileInputRef = useRef(null);
  const depthRef = useRef(0);
  const animsRef = useRef({});
  const trashTimeoutsRef = useRef({});

  // Countdown timer refs
  const slotRef = useRef(null);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const pausedRef = useRef(false);
  const backTimeoutRef = useRef(null);
  const fgRef = useRef(null);
  const numRef = useRef(null);

  const commitDelete = useCallback(() => {
    if (!slotRef.current) return;
    const deletedId = slotRef.current.item.id;
    slotRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    setDeletedSlot(null);
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== deletedId);
      if (next.length === 0) {
        onFileDelete?.();
      }
      return next;
    });
  }, [onFileDelete]);

  const tick = useCallback(
    function step(now) {
      rafRef.current = 0;
      if (!slotRef.current) return;

      if (!pausedRef.current) {
        slotRef.current.left -= Math.min(100, now - lastTimeRef.current);
      }
      lastTimeRef.current = now;

      const f = Math.max(0, slotRef.current.left / LIFE);
      if (fgRef.current) {
        fgRef.current.style.strokeDasharray = `${(C * f).toFixed(2)} ${C.toFixed(2)}`;
      }
      if (numRef.current) {
        numRef.current.textContent = String(
          Math.max(1, Math.ceil(slotRef.current.left / 1000))
        );
      }

      if (slotRef.current.left <= 0) {
        commitDelete();
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    },
    [commitDelete]
  );

  useEffect(() => {
    const runningAnims = animsRef.current;
    const runningTimeouts = trashTimeoutsRef.current;
    const runningBackTimeout = backTimeoutRef.current;
    return () => {
      Object.values(runningAnims).forEach((cancel) => cancel?.());
      Object.values(runningTimeouts).forEach((tid) => clearTimeout(tid));
      if (runningBackTimeout) clearTimeout(runningBackTimeout);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runUpload = (id, bytes, fileObj, isFail = false) => {
    const rm =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = rm ? 300 : 1800 + Math.random() * 600;
    const t0 = performance.now();

    let frameId;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const shown = isFail ? Math.min(p, 0.62) : p;

      setItems((prev) =>
        prev.map((it) => {
          if (it.id !== id) return it;
          if (isFail && p >= 0.62) {
            return {
              ...it,
              progress: 0.62,
              status: 'fail',
              subtext: `Tệp quá 10 MB · dừng ở ${Math.round(shown * 100)}%`,
            };
          }
          if (p >= 1) {
            // Sau khi tải xong, tick hiện ra 1.2s rồi chuyển thành nút delete
            trashTimeoutsRef.current[id] = setTimeout(() => {
              setItems((latest) =>
                latest.map((item) =>
                  item.id === id ? { ...item, showTrash: true } : item
                )
              );
            }, 1200);

            return {
              ...it,
              progress: 1,
              status: 'done',
              showTrash: false,
              subtext: `${formatSize(bytes)} · Đã tải lên`,
            };
          }
          return {
            ...it,
            progress: shown,
            status: 'uploading',
            subtext: `${formatSize(bytes * shown)} / ${formatSize(bytes)} · ${Math.round(shown * 100)}%`,
          };
        })
      );

      if (isFail && p >= 0.62) {
        return;
      }

      if (p < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        if (fileObj) {
          onFileSelect?.(fileObj);
        }
      }
    };

    frameId = requestAnimationFrame(step);
    animsRef.current[id] = () => cancelAnimationFrame(frameId);
  };

  const addFile = (file) => {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const isTooBig = file.size > maxSize;

    const newItem = {
      id,
      name: file.name,
      size: file.size,
      ext: ext.slice(0, 4).toUpperCase() || 'FILE',
      color: TYPE_COLORS[ext] || '#6A57F2',
      progress: 0,
      status: 'uploading',
      showTrash: false,
      isGone: false,
      isBack: false,
      subtext: `0 KB / ${formatSize(file.size)} · 0%`,
      file,
    };

    setItems((prev) => [newItem, ...prev.slice(0, 2)]);
    runUpload(id, file.size, file, isTooBig);
  };

  const handleDelete = (item) => {
    if (slotRef.current) {
      commitDelete();
    }

    setItems((prev) =>
      prev.map((it) =>
        it.id === item.id ? { ...it, isGone: true, isBack: false } : it
      )
    );

    onFileDelete?.(item);

    slotRef.current = { item, left: LIFE };
    pausedRef.current = false;
    lastTimeRef.current = performance.now();
    setDeletedSlot(item);
    setLiveMsg(`Đã xóa ${item.name}. Bạn có thể hoàn tác trong 5 giây.`);

    // Initialize stroke dash and digit immediately
    if (fgRef.current) {
      fgRef.current.style.strokeDasharray = `${C.toFixed(2)} ${C.toFixed(2)}`;
    }
    if (numRef.current) {
      numRef.current.textContent = '5';
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleUndo = () => {
    if (!slotRef.current) return;
    const restoredItem = slotRef.current.item;
    slotRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (backTimeoutRef.current) clearTimeout(backTimeoutRef.current);

    setItems((prev) =>
      prev.map((it) =>
        it.id === restoredItem.id ? { ...it, isGone: false, isBack: true } : it
      )
    );
    setDeletedSlot(null);
    setLiveMsg(`Đã khôi phục ${restoredItem.name}`);

    if (restoredItem.file) {
      onFileSelect?.(restoredItem.file);
    }

    const rm =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    backTimeoutRef.current = setTimeout(() => {
      setItems((prev) =>
        prev.map((it) =>
          it.id === restoredItem.id ? { ...it, isBack: false } : it
        )
      );
    }, rm ? 0 : 700);
  };

  const handleRetry = (item) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === item.id
          ? {
              ...it,
              status: 'uploading',
              showTrash: false,
              progress: 0,
              subtext: `0 KB / ${formatSize(it.size)} · 0%`,
            }
          : it
      )
    );
    runUpload(item.id, item.size, item.file, false);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    depthRef.current++;
    setIsOver(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleDragLeave = () => {
    depthRef.current = Math.max(0, depthRef.current - 1);
    if (depthRef.current === 0) {
      setIsOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    depthRef.current = 0;
    setIsOver(false);
    if (e.dataTransfer?.files?.length) {
      Array.from(e.dataTransfer.files).forEach(addFile);
    }
  };

  const handleZoneClick = () => {
    fileInputRef.current?.click();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInputRef.current?.click();
    }
  };

  return (
    <div className={`ux u032 ${isOver ? 'is-over' : ''}`}>
      {/* Dropzone Area with Marching Dashes */}
      <button
        type="button"
        className="u032-zone"
        onClick={handleZoneClick}
        onKeyDown={handleKeyDown}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        aria-label="Khu vực tải lên CV - Kéo thả hoặc bấm để duyệt tệp"
      >
        <svg className="u032-dash" aria-hidden="true">
          <rect width="100%" height="100%" rx="25" />
        </svg>

        <span className="u032-orb" aria-hidden="true">
          <svg viewBox="0 0 28 28">
            <path d="M8.5 20.5H7a5 5 0 0 1-.6-10 7 7 0 0 1 13.4-1.6A5.5 5.5 0 0 1 21 20.5h-1.5M14 13v10M10.5 16.5L14 13l3.5 3.5" />
          </svg>
        </span>

        <b>
          Up CV lên hoặc <em>duyệt tệp</em>
        </b>
        <small>PDF, DOCX, PNG, JPG · tối đa 10 MB</small>
      </button>

      {/* Hidden File Picker Input */}
      <input
        ref={fileInputRef}
        className="u032-file"
        type="file"
        accept={accept}
        multiple
        tabIndex={-1}
        aria-hidden="true"
        onChange={(e) => {
          if (e.target.files?.length) {
            Array.from(e.target.files).forEach(addFile);
            e.target.value = '';
          }
        }}
      />

      {/* Uploaded File Progress List with #470 delete animation */}
      <ul className="u032-list" aria-live="polite">
        {items.map((it) => {
          const isDone = it.status === 'done';
          const isFail = it.status === 'fail';

          return (
            <li
              key={it.id}
              className={`u470-r ${it.isGone ? 'is-gone' : ''} ${it.isBack ? 'is-back' : ''}`}
            >
              <div className="u470-wrap-inner">
                <div
                  className={`u032-row ${isDone ? 'done' : ''} ${isFail ? 'fail' : ''}`}
                >
                  <span
                    className="u032-ic"
                    style={{ '--c': it.color }}
                    aria-hidden="true"
                  >
                    {it.ext}
                  </span>

                  <div className="u032-meta">
                    <b>{it.name}</b>
                    <small>{it.subtext}</small>
                  </div>

                  {isFail ? (
                    <button
                      type="button"
                      className="u032-retry"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRetry(it);
                      }}
                    >
                      Thử lại
                    </button>
                  ) : isDone ? (
                    it.showTrash ? (
                      <button
                        type="button"
                        className="u470-del"
                        aria-label={`Xóa tệp ${it.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(it);
                        }}
                      >
                        <svg viewBox="0 0 18 18" aria-hidden="true">
                          <path
                            className="lid"
                            d="M2.5 4.5h13M7 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"
                          />
                          <path d="M4 6.5l.8 8.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L14 6.5M7.5 9v4M10.5 9v4" />
                        </svg>
                      </button>
                    ) : (
                      <span className="u032-st" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M3.5 8.4l3 3 6-6.4" />
                        </svg>
                      </span>
                    )
                  ) : (
                    <span className="u032-st" aria-hidden="true">
                      <span className="u032-spin" />
                    </span>
                  )}

                  {/* Dynamic Bottom Progress Fill Bar */}
                  <span
                    className="u032-bar"
                    style={{ '--p': it.progress }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* [Element] Undo button (Prompt #470) */}
      <button
        type="button"
        className={`u470-undo ${deletedSlot ? 'is-on' : ''}`}
        tabIndex={deletedSlot ? 0 : -1}
        aria-hidden={!deletedSlot}
        onClick={handleUndo}
        onPointerEnter={() => {
          pausedRef.current = true;
        }}
        onPointerLeave={() => {
          pausedRef.current = false;
        }}
        onFocus={() => {
          pausedRef.current = true;
        }}
        onBlur={() => {
          pausedRef.current = false;
        }}
      >
        <span className="u470-rg" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle className="bg" cx="12" cy="12" r="10" />
            <circle ref={fgRef} className="fg" cx="12" cy="12" r="10" />
          </svg>
          <b ref={numRef}>5</b>
        </span>
        <span>Hoàn tác</span>
        <svg className="u470-ar" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4.5 3.5 2 6l2.5 2.5" />
          <path d="M2.5 6h7a4 4 0 0 1 0 8H7" />
        </svg>
      </button>

      {/* Screen Reader Live Announcement */}
      <p className="u470-live" role="status">
        {liveMsg}
      </p>
    </div>
  );
}
