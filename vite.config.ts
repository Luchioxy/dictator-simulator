import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/dictator-simulator/',  // GitHub Pages 路径
  server: {
    host: '0.0.0.0', // 允许手机访问
    port: 3000,
  },
})
