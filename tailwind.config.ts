import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060609',
        alabaster: '#f4f4f6',
        indigo: {
          DEFAULT: '#6366f1',
          soft: '#818cf8',
        },
        cyber: {
          DEFAULT: '#10b981',
          soft: '#34d399',
        },
        panel: '#0d0d14',
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
       tighter2: '-0.05em',
      },
      transitionTimingFunction: {
        outExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config
