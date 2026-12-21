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
  // Flip to true at launch, after Bob approves the copy. While false, every
  // page carries noindex.
  launched: false,
  description:
    'Custom cabinets, kitchen refacing, mudroom lockers, built-ins and finish carpentry for homes across Buffalo and Western New York. Free estimates: 716-570-4516.',
  // Shorter version for the footer
  tagline: 'Custom cabinets and finish carpentry for homes across Western New York.',
  phone: '716-570-4516',
  phoneHref: 'tel:+17165704516',
  email: 'duse04@gmail.com',
  // Web3Forms access key for the contact form; its inbox must be duse04@gmail.com.
  // Empty until the key is created: the form then shows the phone and email instead.
  leadFormKey: '',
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
