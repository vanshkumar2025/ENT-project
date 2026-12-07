import { Coffee, GraduationCap, Zap, Layers, Sparkles, Settings, LucideIcon } from 'lucide-react';
import { useInView } from '../hooks/useScroll';
import { SERVICES } from '../config/brand';

const iconMap: Record<string, LucideIcon> = {
  Coffee,
  GraduationCap,
  Zap,
  Layers,
  Sparkles,
  Settings,
};

// Curated Unsplash images for each service
const serviceImages = [
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=80&auto=format&fit=crop', // café
  'https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=80&auto=format&fit=crop', // university event
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700&q=80&auto=format&fit=crop', // brand activation
  'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=700&q=80&auto=format&fit=crop', // custom visual
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=700&q=80&auto=format&fit=crop', // festival
  'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&q=80&auto=format&fit=crop', // technical
];

export default function ServiceSection() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section
      id="experiences"
      aria-labelledby="services-heading"
      style={{
        background: '#0D0E13',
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
            marginBottom: '4rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label">Our Experiences</span>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <h2
              id="services-heading"
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                color: '#F5F5F5',
                maxWidth: '500px',
                lineHeight: 1.1,
              }}
            >
              Experiences designed around your space.
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.95rem',
                color: '#A5A7B0',
                maxWidth: '380px',
                lineHeight: 1.7,
              }}
            >
              Every venue has a different character. We explore how projection mapping
              can help bring its identity, events, and stories to life.
            </p>
          </div>
        </div>

        {/* Service grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <ServiceCard
                key={service.id}
                service={service}
                Icon={Icon}
                imageUrl={serviceImages[i]}
                delay={i * 0.1}
                inView={inView}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: typeof SERVICES[0];
  Icon: LucideIcon;
  imageUrl: string;
  delay: number;
  inView: boolean;
}

function ServiceCard({ service, Icon, imageUrl, delay, inView }: ServiceCardProps) {
  return (
    <div
      role="article"
      aria-label={service.title}
      style={{
        position: 'relative',
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid #1E2130',
        background: '#111319',
        transition: 'transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(30px)',
        transitionDelay: `${delay}s`,
        transitionProperty: 'opacity, transform, border-color, box-shadow',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = 'rgba(88,191,255,0.25)';
        el.style.transform = 'translateY(-4px)';
        el.style.boxShadow = '0 16px 40px rgba(88,191,255,0.08)';
        const img = el.querySelector('img') as HTMLImageElement;
        if (img) img.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.borderColor = '#1E2130';
        el.style.transform = 'none';
        el.style.boxShadow = 'none';
        const img = el.querySelector('img') as HTMLImageElement;
        if (img) img.style.transform = 'scale(1)';
      }}
    >
      {/* Image */}
      <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
        <img
          src={imageUrl}
          alt={`Visual reference for ${service.title} — Illustrative`}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: 'brightness(0.65)',
            transition: 'transform 0.5s ease',
          }}
        />
        {/* Number badge */}
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 800,
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            color: '#58BFFF',
            background: 'rgba(8,9,12,0.6)',
            backdropFilter: 'blur(6px)',
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            border: '1px solid rgba(88,191,255,0.2)',
          }}
        >
          {service.id}
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '1.5rem' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'rgba(88,191,255,0.1)',
            border: '1px solid rgba(88,191,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem',
            color: '#58BFFF',
          }}
        >
          <Icon size={18} />
        </div>
        <h3
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: '1.05rem',
            color: '#F5F5F5',
            marginBottom: '0.6rem',
            lineHeight: 1.3,
          }}
        >
          {service.title}
        </h3>
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            color: '#A5A7B0',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {service.description}
        </p>
      </div>
    </div>
  );
}
