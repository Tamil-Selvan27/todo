export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(12, 25, 63, 0.22)',
        glow: '0 0 80px rgba(236, 72, 153, 0.24)',
      },
      colors: {
        surface: '#0b1223',
        surface2: '#111b36',
        border: 'rgba(255,255,255,0.08)',
        subtle: '#b2b8d2',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(236, 72, 153, 0.22), transparent 30%), radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.18), transparent 25%)',
      },
    },
  },
  plugins: [],
};
