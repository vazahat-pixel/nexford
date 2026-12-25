/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1600px',
    },
    extend: {
      colors: {
        bg: token('bg'),
        'surface-1': token('surface-1'),
        'surface-2': token('surface-2'),
        'surface-3': token('surface-3'),
        line: token('border'),
        'line-strong': token('border-strong'),
        ink: token('text'),
        muted: token('text-muted'),
        faint: token('text-faint'),
        accent: token('accent'),
        'accent-text': token('accent-text'),
        ice: token('accent-2'),
        success: token('success'),
        warning: token('warning'),
        sun: token('sun'),
        grape: token('grape'),
        mint: token('mint'),
        rose: token('rose'),
        sky: token('sky'),
        peach: token('peach'),
        lilac: token('lilac'),
        'mint-soft': token('mint-soft'),
        'sun-soft': token('sun-soft'),
        plum: token('stage'),
      },
      fontFamily: {
        display: ['"Clash Display"', '"Geist Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Geist Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
        // Chunky UI labels (buttons, chips, stat numbers). Loaded in index.html.
        jakarta: ['"Plus Jakarta Sans"', '"Geist Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },
      maxWidth: {
        prose: '68ch',
        shell: '1440px',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        'in-out': 'var(--ease-in-out)',
      },
      boxShadow: {
        hairline: 'inset 0 1px 0 rgba(255,255,255,.04)',
        glow: '0 0 0 1px rgb(var(--accent-rgb) / .35), 0 8px 40px -8px rgb(var(--accent-rgb) / .45)',
        // Hard "sticker" shadows in plum ink.
        'pop-sm': '2px 2px 0 0 rgb(var(--text-rgb))',
        pop: '4px 4px 0 0 rgb(var(--text-rgb))',
        'pop-lg': '6px 6px 0 0 rgb(var(--text-rgb))',
      },
      keyframes: {
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.35' },
        },
      },
      animation: {
        'pulse-dot': 'pulse-dot 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
