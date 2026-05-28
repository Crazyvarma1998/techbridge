import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Poppins', 'sans-serif']
    },
    extend: {
      fontSize: {
        heading: ['20px', { lineHeight: '1.4', fontWeight: '700' }],
        content: ['16px', { lineHeight: '1.6', fontWeight: '500' }]
      },
      colors: {
        navy: '#061127',
        electric: '#3D8BFF',
        sparkle: '#A9C6FF',
        premium: '#0A1733'
      },
      boxShadow: {
        glow: '0 25px 80px rgba(17, 43, 89, 0.18)',
        glass: '0 18px 50px rgba(10, 23, 51, 0.18)'
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top, rgba(61, 139, 255, 0.22), transparent 36%), radial-gradient(circle at 20% 20%, rgba(13, 63, 141, 0.18), transparent 25%), linear-gradient(180deg, #04101D 0%, #08172D 100%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeInUp: 'fadeInUp 0.8s ease forwards'
      }
    }
  },
  plugins: []
};

export default config;
