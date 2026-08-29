/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        camflow: {
          ink: '#03071E',
          bordeaux: '#370617',
          cherry: '#6A040F',
          oxblood: '#9D0208',
          brick: '#D00000',
          ochre: '#DC2F02',
          autumn: '#E85D04',
          darkOrange: '#F48C06',
          orange: '#FAA307',
          amber: '#FFBA08',
        }
      }
    },
  },
  plugins: [],
}
