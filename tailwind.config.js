/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // Bold geometric font for the logo/headings
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Clean, professional font for body copy, nav links, buttons
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          900: '#0b1120',
          800: '#0e2a2c',
          700: '#134e4a',
        },
        accent: {
          emerald: '#10b981',
          teal: '#14b8a6',
          sky: '#0ea5e9',
        },
      },
      backgroundImage: {
        // Deep, professional navbar base (slate -> dark teal -> deep blue)
        'navbar-gradient': 'linear-gradient(135deg, #0b1120 0%, #0f2e2e 55%, #164e63 100%)',
        // Greenish-blue accent used sparingly for the logo mark, CTA button, active underline
        'accent-gradient': 'linear-gradient(90deg, #10b981 0%, #14b8a6 50%, #0ea5e9 100%)',
      },
      boxShadow: {
        'accent-glow': '0 4px 20px rgba(20, 184, 166, 0.45)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.6) rotate(-8deg)' },
          '60%': { opacity: '1', transform: 'scale(1.08) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(0deg)' },
        },
        ringFill: {
          '0%': { strokeDashoffset: '106.8' },
          '100%': { strokeDashoffset: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.5s ease-out both',
        'pop-in': 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        'ring-fill': 'ringFill 4s linear forwards',
        'fade-in': 'fadeIn 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
