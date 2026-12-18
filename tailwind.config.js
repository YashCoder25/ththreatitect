/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Option C: Crisp Light & Deep Navy
        snow: '#FFFFFF',
        ice: '#F1F5F9',
        navy: { DEFAULT: '#0A2540', 950: '#051629' },
        cobalt: { DEFAULT: '#0066FF', dark: '#0052CC' },
        slate: '#334155',
        sky: '#7FB0FF', // light tint of cobalt, for small text on navy
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        heading: ['Rajdhani', 'Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%,-6%,0) scale(1.08)' },
        },
        marquee: { to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
