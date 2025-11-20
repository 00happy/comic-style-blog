/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        comic: {
          red: '#FF3B30',
          blue: '#007AFF',
          yellow: '#FFCC00',
          black: '#000000',
          white: '#FFFFFF',
          pink: '#FF2D55',
          purple: '#AF52DE',
          green: '#34C759',
          orange: '#FF9500',
        },
      },
      fontFamily: {
        comic: ['"Bangers"', 'cursive'],
        body: ['"Comic Neue"', 'cursive'],
      },
      animation: {
        'bounce-in': 'bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'shake': 'shake 0.5s cubic-bezier(.36,.07,.19,.97)',
        'pop': 'pop 0.3s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'glitch': 'glitch 0.3s ease-in-out',
      },
      keyframes: {
        bounceIn: {
          '0%': { transform: 'scale(0.3) translateY(50px) rotate(-5deg)', opacity: '0' },
          '50%': { transform: 'scale(1.05) translateY(-10px) rotate(2deg)' },
          '70%': { transform: 'scale(0.95) translateY(5px) rotate(-1deg)' },
          '100%': { transform: 'scale(1) translateY(0) rotate(0)', opacity: '1' },
        },
        shake: {
          '10%, 90%': { transform: 'translate3d(-1px, 0, 0)' },
          '20%, 80%': { transform: 'translate3d(2px, 0, 0)' },
          '30%, 50%, 70%': { transform: 'translate3d(-4px, 0, 0)' },
          '40%, 60%': { transform: 'translate3d(4px, 0, 0)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
      },
      boxShadow: {
        'comic': '4px 4px 0px 0px rgba(0,0,0,1)',
        'comic-hover': '6px 6px 0px 0px rgba(0,0,0,1)',
        'comic-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      },
    },
  },
  plugins: [],
}

