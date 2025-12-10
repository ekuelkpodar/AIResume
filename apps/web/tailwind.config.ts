import type { Config } from 'tailwindcss';
import tailwindcssAnimate from 'tailwindcss-animate';

const config: Config = {
  content: ['./app/**/*.{ts,tsx,mdx}', './components/**/*.{ts,tsx}', './styles/**/*.{css,scss}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        sand: '#fef9c3',
        jade: '#0f766e',
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
