import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        macosBlue: '#007AFF',
        macosGray: '#1C1C1E',
        macosTint: '#0A84FF'
      },
      boxShadow: {
        window: '0 20px 45px rgba(0, 0, 0, 0.35)',
        dock: '0 12px 30px rgba(0, 0, 0, 0.4)'
      },
      backdropBlur: {
        xxl: '40px'
      },
      screens: {
        'xs': '480px'
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
      }
    }
  },
  plugins: []
};

export default config;
