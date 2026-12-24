/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        leaf: { DEFAULT: '#42B54B', dark: '#2A7F35', soft: '#EAF7EB' },
        navy: { DEFAULT: '#293E76', deep: '#1B2C5C' },
        teal: { DEFAULT: '#284952', 2: '#41666D' },
        ink: '#172C31',
        muted: '#55696E',
        line: '#DDE7E5',
        paper: '#F4F8F6',
        coral: '#ED3D23',
        // Grocify (Eco-Businix marketplace) sub-brand, used only on the Eco-Businix pages.
        forest: { DEFAULT: '#173D2D', soft: '#E4EDE6' },
        citrus: '#C8E66B',
        ivory: '#F8F6EF',
        pop: '#F0A7A0',
        butter: '#F5CF63',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Sora Variable"', '"Inter Variable"', 'ui-sans-serif', 'sans-serif'],
      },
      maxWidth: { site: '1180px', prose: '68ch' },
      letterSpacing: { tightest: '-0.035em' },
    },
  },
  plugins: [],
};
