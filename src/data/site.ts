// Site-wide settings. Empty strings are hidden automatically on the site.
// (These are also editable from /admin → Site settings, which writes src/data/site.json)
import settings from './site.json';

export const site = settings;

export const nav = [
  { href: '/research', label: 'Research', code: '01' },
  { href: '/softilo', label: 'Softilo', code: '02' },
  { href: '/engineering', label: 'Engineering', code: '03' },
  { href: '/about', label: 'About', code: '04' },
  { href: '/beyond', label: 'Beyond work', code: '05' },
  { href: '/contact', label: 'Contact', code: '06' },
];
