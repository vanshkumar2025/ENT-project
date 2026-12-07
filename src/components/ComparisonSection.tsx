import { Check, X } from 'lucide-react';
import { useInView } from '../hooks/useScroll';

const comparisons = [
  {
    aspect: 'Structural Change',
    projection: 'None required',
    conventional: 'Often significant',
    projectionPositive: true,
  },
  {
    aspect: 'Flexibility',
    projection: 'Update content for any event',
    conventional: 'Fixed once installed',
    projectionPositive: true,
  },
  {
    aspect: 'Creative Range',
    projection: 'Full animation and motion',
    conventional: 'Static imagery or fixed materials',
    projectionPositive: true,
  },
  {
    aspect: 'Upfront Cost',
    projection: 'Equipment and content investment',
    conventional: 'Material and installation costs',
    projectionPositive: false,
  },
  {
    aspect: 'Reversibility',
    projection: 'Fully reversible — switch off the projector',
    conventional: 'Removal may involve damage or cost',
    projectionPositive: true,
  },
  {
    aspect: 'Ambient Light Sensitivity',
    projection: 'Requires controlled lighting conditions',
    conventional: 'Not affected by ambient light',
    projectionPositive: false,
  },
  {
    aspect: 'Surface Dependency',
    projection: 'Works on many existing surfaces',
    conventional: 'Independent of projection surface',
    projectionPositive: true,
  },
  {
    aspect: 'Event-specific Use',
    projection: 'Easily adapted per occasion',
    conventional: 'Remains the same between events',
    projectionPositive: true,
  },
];

export default function ComparisonSection() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
      }}
    >
      <div
        ref={ref}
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
            Why Projection Mapping?
          </span>
          <h2
            id="comparison-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#F5F5F5',
              marginBottom: '1rem',
            }}
          >
            Transform the space, not the structure.
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.95rem',
              color: '#A5A7B0',
              maxWidth: '580px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Projection mapping offers a distinct set of strengths and limitations compared to
            conventional permanent decoration. The right approach depends on the specific venue,
            budget, and objectives.
          </p>
        </div>

        {/* Comparison table */}
        <div
          style={{
            background: '#111319',
            border: '1px solid #1E2130',
            borderRadius: '16px',
            overflow: 'hidden',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
          }}
        >
          {/* Header row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              borderBottom: '1px solid #1E2130',
              padding: '1rem 1.5rem',
              background: '#0D0E13',
            }}
          >
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#A5A7B0' }}>
              Consideration
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#58BFFF', textAlign: 'center' }}>
              Projection Mapping
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#A5A7B0', textAlign: 'center' }}>
              Conventional Decoration
            </div>
          </div>

          {comparisons.map((row, i) => (
            <div
              key={row.aspect}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                padding: '1rem 1.5rem',
                borderBottom: i < comparisons.length - 1 ? '1px solid #1E2130' : 'none',
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                  color: '#F5F5F5',
                }}
              >
                {row.aspect}
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  justifyContent: 'center',
                }}
              >
                {row.projectionPositive ? (
                  <Check size={14} style={{ color: '#58BFFF', flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <X size={14} style={{ color: '#7B6CF6', flexShrink: 0, marginTop: '2px' }} />
                )}
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.82rem',
                    color: row.projectionPositive ? '#A5A7B0' : '#A5A7B0',
                    lineHeight: 1.5,
                  }}
                >
                  {row.projection}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.82rem',
                    color: '#A5A7B0',
                    lineHeight: 1.5,
                  }}
                >
                  {row.conventional}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.78rem',
            color: 'rgba(165,167,176,0.55)',
            maxWidth: '600px',
            margin: '1.5rem auto 0',
            lineHeight: 1.65,
          }}
        >
          Projection mapping is not always cheaper or more suitable than conventional decoration.
          Costs and feasibility depend on equipment, content, venue conditions, lighting, surface
          geometry, and project scope.
        </p>
      </div>
    </section>
  );
}
