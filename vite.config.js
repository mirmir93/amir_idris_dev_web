// Configuration de Vite (le bundler qui compile et sert l'application)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Active le plugin React pour que Vite comprenne le JSX et le HMR (Hot Module Replacement)
  plugins: [react()],
})