import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cockpit: {
          navy: 'rgb(var(--aot-navy-rgb) / <alpha-value>)',
          deep: 'rgb(var(--aot-navy-deep-rgb) / <alpha-value>)',
          obsidian: 'rgb(var(--aot-obsidian-rgb) / <alpha-value>)',
          slate: 'rgb(var(--aot-slate-rgb) / <alpha-value>)',
        },
        aviation: {
          gold: 'rgb(var(--aot-gold-rgb) / <alpha-value>)',
          'gold-bright': 'rgb(var(--aot-gold-bright-rgb) / <alpha-value>)',
          'gold-deep': 'rgb(var(--aot-gold-deep-rgb) / <alpha-value>)',
          cyan: 'rgb(var(--aot-cyan-rgb) / <alpha-value>)',
          sky: 'rgb(var(--aot-sky-deep-rgb) / <alpha-value>)',
          royal: 'rgb(var(--aot-royal-rgb) / <alpha-value>)',
          emerald: 'rgb(var(--aot-emerald-rgb) / <alpha-value>)',
          'emerald-deep': 'rgb(var(--aot-emerald-deep-rgb) / <alpha-value>)',
          amber: 'rgb(var(--aot-amber-rgb) / <alpha-value>)',
          cloud: 'rgb(var(--aot-surface-soft-rgb) / <alpha-value>)',
          muted: 'rgb(var(--aot-muted-rgb) / <alpha-value>)',
        },
        hero: {
          pill: 'var(--aot-hero-pill-bg)',
          star: 'var(--aot-star-fill)',
        },
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      backgroundImage: {
        'cockpit-radial':
          'radial-gradient(circle at 50% 0%, rgb(var(--aot-cyan-rgb) / 0.16) 0%, rgb(var(--aot-navy-rgb) / 1) 70%)',
        'gold-cta':
          'linear-gradient(90deg, rgb(var(--aot-gold-rgb)) 0%, rgb(var(--aot-gold-bright-rgb)) 50%, rgb(var(--aot-gold-deep-rgb)) 100%)',
      },
      boxShadow: {
        glass: '0 25px 50px -12px rgb(var(--aot-obsidian-rgb) / 0.7)',
        'cyan-glow': '0 0 30px rgb(var(--aot-cyan-rgb) / 0.2)',
        'gold-glow': '0 10px 25px rgb(var(--aot-gold-rgb) / 0.28)',
      },
    },
  },
  plugins: [],
}

export default config
