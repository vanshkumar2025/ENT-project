import { ArrowDown, ChevronRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Hero — Projection X"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#08090C',
      }}
    >
      {/* Cinematic background image via Unsplash (projection mapping / architectural light) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url(https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&q=80&auto=format&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
          filter: 'brightness(0.35)',
          transform: 'scale(1.03)',
          transition: 'transform 8s ease-out',
        }}
      />

      {/* Gradient overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(8,9,12,0.5) 0%, rgba(8,9,12,0.1) 40%, rgba(8,9,12,0.85) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(88,191,255,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Oversized decorative X */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: '-5vw',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(280px, 35vw, 520px)',
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 800,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(88,191,255,0.08)',
          letterSpacing: '-0.05em',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        X
      </div>

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '8rem 1.5rem 6rem',
          width: '100%',
        }}
      >
        {/* Label */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '2.5rem',
            animation: 'fadeIn 0.8s ease-out 0.2s both',
          }}
        >
          <span
            style={{
              width: '32px',
              height: '1px',
              background: '#58BFFF',
              display: 'block',
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.68rem',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#58BFFF',
            }}
          >
            Projection Mapping • Immersive Experiences
          </span>
        </div>

        {/* Main Headline */}
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
            color: '#F5F5F5',
            maxWidth: '750px',
            marginBottom: '1.75rem',
            animation: 'slideUp 0.9s ease-out 0.35s both',
          }}
        >
          WE TURN SPACES
          <br />
          <span
            style={{
              WebkitTextStroke: '1px rgba(245,245,245,0.5)',
              color: 'transparent',
            }}
          >
            INTO EXPERIENCES.
          </span>
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#A5A7B0',
            maxWidth: '520px',
            lineHeight: 1.7,
            marginBottom: '3rem',
            animation: 'slideUp 0.9s ease-out 0.5s both',
          }}
        >
          Immersive projection mapping that transforms ordinary environments into extraordinary visual stories.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            animation: 'slideUp 0.9s ease-out 0.65s both',
          }}
        >
          <button
            className="btn-primary"
            onClick={() => scrollToSection('approach')}
            id="hero-cta-primary"
          >
            Explore Our Vision
            <ChevronRight size={16} />
          </button>
          <button
            className="btn-secondary"
            onClick={() => scrollToSection('video')}
            id="hero-cta-secondary"
          >
            See How It Works
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection('approach')}
        aria-label="Scroll down"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#A5A7B0',
          animation: 'fadeIn 1.2s ease-out 1s both',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.65rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <ArrowDown
          size={16}
          style={{
            animation: 'bounceY 2s ease-in-out infinite',
          }}
        />
      </button>

      <style>{`
        @keyframes bounceY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }
      `}</style>
    </section>
  );
}
