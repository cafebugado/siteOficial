/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Neutros quentes (café) — variam com o tema via CSS vars em index.css
        canvas: v('canvas'),
        deep: v('deep'),
        surface: v('surface'),
        raised: v('raised'),
        fg: {
          DEFAULT: v('fg'),
          2: v('fg-2'),
          3: v('fg-3'),
        },
        line: {
          DEFAULT: 'rgb(var(--fg) / 0.08)',
          strong: 'rgb(var(--fg) / 0.16)',
        },
        // Roxo do mascote — único acento
        accent: {
          DEFAULT: v('accent'),
          hover: v('accent-hover'),
          ink: v('accent-ink'),
        },
        positive: v('positive'),
        negative: v('negative'),
        warning: v('warning'),
        // Terminal do hero (sempre escuro, nos dois temas)
        espresso: {
          DEFAULT: '#1A1512',
          bar: '#221C18',
          line: '#2E2621',
          text: '#E8DFD3',
          muted: '#9C8F80',
          green: '#7FD1A0',
          amber: '#E0A96D',
          violet: '#B9A2FB',
          red: '#F08A80',
        },

        // Legado — mantidos para componentes fora das rotas
        cb: {
          purple: '#8B5CF6',
          'purple-dark': '#6D28D9',
          'purple-deep': '#4C1D95',
          'white-soft': '#F8F8FA',
          white: '#FFFFFF',
          'gray-light': '#E7E7EB',
          gray: '#C4C4C9',
          'gray-dark': '#3A3A3F',
          'black-soft': '#1A1A1D',
          pink: '#F472B6',
          blue: '#60A5FA',
          green: '#34D399',
          red: '#EF4444',
        },
        badge: {
          'green-text': '#059669',
          'red-text': '#B91C1C',
        },
        border: {
          'dark-subtle': '#26262C',
        },
        light: {
          bg: '#F8F8FA',
          card: '#FFFFFF',
          text: '#1A1A1D',
          action: '#8B5CF6',
        },
        dark: {
          bg: '#0F0F12',
          card: '#18181C',
          text: '#F5F5F7',
          action: '#6D28D9',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
        'gradient-deep': 'linear-gradient(135deg, #6D28D9, #4C1D95)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        h1: ['2.25rem', { lineHeight: '2.625rem', fontWeight: '500', letterSpacing: '-0.02em' }], // 36px
        h2: ['1.75rem', { lineHeight: '2.25rem', fontWeight: '500', letterSpacing: '-0.01em' }], // 28px
        h3: ['1.25rem', { lineHeight: '1.75rem', fontWeight: '500' }], // 20px
        h4: ['1.125rem', { lineHeight: '1.625rem', fontWeight: '500' }], // 18px
        large: ['1.0625rem', { lineHeight: '1.75rem', fontWeight: '400' }], // 17px
        body: ['0.9375rem', { lineHeight: '1.5rem', fontWeight: '400' }], // 15px
        label: ['0.8125rem', { lineHeight: '1.25rem', fontWeight: '500' }], // 13px
        meta: ['0.75rem', { lineHeight: '1rem', fontWeight: '400' }], // 12px
        button: ['0.9375rem', { lineHeight: '1.5rem', fontWeight: '500' }], // 15px
      },
      borderRadius: {
        tag: '6px',
        control: '10px',
        card: '16px',
        panel: '20px',
      },
      boxShadow: {
        soft: '0 1px 2px rgb(31 27 22 / 0.05)',
        float: '0 8px 24px rgb(31 27 22 / 0.08)',
        'inset-top': 'inset 0 1px 0 rgb(255 255 255 / 0.12)',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        DEFAULT: '150ms',
      },
      maxWidth: {
        site: '75rem', // 1200px
      },
    },
  },
  plugins: [],
};
