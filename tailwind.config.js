/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // TODO: substitua pelas cores da marca do projeto
        brand: {
          primary: '#000000',   // cor principal (ex: verde, azul da clínica)
          secondary: '#ffffff', // cor secundária
          accent: '#cccccc',    // cor de destaque (botões, links)
          dark: '#111111',      // fundo escuro
          light: '#f9f9f9',     // fundo claro
        },
      },
      fontFamily: {
        // TODO: atualize com as fontes do projeto (ver _app.tsx)
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
