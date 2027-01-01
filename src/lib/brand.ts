// Site theme — shared by server and client components (kept out of 'use client' files on purpose).
// Every component reads its colours from here, so a sister site (tadkagold, …) re-themes by editing only this file.
export const INK = '#0E0905';
export const PANEL = '#1D130B';
export const LINE = 'rgba(255,221,0,.14)';
export const CREAM = '#FAF3E3';
export const YELLOW = '#FFDD00'; // accent (text, borders, icons)
export const RED = '#FF4422'; // second accent (badges, errors)

// Big accent surfaces: selected plan, Pay / CTA buttons, membership pass (a colour or a gradient)
export const ACCENT_FILL = YELLOW;
// Wordmark fill (colour or gradient) and the hard offset shadow under the wordmark / CTA buttons
export const LOGO_FILL = YELLOW;
export const SHADOW = '#E0330F';
// Line under the site header (colour or gradient)
export const RULE = `linear-gradient(90deg, transparent, ${YELLOW}88, transparent)`;
// Animated "hot" word + login button on /auth
export const HOT_GRADIENT = 'linear-gradient(90deg, #FF5A2C, #FF9F1C, #FFDD00, #FF5A2C)';
export const BTN_GRADIENT = 'linear-gradient(90deg, #FFDD00, #FFB800, #FF8A1F, #FFB800, #FFDD00)';
// Info pages' brand-text gradient (left → right)
export const BRAND_STOPS = ['#E0330F', '#FF8A1F', '#FFDD00'] as const;

// Text on the animated /auth login button (BTN_GRADIENT)
export const BTN_TEXT = INK;
// Colour swatches shown on /press
export const PRESS_COLORS = [
  { name: 'Buzz Yellow', hex: YELLOW },
  { name: 'Buzz Red', hex: RED },
  { name: 'Deep Orange-Red', hex: SHADOW },
  { name: 'Cream', hex: CREAM },
  { name: 'Ink', hex: INK },
];

// CSS variables for places that can't take a JS value (Tailwind classes, globals.css) — set on <html>
export const CSS_VARS = {
  '--k-ink': INK,
  '--k-cream': CREAM,
  '--k-accent': YELLOW,
  '--k-red': RED,
  '--brand-1': BRAND_STOPS[0],
  '--brand-2': BRAND_STOPS[1],
  '--brand-3': BRAND_STOPS[2],
} as Record<string, string>;
