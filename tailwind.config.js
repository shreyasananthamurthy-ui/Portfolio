/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#080808',
        charcoal: '#101010',
        obsidian: '#161616',
        ash: '#242424',
        ember: '#FF4500',
        flame: '#FF5722',
        bone: '#F4F1EA',
        mist: '#9E9990',
      },
      fontFamily: {
        display: ['"Anton"', '"Barlow Condensed"', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        brutal: '-0.03em',
        tech: '0.18em',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '48px 48px',
        'grid-lg': '96px 96px',
      },
    },
  },
  plugins: [],
};
