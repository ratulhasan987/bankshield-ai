import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#070d1c', panel: '#0d1730', edge: '#1b2a4a', mute: '#8da2c8', brand: '#3b82f6', cyan2: '#22d3ee' },
      fontFamily: { sans: ['Segoe UI', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
export default config;
