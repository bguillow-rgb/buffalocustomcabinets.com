// Site-wide constants. Single source of truth for the site.
//
// Business facts come from Duse's own archived site (buffalocustomcabinets.com,
// 2016-2019 captures on the Wayback Machine). The phone number is current as of
// 2026; the email and Facebook page are from the 2018 site and still need
// Duse to confirm them before launch.

export const SITE = {
  name: 'Creative Woodworks',
  owner: 'Bryan Dusenbury',
  url: 'https://buffalocustomcabinets.com',
  locale: 'en-US',
  // Launched 2026-12-21 (Bob: "create the github repo and put it live").
  // Set to false to put noindex back on every page.
  launched: true,
  description:
    'Custom cabinets, kitchen refacing, mudroom lockers, built-ins and trim for homes in Buffalo, Hamburg, Orchard Park and the Southtowns. Free estimates: 716-570-4516.',
  // Shorter version for the footer
  tagline: 'Custom cabinets and finish carpentry for homes across Western New York.',
  phone: '716-570-4516',
  phoneHref: 'tel:+17165704516',
  email: 'duse04@gmail.com',
  // Web3Forms access key for the contact form; its inbox must be duse04@gmail.com.
  // Form "Creative Woodworks leads" in Bob's Web3Forms account (created 2026-12-21).
  // If this is emptied, the form shows the phone and email instead of sending.
  leadFormKey: '6d6aea69-4ae2-4534-a8c8-cb33014f9881',
  facebook: 'https://www.facebook.com/creativeww/',
  area: 'Buffalo and Western New York',
  sameAs: ['https://www.facebook.com/creativeww/'],
};

// The old site's project pages, in its own menu order. One source for the
// nav, the footer, the home page scroller and each project page.
export const PROJECTS = [
  { slug: 'kitchens', label: 'Kitchens' },
  { slug: 'mudroom-lockers', label: 'Mudroom Lockers' },
  { slug: 'built-ins', label: 'Built-Ins' },
  { slug: 'custom-trim', label: 'Custom Trim' },
  { slug: 'basements', label: 'Basements' },
  { slug: 'railings', label: 'Railings' },
];

// Header links. Contact is the "Free Estimate" button, not a nav item.
export const NAV = [
  { label: 'Kitchens', href: '/kitchens' },
  { label: 'Mudroom Lockers', href: '/mudroom-lockers' },
  { label: 'Built-Ins', href: '/built-ins' },
  { label: 'Custom Trim', href: '/custom-trim' },
  { label: 'Basements', href: '/basements' },
  { label: 'Articles', href: '/articles' },
  { label: 'About', href: '/about' },
];

// Footer columns
export const FOOTER_GROUPS = [
  {
    title: 'Projects',
    links: PROJECTS.map((p) => ({ label: p.label, href: `/${p.slug}` })),
  },
  {
    title: 'Around here',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Where I work', href: '/areas' },
      { label: 'Articles', href: '/articles' },
      { label: 'Kitchen refacing questions', href: '/kitchen-refacing-top-5-customer-questions' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: SITE.phone, href: SITE.phoneHref, external: true, self: true },
      { label: 'Email', href: `mailto:${SITE.email}`, external: true, self: true },
      { label: 'Facebook', href: SITE.facebook, external: true },
    ],
  },
];
