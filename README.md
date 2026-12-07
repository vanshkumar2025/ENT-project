# Projection X — Website

**Tagline:** Spaces. Stories. Beyond Reality.

A complete, premium, cinematic website for Projection X — a projection mapping and immersive visual experiences startup.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at **http://localhost:5173/**

---

## Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

The built files will be in the `dist/` directory. Deploy this folder to any static hosting provider (Netlify, Vercel, GitHub Pages, etc.).

---

## Project Structure

```
src/
  config/
    brand.ts          ← ALL site content, links, and contact details live here
  components/
    Navbar.tsx
    Hero.tsx
    BrandIntroduction.tsx
    TransformationShowcase.tsx
    ProjectionVideo.tsx
    ServiceSection.tsx
    ProcessTimeline.tsx
    TechnicalApproach.tsx
    AboutSection.tsx
    ConceptGallery.tsx
    ComparisonSection.tsx
    FAQ.tsx
    ContactForm.tsx
    Footer.tsx
    Logo.tsx
  hooks/
    useScroll.ts
  App.tsx
  main.tsx
  index.css
```

---

## Configuration

### Company Details

Open `src/config/brand.ts` to update:

- **`BRAND.email`** — Add your real email address to enable the contact form's `mailto:` fallback
- **`BRAND.social`** — Add Instagram, LinkedIn, Twitter URLs to display social links in the footer
- **`BRAND.name`**, **`BRAND.tagline`**, **`BRAND.description`** — Core brand identity

### YouTube Video

The video section uses:

```
https://www.youtube-nocookie.com/embed/gKzkMmiQNPE
```

To change the video, update `VIDEO_CONFIG.youtubeId` and `VIDEO_CONFIG.embedUrl` in `brand.ts`.

### Local MP4 Video (Optional)

If you have a licensed `.mp4` file of a projection mapping demonstration:

1. Place it at `public/videos/projection-mapping-demo.mp4`
2. In `ProjectionVideo.tsx`, replace the `<iframe>` with an HTML5 `<video>` element pointing to `/videos/projection-mapping-demo.mp4`

---

## Connecting the Contact Form to a Backend

The contact form currently uses a `mailto:` fallback. To connect it to a real form handler:

**Option A — Formspree (recommended for quick setup)**

1. Create an account at [formspree.io](https://formspree.io)
2. Create a new form and get your endpoint URL
3. In `ContactForm.tsx`, replace the `handleSubmit` logic with a `fetch` POST to your Formspree endpoint

**Option B — Netlify Forms**

1. Add `netlify` attribute to the `<form>` element
2. Deploy to Netlify — it will detect and handle the form automatically

**Option C — Custom API**

Replace the submit handler with a `fetch` call to your backend API endpoint.

---

## Assets and Images

All images currently load from [Unsplash](https://unsplash.com) via URL. These are free to use for development and demonstration purposes.

For production, you may wish to:
- Download and host the images locally in `public/images/`
- Replace Unsplash URLs with your own projection mapping photography
- Use WebP format for better performance

---

## Favicon

The favicon is an SVG at `public/favicon.svg`. Replace it with your own icon if desired.

---

## Deployment

### Vercel

```bash
npm run build
# Push to GitHub, then connect repo to Vercel
```

### Netlify

```bash
npm run build
# Drag the dist/ folder to Netlify's deploy UI
# Or connect via GitHub for automatic deployments
```

### GitHub Pages

```bash
npm run build
# Push dist/ contents to the gh-pages branch
```

---

## Technology Stack

| Technology | Version |
|---|---|
| React | 18 |
| Vite | 5 |
| TypeScript | 5 |
| Tailwind CSS | 3 |
| Lucide React | 0.395 |

Framer Motion is listed in package.json and can be imported for additional animations if needed.

---

## Sections

| Section | Anchor |
|---|---|
| Hero | `#home` |
| Brand Introduction | `#approach` |
| Before/After Showcase | `#transformation` |
| Video | `#video` |
| Services | `#experiences` |
| Process Timeline | `#process` |
| Technical Approach | `#technical` |
| About | `#about` |
| Concept Gallery | `#gallery` |
| Comparison | `#comparison` |
| FAQ | `#faq` |
| Contact | `#contact` |

---

## Notes

- All images are illustrative or conceptual visuals — they do not represent completed Projection X projects
- No testimonials, client names, revenue figures, or statistics have been invented
- The contact form will display instructions if no email is configured in `brand.ts`
- The site respects `prefers-reduced-motion` for users who prefer reduced animations
