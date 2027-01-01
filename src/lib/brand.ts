// Site theme — shared by server and client components (kept out of 'use client' files on purpose).
// Every component reads its colours from here, so a sister site (tadkagold, …) re-themes by editing only this file.
export const INK = '#070A10';
export const PANEL = '#0F1520';
export const LINE = 'rgba(0,168,240,.2)';
export const CREAM = '#EEF4F8';
export const YELLOW = '#B6FF3B'; // accent (text, borders, icons)
export const RED = '#FF4D6D'; // second accent (badges, errors)

// Big accent surfaces: selected plan, Pay / CTA buttons, membership pass (a colour or a gradient)
export const ACCENT_FILL = YELLOW;
// Wordmark fill (colour or gradient) and the hard offset shadow under the wordmark / CTA buttons
export const LOGO_FILL = YELLOW;
export const SHADOW = '#3B2FB0';
// Line under the site header (colour or gradient)
export const RULE = `linear-gradient(90deg, transparent, ${YELLOW}88, transparent)`;
// Animated "hot" word + login button on /auth
export const HOT_GRADIENT = 'linear-gradient(90deg, #6D5CFF, #00A8F0, #B6FF3B, #6D5CFF)';
export const BTN_GRADIENT = 'linear-gradient(90deg, #6D5CFF, #00A8F0, #B6FF3B, #00A8F0, #6D5CFF)';
// Info pages' brand-text gradient (left → right)
export const BRAND_STOPS = ['#6D5CFF', '#00A8F0', '#B6FF3B'] as const;

// Text on the animated /auth login button (BTN_GRADIENT)
export const BTN_TEXT = '#fff';
// Colour swatches shown on /press
export const PRESS_COLORS = [
  { name: 'Buzz Lime', hex: YELLOW },
  { name: 'Coral', hex: RED },
  { name: 'Deep Violet', hex: SHADOW },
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
