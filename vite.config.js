import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),       // This makes Vite understand React/JSX
    tailwindcss(), // This makes Tailwind CSS work
  ],
})

