/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F6F4EF',
        bone: '#EDEAE2',
        obsidian: '#101211',
        forest: '#123527',
        forestDeep: '#0C2419',
        terracotta: '#D96636',
        terracottaInk: '#A8471F',
        terracottaLight: '#E98A5F',
        sage: '#E3EBE6',
        sageDeep: '#C9D8CF',
        ink: '#161A17',
        mist: '#8A938C',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        arabic: ['"IBM Plex Sans Arabic"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
