import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        obsidian: '#09090B',
        midnight: '#0D1117',
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.22) 0%, rgba(9, 9, 11, 0) 65%)',
      },
    },
  },
  plugins: [],
};

export default config;
