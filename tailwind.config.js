/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primario: '#1565C0',
        acento: '#FF8F00',
        pendiente: '#E65100',
        preparacion: '#1565C0',
        listo: '#2E7D32',
        entregado: '#616161',
        cancelado: '#C62828',
      }
    },
  },
  plugins: [],
}
