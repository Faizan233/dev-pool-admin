import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'admin-primary': '#DC2626',
        'admin-secondary': '#B91C1C',
        'admin-accent': '#F87171',
        'admin-dark': '#991B1B',
      },
    },
  },
  plugins: [],
};

export default config;
