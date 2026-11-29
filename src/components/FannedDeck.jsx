import { useState, useRef, useEffect, useCallback } from 'react';
import { asset } from '../data';

export default function FannedDeck({ items = [], onOpenItem }) {
  const [active, setActive] = useState(0);
  const total = items.length;
  const containerRef = useRef(null);
  const dragStartX = useRef(null);
  const isDragging = useRef(false);

  const prev = useCallback(() => {
    setActive((curr) => (curr - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActive((curr) => (curr + 1) % total);
  }, [total]);

  // Keyboard navigation when hovered/focused
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        prev();
      } else if (e.key === 'ArrowRight') {
        next();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prev, next]);

  // Touch and pointer drag handlers for intuitive swipe
  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX || (e.touches && e.touches[0].clientX);
    isDragging.current = true;
  };

  const handlePointerUp = (e) => {
    if (!isDragging.current || dragStartX.current === null) return;
    const endX = e.clientX || (e.changedTouches && e.changedTouches[0].clientX);
    const diff = endX - dragStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        prev();
      } else {
        next();
      }
    }
    isDragging.current = false;
    dragStartX.current = null;
  };

  const currentItem = items[active];

  return (
    <div
      className="fanned-deck"
      ref={containerRef}
      onMouseDown={handlePointerDown}
      onMouseUp={handlePointerUp}
      onTouchStart={handlePointerDown}
      onTouchEnd={handlePointerUp}
    >
      {/* 3D Stage */}
      <div className="fanned-deck__stage">
        {items.map((item, index) => {
          let offset = index - active;
          if (offset < -Math.floor(total / 2)) offset += total;
          if (offset > Math.floor(total / 2)) offset -= total;

          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          // Compute 3D transform matrix
          let transform = '';
          let zIndex = 10 - absOffset;
          let opacity = 1;

          if (isCenter) {
            transform = 'translate(-50%, -50%) translateZ(90px) rotateY(0deg) scale(1.04)';
            opacity = 1;
            zIndex = 20;
          } else if (offset < 0) {
            // Left flank cards
            const xOffset = -50 + offset * 42;
            const rotY = Math.min(30, 20 + absOffset * 4);
            const scale = Math.max(0.72, 1 - absOffset * 0.12);
            transform = `translate(${xOffset}%, -50%) translateZ(${-absOffset * 80}px) rotateY(${rotY}deg) scale(${scale})`;
            opacity = Math.max(0.2, 1 - absOffset * 0.32);
          } else {
            // Right flank cards
            const xOffset = -50 + offset * 42;
            const rotY = -Math.min(30, 20 + absOffset * 4);
            const scale = Math.max(0.72, 1 - absOffset * 0.12);
            transform = `translate(${xOffset}%, -50%) translateZ(${-absOffset * 80}px) rotateY(${rotY}deg) scale(${scale})`;
            opacity = Math.max(0.2, 1 - absOffset * 0.32);
          }

          const isVisible = absOffset <= 3;

          return (
            <div
              key={item.id}
              className={`fanned-deck__card ${isCenter ? 'is-active' : ''}`}
              style={{
                transform,
                zIndex,
                opacity: isVisible ? opacity : 0,
                pointerEvents: isVisible ? 'auto' : 'none',
                visibility: isVisible ? 'visible' : 'hidden'
              }}
              onClick={() => {
                if (isCenter) {
                  onOpenItem?.(index);
                } else {
                  setActive(index);
                }
              }}
              role="button"
              tabIndex={isCenter ? 0 : -1}
              aria-label={`${item.title} — ${isCenter ? 'Click to inspect in lightbox' : 'Click to bring to front'}`}
            >
              <div className="fanned-deck__media">
                <img
                  src={asset(item.image)}
                  alt={`${item.title} verified certificate`}
                  loading={absOffset <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="fanned-deck__card-badge">
                  {isCenter ? 'Click to inspect ↗' : 'View record'}
                </span>
              </div>

              <div className="fanned-deck__meta">
                <div className="fanned-deck__meta-top">
                  <span className="fanned-deck__cat">{item.category}</span>
                  <span className="fanned-deck__num">#{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h4 className="fanned-deck__title">{item.title}</h4>
                <p className="fanned-deck__issuer">{item.issuer} · {item.date}</p>
              </div>

              {/* DevFest-style ambient border glow on active card */}
              {isCenter && <div className="fanned-deck__glow" aria-hidden="true" />}
            </div>
          );
        })}
      </div>

      {/* DevFest-Style Nav Controls */}
      <div className="fanned-deck__controls">
        <button
          type="button"
          className="fanned-deck__btn fanned-deck__btn--prev"
          onClick={prev}
          aria-label="Previous certificate"
          title="Previous (Left Arrow)"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <button
          type="button"
          className="fanned-deck__pill"
          onClick={() => onOpenItem?.(active)}
          title="Inspect verified credential"
        >
          <span className="fanned-deck__pill-dot" />
          <span className="fanned-deck__pill-count">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="fanned-deck__pill-title">{currentItem?.title}</span>
          <span className="fanned-deck__pill-arrow" aria-hidden="true">↗</span>
        </button>

        <button
          type="button"
          className="fanned-deck__btn fanned-deck__btn--next"
          onClick={next}
          aria-label="Next certificate"
          title="Next (Right Arrow)"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <p className="fanned-deck__hint">
        <span>Drag or click flanking cards to cycle · Click active card to inspect verified certificate</span>
      </p>
    </div>
  );
}
