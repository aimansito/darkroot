/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{astro,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        dr: {
          bg:    '#080808',
          bg1:   '#0d0d0d',
          bg2:   '#111111',
          bg3:   '#161616',
          bg4:   '#1c1c1c',
          bg5:   '#222222',
          bd:    '#1a1a1a',
          bd2:   '#202020',
          bd3:   '#2c2c2c',
          green: '#00e536',
          g2:    '#00b82b',
          g3:    '#007a1c',
          g4:    '#003d0e',
          g5:    '#001806',
          amber: '#f0a500',
          red:   '#e03535',
          blue:  '#3b9eff',
          t1:    '#e8e8e8',
          t2:    '#a0a0a0',
          t3:    '#606060',
          t4:    '#303030',
        },
      },
      animation: {
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'fade-in':   'fadeIn 0.2s ease',
        'slide-in':  'slideIn 0.22s ease',
        'flicker':   'flicker 4s infinite',
      },
      keyframes: {
        pulseDot: { '0%,100%': { opacity: 1, transform: 'scale(1)' }, '50%': { opacity: 0.3, transform: 'scale(0.7)' } },
        fadeIn:   { from: { opacity: 0 }, to: { opacity: 1 } },
        slideIn:  { from: { transform: 'translateX(20px)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
        flicker:  { '0%,100%': { opacity: 1 }, '92%': { opacity: 1 }, '93%': { opacity: 0.85 }, '94%': { opacity: 1 }, '96%': { opacity: 0.9 }, '97%': { opacity: 1 } },
      },
    },
  },
  plugins: [],
}
