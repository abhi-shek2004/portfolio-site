import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        brand: {
          primary: 'hsl(239, 84%, 67%)',
          violet:  'hsl(258, 90%, 66%)',
          cyan:    'hsl(188, 85%, 60%)',
          emerald: 'hsl(160, 84%, 50%)',
          rose:    'hsl(350, 89%, 60%)',
        },
        dark: {
          base:     'hsl(222, 47%, 5%)',
          surface:  'hsl(222, 47%, 8%)',
          elevated: 'hsl(222, 47%, 11%)',
          card:     'hsl(222, 30%, 12%)',
        },
      },
      backgroundImage: {
        'gradient-hero':  'linear-gradient(135deg, #020817 0%, #0d1117 40%, #0f0c29 100%)',
        'gradient-card':  'linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 100%)',
        'gradient-brand': 'linear-gradient(135deg, hsl(239,84%,67%), hsl(258,90%,66%), hsl(188,85%,60%))',
      },
      boxShadow: {
        'glow-primary': '0 0 60px hsla(239, 84%, 67%, 0.15)',
        'glow-violet':  '0 0 60px hsla(258, 90%, 66%, 0.15)',
        'glow-cyan':    '0 0 60px hsla(188, 85%, 60%, 0.10)',
        'card-hover':   '0 24px 60px rgba(0,0,0,0.5), 0 0 60px hsla(239, 84%, 67%, 0.15)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease forwards',
        'float':      'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow':  'spin 20s linear infinite',
        'gradient':   'gradientShift 4s ease infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(99,102,241,0.2)' },
          '50%':      { boxShadow: '0 0 40px rgba(99,102,241,0.5)' },
        },
        gradientShift: {
          '0%':   { backgroundPosition: '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}

export default config
