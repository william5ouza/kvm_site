// Tailwind theme (brand colours + fonts). Loaded after the Tailwind CDN script.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        kvm: {
          black: '#0A0A0A',
          dark: '#121212',
          card: '#1A1A1A',
          yellow: '#FFC700',
          yellowHover: '#E5B200',
          orange: '#F97316',
          orangeHover: '#EA580C',
          light: '#F8F9FA',
        }
      }
    }
  }
}
