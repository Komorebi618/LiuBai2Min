/** @type {import('tailwindcss').Config} */
// 设计 token 来源：DESIGN.md（Zenith Void · Midnight Lavender）
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#141317',
          dim: '#141317',
          bright: '#3a383d',
          variant: '#363438'
        },
        'surface-c': {
          lowest: '#0f0e11',
          low: '#1c1b1f',
          DEFAULT: '#211f23',
          high: '#2b292d',
          highest: '#363438'
        },
        'on-surface': {
          DEFAULT: '#e6e1e7',
          variant: '#cac4d0'
        },
        outline: {
          DEFAULT: '#948f9a',
          variant: '#49454f'
        },
        primary: {
          DEFAULT: '#e8ddff',
          on: '#36265e',
          container: '#cfbcff',
          'on-container': '#594983'
        },
        secondary: {
          DEFAULT: '#cdc0e9',
          on: '#342b4c',
          container: '#4b4163',
          'on-container': '#bbafd7'
        },
        tertiary: {
          DEFAULT: '#ffdf8f',
          on: '#3e2e00',
          container: '#e6c264',
          'on-container': '#664f00'
        },
        error: {
          DEFAULT: '#ffb4ab',
          on: '#690005',
          container: '#93000a',
          'on-container': '#ffdad6'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'PingFang SC', 'Microsoft YaHei', 'sans-serif']
      },
      fontSize: {
        'h1-display': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '300' }],
        'h2-elegant': ['24px', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '400' }],
        'body-lg': ['17px', { lineHeight: '1.7', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-caps': ['12px', { lineHeight: '1.0', letterSpacing: '0.1em', fontWeight: '500' }]
      },
      borderRadius: {
        sm: '0.5rem',
        DEFAULT: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem'
      },
      spacing: {
        'stack-sm': '8px',
        'stack-md': '16px',
        'stack-lg': '32px',
        gutter: '16px',
        'safe-margin': '24px',
        'section-gap': '48px'
      },
      backdropBlur: {
        glass: '16px',
        'glass-xl': '24px'
      }
    }
  },
  plugins: []
}
