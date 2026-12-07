import { useInView } from '../hooks/useScroll';

const techStack = [
  {
    label: 'Projection Mapping Software',
    desc: 'Specialist software is used to wrap digital content around the geometry of a physical surface.',
  },
  {
    label: 'Custom Visual Content',
    desc: 'Motion graphics, animations, and branded visuals are created or adapted specifically for each project.',
  },
  {
    label: 'Projector Selection',
    desc: 'Projectors are chosen to suit the throw distance, ambient light, and required brightness for each venue.',
  },
  {
    label: 'Playback Configuration',
    desc: 'A dedicated playback computer ensures reliable, high-quality video output during the event.',
  },
  {
    label: 'Warping & Masking',
    desc: 'Content is warped and masked in software to align with the exact shape and boundaries of the surface.',
  },
  {
    label: 'Calibration & Alignment',
    desc: 'Projectors are physically positioned and digitally calibrated to achieve precise alignment.',
  },
  {
    label: 'Venue-Specific Planning',
    desc: 'Each installation is planned around the specific room layout, surfaces, power supply, and lighting conditions.',
  },
  {
    label: 'Technical Testing',
    desc: 'Content and equipment are tested on-site before the event to identify and resolve any issues.',
  },
];

export default function TechnicalApproach() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="technical"
      aria-labelledby="technical-heading"
      style={{
        background: '#0D0E13',
        padding: '8rem 1.5rem',
        position: 'relative',
      }}
    >
      <div
        ref={ref}
        style={{ maxWidth: '1280px', margin: '0 auto' }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: '4rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label">Technical Foundation</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,420px),1fr))',
              gap: '3rem',
              alignItems: 'start',
            }}
          >
            <h2
              id="technical-heading"
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                color: '#F5F5F5',
                lineHeight: 1.1,
              }}
            >
              Creativity, supported by technology.
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1rem',
                color: '#A5A7B0',
                lineHeight: 1.75,
                paddingTop: '0.5rem',
              }}
            >
              Each projection mapping project requires careful planning across both the
              creative and technical dimensions. Below is an overview of the key components
              that combine to create a successful experience.
            </p>
          </div>
        </div>

        {/* Flow diagram */}
        <div
          style={{
            background: '#111319',
            border: '1px solid #1E2130',
            borderRadius: '16px',
            padding: '2.5rem',
            marginBottom: '4rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.72rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#A5A7B0',
              marginBottom: '2rem',
            }}
          >
            How it works — simplified
          </p>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0',
              overflowX: 'auto',
              paddingBottom: '0.5rem',
            }}
          >
            {[
              { label: 'Creative Brief', sub: 'Goals & venue' },
              { label: 'Visual Content', sub: 'Design & motion' },
              { label: 'Projection Map', sub: 'Surface geometry' },
              { label: 'Playback Computer', sub: 'Reliable output' },
              { label: 'Projector', sub: 'Light output' },
              { label: 'Surface', sub: 'The experience' },
            ].map((node, i, arr) => (
              <div
                key={node.label}
                style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
              >
                <div
                  style={{
                    background: i === arr.length - 1 ? 'rgba(88,191,255,0.12)' : '#0D0E13',
                    border: `1px solid ${i === arr.length - 1 ? 'rgba(88,191,255,0.35)' : '#1E2130'}`,
                    borderRadius: '10px',
                    padding: '0.75rem 1rem',
                    minWidth: '110px',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      color: i === arr.length - 1 ? '#58BFFF' : '#F5F5F5',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {node.label}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.68rem',
                      color: '#A5A7B0',
                    }}
                  >
                    {node.sub}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <div
                    style={{
                      width: '32px',
                      height: '1px',
                      background: 'linear-gradient(90deg, #1E2130, #58BFFF44)',
                      flexShrink: 0,
                      position: 'relative',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        right: '-4px',
                        top: '-3px',
                        width: 0,
                        height: 0,
                        borderTop: '4px solid transparent',
                        borderBottom: '4px solid transparent',
                        borderLeft: '6px solid #58BFFF44',
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tech grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%,280px), 1fr))',
            gap: '1px',
            background: '#1E2130',
            border: '1px solid #1E2130',
            borderRadius: '14px',
            overflow: 'hidden',
          }}
        >
          {techStack.map((item, i) => (
            <div
              key={item.label}
              style={{
                background: '#111319',
                padding: '1.5rem',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(15px)',
                transition: `opacity 0.5s ease ${0.3 + i * 0.07}s, transform 0.5s ease ${0.3 + i * 0.07}s`,
              }}
            >
              <div
                style={{
                  width: '24px',
                  height: '2px',
                  background: '#58BFFF',
                  marginBottom: '0.85rem',
                  borderRadius: '1px',
                }}
              />
              <h3
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: '#F5F5F5',
                  marginBottom: '0.4rem',
                }}
              >
                {item.label}
              </h3>
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.82rem',
                  color: '#A5A7B0',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
