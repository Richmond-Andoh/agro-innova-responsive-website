/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      screens: {
        to900: { max: '900px' },
        to680: { max: '680px' },
      },
      colors: {
        forest: {
          DEFAULT: '#123b2b',
          mid: '#1d5a3f',
          deep: '#0c2d20',
          ink: '#092519',
          dark: '#0d2e21',
          shade: '#164b34',
        },
        lime: '#b7cf55',
        gold: '#e5b94d',
        ink: '#17251e',
        muted: '#637168',
        cream: '#f6f7f1',
        line: '#e5e9e2',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 55px rgba(13,42,29,.12)',
      },
      borderRadius: {
        card: '22px',
      },
    },
  },
  plugins: [],
}
