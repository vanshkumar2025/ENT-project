import { useInView } from '../hooks/useScroll';

export default function AboutSection() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Large decorative X */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-8vw',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 'clamp(200px, 28vw, 400px)',
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 800,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(88,191,255,0.05)',
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        X
      </div>

      <div
        ref={ref}
        style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
            gap: '5rem',
            alignItems: 'center',
          }}
        >
          {/* Image */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(-30px)',
              transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: '14px',
                overflow: 'hidden',
                aspectRatio: '4/5',
                border: '1px solid #1E2130',
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1525130413817-d45c1d127c42?w=800&q=80&auto=format&fit=crop"
                alt="A creative workspace with projection of light patterns — Illustrative"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.7) saturate(0.8)',
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(8,9,12,0.6) 0%, transparent 50%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.5rem',
                  left: '1.5rem',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.65rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(165,167,176,0.7)',
                  background: 'rgba(8,9,12,0.6)',
                  backdropFilter: 'blur(6px)',
                  borderRadius: '5px',
                  padding: '0.3rem 0.6rem',
                  border: '1px solid rgba(30,33,48,0.8)',
                }}
              >
                Illustrative Visual
              </div>
            </div>
          </div>

          {/* Text */}
          <div
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'none' : 'translateX(30px)',
              transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s',
            }}
          >
            <span className="section-label">About Projection X</span>
            <h2
              id="about-heading"
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                color: '#F5F5F5',
                marginBottom: '2rem',
                lineHeight: 1.08,
              }}
            >
              We believe every space has a story.
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.05rem',
                color: '#A5A7B0',
                lineHeight: 1.8,
                marginBottom: '1.5rem',
              }}
            >
              Projection X is an emerging creative technology venture exploring how
              projection mapping can transform ordinary spaces into memorable experiences.
              Our initial focus is on cafés, restaurants, universities, and event
              environments where visual storytelling can create a distinctive atmosphere.
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.05rem',
                color: '#A5A7B0',
                lineHeight: 1.8,
                marginBottom: '2.5rem',
              }}
            >
              We are developing our approach through demonstrations, customer conversations,
              technical experiments, and potential pilot projects. Our focus is to create
              experiences that combine creative design with practical, reliable delivery.
            </p>

            {/* Values row */}
            <div
              style={{
                borderTop: '1px solid #1E2130',
                paddingTop: '2rem',
                display: 'flex',
                gap: '2.5rem',
                flexWrap: 'wrap',
              }}
            >
              {['Creative', 'Precise', 'Honest'].map((v) => (
                <div key={v}>
                  <div
                    style={{
                      width: '20px',
                      height: '2px',
                      background: '#58BFFF',
                      marginBottom: '0.5rem',
                      borderRadius: '1px',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: '#F5F5F5',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
