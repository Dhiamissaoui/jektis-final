export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'], display: ['Sora', 'system-ui', 'sans-serif'] },
      colors: { brand: '#FF6B00', line: '#D4D8DC', ink: '#1D2126' },
      keyframes: { float: { '50%': { transform: 'translateY(-10px)' } }, slide: { to: { transform: 'translateX(-50%)' } }, left: { from: { opacity: 0, transform: 'translateX(-24px)' } }, zoom: { from: { opacity: 0, transform: 'scale(.95)' } }, up: { from: { opacity: 0, transform: 'translateY(12px)' } } },
      animation: { float: 'float 5s ease-in-out infinite', slide: 'slide 25s linear infinite', left: 'left .6s ease-out both', zoom: 'zoom .8s .15s ease-out both', up: 'up .5s ease-out both' },
    },
  },
};
