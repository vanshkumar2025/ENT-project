import { useState } from 'react';
import { useInView } from '../hooks/useScroll';
import { GALLERY_ITEMS } from '../config/brand';

const categoryImages: Record<string, string[]> = {
  Hospitality: [
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop',
  ],
  Architecture: [
    'https://images.unsplash.com/photo-1579547945413-497e1b99dac0?w=800&q=80&auto=format&fit=crop',
  ],
  Events: [
    'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80&auto=format&fit=crop',
  ],
  Brand: [
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551818255-e6e10975bc17?w=800&q=80&auto=format&fit=crop',
  ],
};

const allImages = [
  categoryImages.Hospitality[0],
  categoryImages.Architecture[0],
  categoryImages.Events[0],
  categoryImages.Brand[0],
  categoryImages.Hospitality[1],
  categoryImages.Brand[1],
];

const ALL = 'All';
const categories = [ALL, 'Hospitality', 'Architecture', 'Events', 'Brand'];

export default function ConceptGallery() {
  const [activeCategory, setActiveCategory] = useState(ALL);
  const [ref, inView] = useInView<HTMLDivElement>();

  const filtered =
    activeCategory === ALL
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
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
            textAlign: 'center',
            marginBottom: '3rem',
            opacity: inView ? 1 : 0,
            transform: inView ? 'none' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>
            Concept Gallery
          </span>
          <h2
            id="gallery-heading"
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#F5F5F5',
              marginBottom: '1rem',
            }}
          >
            Imagine what your space could become.
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.85rem',
              color: '#A5A7B0',
              maxWidth: '500px',
              margin: '0 auto',
            }}
          >
            All images shown are curated illustrative visuals and visual studies, not completed
            Projection X projects.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '3rem',
            flexWrap: 'wrap',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.7s ease 0.1s',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              id={`gallery-filter-${cat.toLowerCase()}`}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '0.4rem 1rem',
                borderRadius: '100px',
                border: `1px solid ${activeCategory === cat ? '#58BFFF' : '#1E2130'}`,
                background: activeCategory === cat ? 'rgba(88,191,255,0.12)' : 'transparent',
                color: activeCategory === cat ? '#58BFFF' : '#A5A7B0',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '1rem',
          }}
        >
          {filtered.map((item, i) => {
            const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
            return (
              <GalleryItem
                key={item.id}
                item={item}
                imageUrl={allImages[idx] ?? allImages[0]}
                delay={i * 0.08}
                inView={inView}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface GalleryItemProps {
  item: typeof GALLERY_ITEMS[0];
  imageUrl: string;
  delay: number;
  inView: boolean;
}

function GalleryItem({ item, imageUrl, delay, inView }: GalleryItemProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="figure"
      aria-label={`${item.title} — ${item.label}`}
      style={{
        position: 'relative',
        borderRadius: '12px',
        overflow: 'hidden',
        aspectRatio: '4/3',
        border: '1px solid #1E2130',
        cursor: 'default',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'scale(0.97)',
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={imageUrl}
        alt={`${item.title} — ${item.label} visual study`}
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          filter: 'brightness(0.65) saturate(0.9)',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          transition: 'transform 0.6s ease, filter 0.4s ease',
        }}
      />

      {/* Hover overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: hovered
            ? 'linear-gradient(to top, rgba(8,9,12,0.85) 0%, rgba(8,9,12,0.2) 60%)'
            : 'linear-gradient(to top, rgba(8,9,12,0.6) 0%, transparent 50%)',
          transition: 'background 0.4s ease',
        }}
      />

      {/* Category badge */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          background: 'rgba(8,9,12,0.65)',
          backdropFilter: 'blur(6px)',
          border: '1px solid rgba(30,33,48,0.8)',
          borderRadius: '5px',
          padding: '0.25rem 0.55rem',
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.62rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#A5A7B0',
        }}
      >
        {item.category}
      </div>

      {/* Bottom info */}
      <div
        style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          right: '1rem',
        }}
      >
        {/* Concept label */}
        <div
          style={{
            display: 'inline-block',
            background: 'rgba(88,191,255,0.15)',
            border: '1px solid rgba(88,191,255,0.25)',
            borderRadius: '4px',
            padding: '0.15rem 0.5rem',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.6rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#58BFFF',
            marginBottom: '0.4rem',
          }}
        >
          {item.label}
        </div>
        <h3
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 700,
            fontSize: '0.95rem',
            color: '#F5F5F5',
            margin: 0,
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
            opacity: hovered ? 1 : 0.85,
            transition: 'transform 0.35s ease, opacity 0.35s ease',
          }}
        >
          {item.title}
        </h3>
      </div>
    </div>
  );
}
