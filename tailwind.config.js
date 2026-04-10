/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0D3B2A',
        emerald: '#1F9D68',
        mint: '#DDF6EA',
        slate: '#253238',
        mist: '#F4F8F6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(13, 59, 42, 0.12)',
        card: '0 18px 45px rgba(10, 24, 19, 0.10)',
        glow: '0 0 0 1px rgba(255,255,255,0.2), 0 20px 60px rgba(31, 157, 104, 0.20)',
      },
      backgroundImage: {
        hero:
          'radial-gradient(circle at top left, rgba(52, 211, 153, 0.28), transparent 34%), radial-gradient(circle at 85% 20%, rgba(22, 101, 52, 0.18), transparent 26%), linear-gradient(135deg, #f8fffb 0%, #eef8f2 45%, #dff5e8 100%)',
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        drift: 'drift 14s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(20px, -18px, 0) scale(1.08)' },
          '100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
