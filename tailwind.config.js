/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#0f0f0f',
          secondary: '#161616',
          card: '#1a1a1a',
          border: '#2a2a2a',
        },
        text: {
          primary: '#f0f0f0',
          secondary: '#a0a0a0',
          muted: '#5a5a5a',
        },
        accent: {
          primary: '#4a7c59',   // muted forest green — analytical, tactical
          secondary: '#2d4a38',
          highlight: '#6aab82',
        },
      },
      letterSpacing: {
        widest: '0.2em',
      },
    },
  },
  plugins: [],
}
