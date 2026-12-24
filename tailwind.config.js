/** @type {import('tailwindcss').Config} */

// Healthrytix five-gem brand tokens v1.0.
// Canonical signed-off source: docs/brand/healthrytix-five-gem-brand-tokens.css
// Values are hex literals rather than var() references so Tailwind's /alpha
// modifiers (bg-white/5, border-neelam/25, …) keep working.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // 01 — NEELAM | Sapphire: trust, intelligence, governance.
        neelam: { DEFAULT: '#1E5699', deep: '#133863', tint: '#EBF2FA' },
        // 02 — JADE | Botanical green: ecology, recovery, wellbeing.
        jade: { DEFAULT: '#1F7A5C', soft: '#E6F4EF' },
        // 03 — AMBER | Golden resin: heat, exposure, action.
        amber: { DEFAULT: '#D97706', hover: '#B45309', soft: '#FEF3C7' },
        // 04 — QUARTZ | Clear crystal: canvas, clarity, transparency.
        quartz: { DEFAULT: '#F7F9FB', border: '#E2E8F0', strong: '#C7D2DF' },
        // 05 — MICA | Layered earth: regional context, lifestyle.
        mica: { DEFAULT: '#EFECE6', muted: '#8A8175', earth: '#575047' },

        // Semantic aliases. Existing call sites keep working and pick up the new palette.
        ink: '#133863', // --text-primary (neelam-deep), 11.84:1 on white
        // --text-secondary (earth-dark), 7.94:1 on white. Deliberately NOT mica-muted,
        // which is 3.83:1 and fails AA as body text. See docs/superpowers/specs/.
        muted: '#575047',
        line: '#E2E8F0', // --border-default (quartz-border)
        paper: '#F7F9FB', // --surface-page (quartz)
        navy: { DEFAULT: '#1E5699', deep: '#133863' },
        teal: { DEFAULT: '#133863', 2: '#1E5699' },
        coral: '#D97706',

        // Grocify (Eco-Businix marketplace) sub-brand. Outside the five-gem system by
        // decision; keeps its own identity. Do not remap these.
        leaf: { DEFAULT: '#42B54B', dark: '#2A7F35', soft: '#EAF7EB' },
        forest: { DEFAULT: '#173D2D', soft: '#E4EDE6' },
        citrus: '#C8E66B',
        ivory: '#F8F6EF',
        pop: '#F0A7A0',
        butter: '#F5CF63',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Manrope Variable"', '"Inter Variable"', 'ui-sans-serif', 'sans-serif'],
      },
      borderRadius: { button: '10px', card: '16px', panel: '20px' },
      boxShadow: {
        card: '0 4px 18px rgba(19, 56, 99, 0.06)',
        dropdown: '0 10px 30px rgba(19, 56, 99, 0.12)',
      },
      maxWidth: { site: '1200px', prose: '68ch' },
      letterSpacing: { tightest: '-0.035em' },
    },
  },
  plugins: [],
};
