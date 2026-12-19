import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/exam_react_2/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
