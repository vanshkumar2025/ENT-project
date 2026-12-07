import { useInView } from '../hooks/useScroll';
import { PROCESS_STEPS } from '../config/brand';

export default function ProcessTimeline() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      style={{
        background: '#08090C',
        padding: '8rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grid pattern */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(30,33,48,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(30,33,48,0.4) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.3,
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
            marginBottom: '5rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>
            How We Work
          </span>
          <h2
            id="process-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#F5F5F5',
            }}
          >
            From concept to experience.
          </h2>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:block">
          {/* Connecting line */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-start',
              gap: 0,
            }}
          >
            {/* Background track */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '28px',
                left: '10%',
                right: '10%',
                height: '1px',
                background: '#1E2130',
              }}
            />
            {/* Animated progress */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '28px',
                left: '10%',
                width: inView ? '80%' : '0%',
                height: '1px',
                background: 'linear-gradient(90deg, #58BFFF, #7B6CF6)',
                transition: 'width 1.5s ease 0.5s',
              }}
            />

            {PROCESS_STEPS.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden">
          <div style={{ position: 'relative', paddingLeft: '3rem' }}>
            {/* Vertical line */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '14px',
                top: '14px',
                bottom: '14px',
                width: '1px',
                background: '#1E2130',
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '14px',
                top: '14px',
                width: '1px',
                height: inView ? 'calc(100% - 28px)' : '0%',
                background: 'linear-gradient(to bottom, #58BFFF, #7B6CF6)',
                transition: 'height 1.5s ease 0.5s',
              }}
            />

            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.number}
                style={{
                  position: 'relative',
                  marginBottom: i < PROCESS_STEPS.length - 1 ? '3rem' : 0,
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateX(-20px)',
                  transition: `opacity 0.6s ease ${0.2 + i * 0.12}s, transform 0.6s ease ${0.2 + i * 0.12}s`,
                }}
              >
                {/* Dot */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-2.5rem',
                    top: '2px',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: '#111319',
                    border: '2px solid #58BFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2,
                  }}
                >
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#58BFFF' }} />
                </div>

                <div
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 800,
                    fontSize: '0.65rem',
                    letterSpacing: '0.15em',
                    color: '#58BFFF',
                    marginBottom: '0.4rem',
                  }}
                >
                  {step.number}
                </div>
                <h3
                  style={{
                    fontFamily: 'Manrope, sans-serif',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: '#F5F5F5',
                    marginBottom: '0.5rem',
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    color: '#A5A7B0',
                    lineHeight: 1.65,
                    margin: 0,
                    maxWidth: '400px',
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface StepProps {
  step: typeof PROCESS_STEPS[0];
  index: number;
  inView: boolean;
}

function ProcessStep({ step, index, inView }: StepProps) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 0.75rem',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: `opacity 0.6s ease ${0.3 + index * 0.12}s, transform 0.6s ease ${0.3 + index * 0.12}s`,
      }}
    >
      {/* Circle node */}
      <div
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#111319',
          border: '2px solid #58BFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
          flexShrink: 0,
          boxShadow: '0 0 16px rgba(88,191,255,0.2)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: '#58BFFF',
          }}
        >
          {step.number}
        </span>
      </div>

      <h3
        style={{
          fontFamily: 'Manrope, sans-serif',
          fontWeight: 700,
          fontSize: '1rem',
          color: '#F5F5F5',
          marginBottom: '0.6rem',
        }}
      >
        {step.title}
      </h3>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.82rem',
          color: '#A5A7B0',
          lineHeight: 1.65,
          margin: 0,
        }}
      >
        {step.description}
      </p>
    </div>
  );
}
