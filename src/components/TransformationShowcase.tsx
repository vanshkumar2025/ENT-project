import { useState, useRef, useCallback, useEffect } from 'react';
import { useInView } from '../hooks/useScroll';

export default function TransformationShowcase() {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0–100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sectionRef, inView] = useInView<HTMLDivElement>();

  const clamp = (v: number, min: number, max: number) =>
    Math.max(min, Math.min(max, v));

  const updateFromEvent = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPos(clamp(pct, 1, 99));
    },
    []
  );

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateFromEvent(e.clientX);
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => updateFromEvent(e.clientX);
    const onUp = () => setIsDragging(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isDragging, updateFromEvent]);

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateFromEvent(e.touches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    updateFromEvent(e.touches[0].clientX);
  };
  const handleTouchEnd = () => setIsDragging(false);

  // Keyboard: arrow keys on the handle
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setSliderPos((p) => clamp(p - 2, 1, 99));
    if (e.key === 'ArrowRight') setSliderPos((p) => clamp(p + 2, 1, 99));
  };

  return (
    <section
      id="transformation"
      aria-labelledby="transformation-heading"
      style={{
        background: '#0D0E13',
        padding: '8rem 1.5rem',
        position: 'relative',
      }}
    >
      <div
        ref={sectionRef}
        style={{ maxWidth: '1280px', margin: '0 auto' }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '4rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>
            Interactive Showcase
          </span>
          <h2
            id="transformation-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#F5F5F5',
              marginBottom: '1rem',
            }}
          >
            See the transformation.
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1rem',
              color: '#A5A7B0',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Projection mapping aligns digital visuals with the shape and geometry of real-world
            surfaces, creating experiences that go beyond a conventional flat screen.
          </p>
        </div>

        {/* Slider container */}
        <div
          ref={containerRef}
          role="slider"
          aria-label="Before and after comparison slider"
          aria-valuenow={Math.round(sliderPos)}
          aria-valuemin={1}
          aria-valuemax={99}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '920px',
            margin: '0 auto',
            aspectRatio: '16/9',
            borderRadius: '16px',
            overflow: 'hidden',
            border: '1px solid #1E2130',
            cursor: isDragging ? 'ew-resize' : 'col-resize',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          {/* AFTER image (full width) */}
          <div style={{ position: 'absolute', inset: 0 }}>
            <img
              src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=85&auto=format&fit=crop"
              alt="After: A venue surface transformed by projection mapping with vivid colours and geometric patterns — Illustrative Concept"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              draggable={false}
            />
          </div>

          {/* BEFORE image (clipped) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              transition: isDragging ? 'none' : 'clip-path 0.05s ease',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop"
              alt="Before: An ordinary venue interior in its everyday appearance — Illustrative Concept"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              draggable={false}
            />
            {/* Before tint overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(8,9,12,0.2)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Divider line */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: `${sliderPos}%`,
              transform: 'translateX(-50%)',
              width: '2px',
              background: '#58BFFF',
              pointerEvents: 'none',
              zIndex: 3,
              boxShadow: '0 0 12px rgba(88,191,255,0.6)',
            }}
          />

          {/* Handle */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%',
              left: `${sliderPos}%`,
              transform: 'translate(-50%, -50%)',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#58BFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 4,
              boxShadow: '0 0 20px rgba(88,191,255,0.5)',
              pointerEvents: 'none',
            }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
              <path d="M5 1L1 5L5 9" stroke="#08090C" strokeWidth="2" strokeLinecap="round" />
              <path d="M13 1L17 5L13 9" stroke="#08090C" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          {/* Labels */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              background: 'rgba(8,9,12,0.7)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '5px',
              padding: '0.3rem 0.65rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#A5A7B0',
              zIndex: 5,
            }}
          >
            Before
          </div>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'rgba(88,191,255,0.15)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(88,191,255,0.25)',
              borderRadius: '5px',
              padding: '0.3rem 0.65rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#58BFFF',
              zIndex: 5,
            }}
          >
            After
          </div>

          {/* Concept label */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: '1rem',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(165,167,176,0.6)',
              whiteSpace: 'nowrap',
              zIndex: 5,
            }}
          >
            Illustrative Concept — Drag to Compare
          </div>
        </div>

        {/* Drag hint */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8rem',
            color: '#A5A7B0',
          }}
        >
          Drag the slider to reveal the transformation · Use arrow keys for precise control
        </p>
      </div>
    </section>
  );
}
