import { useInView } from '../hooks/useScroll';
import { VIDEO_CONFIG } from '../config/brand';
import { ExternalLink } from 'lucide-react';

export default function ProjectionVideo() {
  const [ref, inView] = useInView<HTMLDivElement>();

  const processes = [
    {
      number: '01',
      title: 'Visual Design',
      desc: 'Creative content is developed to suit the intended experience.',
    },
    {
      number: '02',
      title: 'Surface Mapping',
      desc: 'Visuals are aligned with the geometry of the selected surface.',
    },
    {
      number: '03',
      title: 'Immersive Experience',
      desc: 'Light and content combine to transform the environment.',
    },
  ];

  return (
    <section
      id="video"
      aria-labelledby="video-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(88,191,255,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        ref={ref}
        style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '3.5rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>
            Video Reference
          </span>
          <h2
            id="video-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#F5F5F5',
              marginBottom: '1rem',
            }}
          >
            See Light Become an Experience.
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1rem',
              color: '#A5A7B0',
              maxWidth: '540px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Discover how projection mapping transforms ordinary surfaces into immersive
            visual experiences through light, motion, and creative technology.
          </p>
        </div>

        {/* Video player */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s',
          }}
        >
          {/* Outer glow container */}
          <div
            style={{
              maxWidth: '900px',
              margin: '0 auto',
              position: 'relative',
            }}
          >
            {/* Subtle glow behind player */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '-1px',
                borderRadius: '18px',
                background:
                  'linear-gradient(135deg, rgba(88,191,255,0.12) 0%, rgba(123,108,246,0.08) 100%)',
                filter: 'blur(12px)',
                zIndex: 0,
              }}
            />

            {/* Player frame */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                background: '#111319',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #1E2130',
                padding: '3px',
              }}
            >
              {/* Accent bar at top */}
              <div
                style={{
                  height: '2px',
                  background:
                    'linear-gradient(90deg, #58BFFF, #7B6CF6)',
                  borderRadius: '2px 2px 0 0',
                  marginBottom: '3px',
                }}
              />

              {/* 16:9 responsive iframe */}
              <div className="aspect-video-16-9">
                <iframe
                  title="Projection mapping visual reference — See Light Become an Experience"
                  src={`${VIDEO_CONFIG.embedUrl}?rel=0&modestbranding=1&color=white`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                  style={{ borderRadius: '10px' }}
                />
              </div>
            </div>
          </div>

          {/* Fallback link */}
          <p
            style={{
              textAlign: 'center',
              marginTop: '1rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.78rem',
              color: '#A5A7B0',
            }}
          >
            If the player doesn't load,{' '}
            <a
              href={`https://www.youtube.com/watch?v=${VIDEO_CONFIG.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#58BFFF',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              watch on YouTube
              <ExternalLink size={12} />
            </a>
          </p>

          {/* Caption */}
          <p
            style={{
              textAlign: 'center',
              marginTop: '0.5rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.68rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'rgba(165,167,176,0.5)',
            }}
          >
            A visual reference for the possibilities of projection mapping.
          </p>
        </div>

        {/* Process indicators */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            maxWidth: '900px',
            margin: '4rem auto 0',
          }}
        >
          {processes.map((step, i) => (
            <div
              key={step.number}
              style={{
                background: '#111319',
                border: '1px solid #1E2130',
                borderRadius: '12px',
                padding: '1.5rem',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: `opacity 0.6s ease ${0.4 + i * 0.15}s, transform 0.6s ease ${0.4 + i * 0.15}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 800,
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: '#58BFFF',
                  marginBottom: '0.6rem',
                }}
              >
                {step.number}
              </div>
              <h3
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 700,
                  fontSize: '1rem',
                  color: '#F5F5F5',
                  marginBottom: '0.5rem',
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.85rem',
                  color: '#A5A7B0',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
