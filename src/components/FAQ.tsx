import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useInView } from '../hooks/useScroll';
import { FAQ_ITEMS } from '../config/brand';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [ref, inView] = useInView<HTMLDivElement>();

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        background: '#0D0E13',
        padding: '8rem 1.5rem',
      }}
    >
      <div
        ref={ref}
        style={{ maxWidth: '800px', margin: '0 auto' }}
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
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#F5F5F5',
            }}
          >
            Common questions.
          </h2>
        </div>

        {/* Accordion */}
        <dl
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.question}
                style={{
                  background: '#111319',
                  border: `1px solid ${isOpen ? 'rgba(88,191,255,0.25)' : '#1E2130'}`,
                  borderRadius: '10px',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(15px)',
                  transitionProperty: 'opacity, transform, border-color',
                  transitionDelay: `${0.1 + i * 0.06}s`,
                  transitionDuration: '0.5s, 0.5s, 0.3s',
                }}
              >
                <dt>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      padding: '1.25rem 1.5rem',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        color: isOpen ? '#58BFFF' : '#F5F5F5',
                        lineHeight: 1.4,
                        transition: 'color 0.2s ease',
                      }}
                    >
                      {item.question}
                    </span>
                    <span
                      style={{
                        flexShrink: 0,
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: `1px solid ${isOpen ? 'rgba(88,191,255,0.4)' : '#1E2130'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isOpen ? '#58BFFF' : '#A5A7B0',
                        background: isOpen ? 'rgba(88,191,255,0.08)' : 'transparent',
                        transition: 'all 0.25s ease',
                      }}
                    >
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                </dt>
                <dd
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  style={{
                    maxHeight: isOpen ? '400px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    margin: 0,
                  }}
                >
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.9rem',
                      color: '#A5A7B0',
                      lineHeight: 1.75,
                      padding: '0 1.5rem 1.25rem',
                      margin: 0,
                      borderTop: '1px solid #1E2130',
                      paddingTop: '1rem',
                    }}
                  >
                    {item.answer}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
