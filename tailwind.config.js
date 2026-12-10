/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#04060D', 900: '#080D1C', 800: '#0F1630', 700: '#1A2446' },
        signal: '#5BE7FF',
        pulse: '#7C6CFF',
        alert: '#FFB547',
        mist: '#A9B4D0',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'signal-gradient': 'linear-gradient(120deg, #5BE7FF 0%, #7C6CFF 55%, #C46CFF 100%)',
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
