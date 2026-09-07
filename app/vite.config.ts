import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      output: {
        // three em um chunk proprio: muda pouco, entao fica em cache do visitante
        manualChunks: { three: ['three'] },
      },
    },
  },
})
