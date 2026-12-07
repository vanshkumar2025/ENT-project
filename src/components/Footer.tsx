import Logo from './Logo';
import { BRAND, NAV_LINKS, SERVICES } from '../config/brand';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    document.getElementById(id.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      role="contentinfo"
      style={{
        background: '#0D0E13',
        borderTop: '1px solid #1E2130',
        padding: '5rem 1.5rem 2.5rem',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
            gap: '3rem',
            marginBottom: '4rem',
          }}
        >
          {/* Brand */}
          <div style={{ maxWidth: '260px' }}>
            <Logo size={30} />
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                color: '#A5A7B0',
                lineHeight: 1.7,
                marginTop: '1.25rem',
                marginBottom: '1.5rem',
              }}
            >
              {BRAND.tagline}
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8rem',
                color: 'rgba(165,167,176,0.55)',
                lineHeight: 1.65,
              }}
            >
              An emerging creative technology venture. All experiences shown are concept visualizations.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#A5A7B0',
                marginBottom: '1.25rem',
              }}
            >
              Navigation
            </h3>
            <ul role="list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.875rem',
                      color: '#A5A7B0',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#F5F5F5'; }}
                    onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#A5A7B0'; }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#A5A7B0',
                marginBottom: '1.25rem',
              }}
            >
              Experiences
            </h3>
            <ul role="list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#experiences"
                    onClick={(e) => { e.preventDefault(); scrollTo('#experiences'); }}
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.875rem',
                      color: '#A5A7B0',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={(e) => { (e.target as HTMLAnchorElement).style.color = '#F5F5F5'; }}
                    onMouseLeave={(e) => { (e.target as HTMLAnchorElement).style.color = '#A5A7B0'; }}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div>
            <h3
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#A5A7B0',
                marginBottom: '1.25rem',
              }}
            >
              Start a Project
            </h3>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.875rem',
                color: '#A5A7B0',
                lineHeight: 1.65,
                marginBottom: '1.25rem',
              }}
            >
              Interested in exploring projection mapping for your space?
            </p>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('#contact'); }}
              className="btn-primary"
              style={{ fontSize: '0.75rem', padding: '0.65rem 1.25rem' }}
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Divider */}
        <hr className="divider" style={{ marginBottom: '2rem' }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.78rem',
              color: 'rgba(165,167,176,0.55)',
              margin: 0,
            }}
          >
            © {year} Projection X. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.78rem',
              color: 'rgba(165,167,176,0.4)',
              margin: 0,
            }}
          >
            All visual content shown is illustrative or conceptual.
          </p>
        </div>
      </div>
    </footer>
  );
}
