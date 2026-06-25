import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuração do Vite: habilita o plugin oficial do React
export default defineConfig({
  plugins: [react()],
})
