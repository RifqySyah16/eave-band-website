import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '8eb4-2402-8780-1050-4204-5897-e06-72e6-693d.ngrok-free.app'
    ]
  }
})
