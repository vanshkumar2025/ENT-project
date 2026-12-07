// Centralized brand and company configuration for Projection X
// Update this file to change brand details across the entire site

export const BRAND = {
  name: 'Projection X',
  tagline: 'Spaces. Stories. Beyond Reality.',
  description:
    'Immersive projection mapping experiences that transform ordinary spaces into extraordinary visual stories.',
  // Leave email empty string if not yet configured — the contact form will show instructions
  email: 'vanshkumardh@gmail.com',
  // Social links — leave empty string to hide the link
  social: {
    instagram: '',
    linkedin: '',
    twitter: '',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'How It Works', href: '#process' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    id: '01',
    title: 'Café & Restaurant Experiences',
    description:
      'Transform selected walls and interior surfaces into memorable visual environments that give customers something new to experience.',
    icon: 'Coffee',
    imageQuery: 'cafe interior projection mapping ambient light',
  },
  {
    id: '02',
    title: 'University & Campus Events',
    description:
      'Explore immersive visuals for university festivals, orientations, exhibitions, and special campus events.',
    icon: 'GraduationCap',
    imageQuery: 'university event immersive light installation',
  },
  {
    id: '03',
    title: 'Brand Activations & Product Launches',
    description:
      'Bring product stories, logos, campaigns, and brand identities into physical spaces through projected visuals.',
    icon: 'Zap',
    imageQuery: 'brand activation projection event marketing',
  },
  {
    id: '04',
    title: 'Custom Visual Experiences',
    description:
      'Develop visual concepts tailored to the venue, audience, occasion, and creative direction.',
    icon: 'Layers',
    imageQuery: 'custom projection art installation immersive',
  },
  {
    id: '05',
    title: 'Seasonal & Festival Experiences',
    description:
      'Refresh an environment with creative themes for seasonal campaigns, festivals, and special occasions.',
    icon: 'Sparkles',
    imageQuery: 'festival projection mapping seasonal display',
  },
  {
    id: '06',
    title: 'Technical Setup & Mapping',
    description:
      'Coordinate projector placement, surface mapping, calibration, playback, testing, and event-day technical support.',
    icon: 'Settings',
    imageQuery: 'projector technical setup calibration mapping',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the venue, project objectives, audience, lighting conditions, and available surfaces.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Develop the creative concept, visual direction, content, and projection plan.',
  },
  {
    number: '03',
    title: 'Configure',
    description:
      'Select suitable equipment and prepare the mapping and playback setup.',
  },
  {
    number: '04',
    title: 'Map & Test',
    description:
      'Align visuals to the physical surface, calibrate the projection, and test playback.',
  },
  {
    number: '05',
    title: 'Experience',
    description:
      'Present the finished experience and collect feedback for future improvements.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is projection mapping?',
    answer:
      'Projection mapping (also called video mapping) is a technique that uses projectors to align digital visuals with the exact shape and geometry of real-world surfaces — such as walls, buildings, furniture, or objects. The result is an immersive visual experience that transforms the appearance of the physical environment.',
  },
  {
    question: 'What types of venues are suitable?',
    answer:
      'Projection mapping can work in a wide range of venues. Cafés, restaurants, event halls, university spaces, and retail environments are common candidates. The suitability depends on the available surfaces, ambient lighting conditions, room geometry, and the type of experience being created.',
  },
  {
    question: 'Does the venue need a special surface?',
    answer:
      'Not necessarily. Flat, light-coloured walls often work well. However, the suitability of a surface depends on its colour, texture, finish, ambient light, and the desired visual effect. We assess the space before recommending an approach.',
  },
  {
    question: 'How much space is required for the projector?',
    answer:
      'The throw distance needed depends on the projector model and the size of the projection area. Some installations use short-throw projectors in tighter spaces, while others need more distance. We determine the right equipment based on the specific venue.',
  },
  {
    question: 'Can the visuals include a logo or brand identity?',
    answer:
      'Yes. We can incorporate logos, brand colours, custom typography, and branded visual elements into the projection content to align with your identity.',
  },
  {
    question: 'How long does setup take?',
    answer:
      'Setup duration varies depending on the complexity of the installation, the number of projectors, the surface geometry, and the content. A simple single-projector setup may take a few hours, while a more complex multi-surface installation may require longer. We confirm timing requirements during the planning phase.',
  },
  {
    question: 'Can Projection X customize an experience for my event?',
    answer:
      'Yes. We work with the client to understand the event, venue, audience, and creative direction before developing a concept. Every project is approached individually.',
  },
  {
    question: 'How can I request a demonstration?',
    answer:
      'You can use the contact form below to tell us about your venue, event, or idea. We will respond to explore what is possible and discuss next steps.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Immersive Café Wall',
    category: 'Hospitality',
    label: 'Concept',
  },
  {
    id: 2,
    title: 'Geometric Architectural Projection',
    category: 'Architecture',
    label: 'Visual Study',
  },
  {
    id: 3,
    title: 'University Festival Concept',
    category: 'Events',
    label: 'Concept',
  },
  {
    id: 4,
    title: 'Product Launch Environment',
    category: 'Brand',
    label: 'Illustrative Visualization',
  },
  {
    id: 5,
    title: 'Seasonal Restaurant Transformation',
    category: 'Hospitality',
    label: 'Concept',
  },
  {
    id: 6,
    title: 'Branded Projection Concept',
    category: 'Brand',
    label: 'Visual Study',
  },
];

export const VIDEO_CONFIG = {
  youtubeId: 'gKzkMmiQNPE',
  embedUrl: 'https://www.youtube-nocookie.com/embed/gKzkMmiQNPE',
  localPath: '/videos/projection-mapping-demo.mp4',
};

export const PROJECT_TYPES = [
  'Café or Restaurant',
  'University Event',
  'Brand Activation',
  'Product Launch',
  'Custom Experience',
  'Other',
];
