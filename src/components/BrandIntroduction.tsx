import { ChevronRight } from 'lucide-react';
import { useInView } from '../hooks/useScroll';

export default function BrandIntroduction() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="approach"
      aria-labelledby="brand-intro-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(88,191,255,0.3), transparent)',
        }}
      />

      <div
        ref={ref}
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
          gap: '5rem',
          alignItems: 'center',
        }}
      >
        {/* Text column */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}
        >
          <span className="section-label">Our Vision</span>
          <h2
            id="brand-intro-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              color: '#F5F5F5',
              marginBottom: '1.75rem',
              lineHeight: 1.08,
            }}
          >
            Reality is only
            <br />
            <span className="gradient-text">the beginning.</span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.05rem',
              color: '#A5A7B0',
              lineHeight: 1.8,
              maxWidth: '480px',
              marginBottom: '2.5rem',
            }}
          >
            Projection X uses light, motion, and custom visual content to transform
            existing surfaces into immersive experiences. From intimate café interiors
            to university events and brand activations, we help spaces tell stories
            without the need for permanent physical transformation.
          </p>

          {/* Stats / pillars */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '2.5rem',
              borderTop: '1px solid #1E2130',
              paddingTop: '2rem',
            }}
          >
            {[
              { label: 'Surfaces', value: 'Any' },
              { label: 'Content', value: 'Custom' },
              { label: 'Impact', value: 'Instant' },
            ].map((item) => (
              <div key={item.label}>
                <div
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 800,
                    fontSize: '1.6rem',
                    color: '#58BFFF',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: '0.25rem',
                  }}
                >
                  {item.value}
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    color: '#A5A7B0',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#experiences"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary"
          >
            Explore Our Services
            <ChevronRight size={16} />
          </a>
        </div>

        {/* Image column */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateX(30px)',
            transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
            position: 'relative',
          }}
        >
          {/* Main image */}
          <div
            style={{
              borderRadius: '12px',
              overflow: 'hidden',
              aspectRatio: '4/3',
              border: '1px solid #1E2130',
              position: 'relative',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&q=80&auto=format&fit=crop"
              alt="An atmospheric venue interior with dramatic projection lighting"
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: 'brightness(0.8)',
              }}
            />
            {/* Label overlay */}
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                background: 'rgba(8,9,12,0.75)',
                backdropFilter: 'blur(8px)',
                border: '1px solid #1E2130',
                borderRadius: '6px',
                padding: '0.4rem 0.75rem',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#A5A7B0',
              }}
            >
              Illustrative Visual
            </div>
          </div>

          {/* Floating accent card */}
          <div
            style={{
              position: 'absolute',
              top: '-1.5rem',
              right: '-1.5rem',
              background: '#111319',
              border: '1px solid #1E2130',
              borderRadius: '10px',
              padding: '1rem 1.25rem',
              backdropFilter: 'blur(12px)',
              maxWidth: '180px',
            }}
          >
            <div
              style={{
                width: '28px',
                height: '2px',
                background: '#58BFFF',
                marginBottom: '0.6rem',
                borderRadius: '1px',
              }}
            />
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.78rem',
                color: '#F5F5F5',
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              Light transforms space without altering structure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
