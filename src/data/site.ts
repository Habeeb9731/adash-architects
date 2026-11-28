export const SITE = {
  name: 'ADASH ARCHITECTS',
  url: 'https://adasharchitects.com',
  country: 'India',
  countryCode: 'IN',
  offices: [
    { area: 'Thanisandra', city: 'Bengaluru', region: 'Karnataka' },
    { area: 'Maril', city: 'Puttur', region: 'Karnataka' },
  ],
  phoneDisplay: '+91 9480364510',
  phoneHref: 'tel:+919480364510',
  email: 'info@adasharchitects.com',
  whatsappHref: `https://wa.me/919480364510?text=${encodeURIComponent(
    "Hey there, I'm interested in working with Adash Architects on a project. Could we have a chat about it?",
  )}`,
} as const;

// TODO: Confirm the founder's name. The live site uses both "Adam Shafeeq Ahmed"
// and "Shafeeq Ahmed". This constant is the only place it needs to change.
export const FOUNDER_NAME = 'Shafeeq Ahmed';
export const FOUNDER_TITLE = 'Founder & Principal Architect';

export type Office = (typeof SITE.offices)[number];
export const officeMapHref = (o: Office) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${o.area}, ${o.city}, ${o.region}`)}`;

// Shown in the "Proud clients" slider. Add `logo` (a path inside /public) to show a logo
// instead of the name; logos are shown in greyscale to match the site.
export const CLIENTS: { name: string; detail: string; logo?: string }[] = [
  { name: 'Medland Speciality Hospital', detail: 'Healthcare · Sampya', logo: '/images/clients/medland.png' },
  { name: 'Kammadi Islamic Center', detail: 'Institutional · Sampya' },
  { name: 'Vellora Gold & Diamonds', detail: 'Retail · Uppinangady' },
  { name: 'First Motors', detail: 'Automobile showroom' },
  { name: 'Grillmass Party Hall', detail: 'Hospitality' },
  { name: 'Cherkala Car Wash & Café', detail: 'Commercial · Kasaragod' },
];

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const CORE_VALUES = [
  { icon: 'lightbulb', title: 'Innovation', text: 'Constantly exploring new materials, technologies, and design methodologies.' },
  { icon: 'leaf', title: 'Sustainability', text: 'Committed to environmentally responsible practices and energy-efficient designs.' },
  { icon: 'users', title: 'Client-Centricity', text: 'Prioritizing your needs and vision throughout every stage of the project.' },
  { icon: 'gem', title: 'Excellence', text: 'Delivering high-quality, durable, and beautiful architectural solutions.' },
  { icon: 'shield-check', title: 'Integrity', text: 'Upholding the highest ethical standards in all our dealings.' },
] as const;
