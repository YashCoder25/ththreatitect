/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#05080B', 900: '#0A1015', 800: '#0F181F', 700: '#1C2A33' },
        signal: '#26D7F5',
        pulse: '#1598B5',
        alert: '#FFB547',
        mist: '#9DACB8',
      },
      fontFamily: {
        display: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'signal-gradient': 'linear-gradient(120deg, #26D7F5, #6FE6F9)',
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
