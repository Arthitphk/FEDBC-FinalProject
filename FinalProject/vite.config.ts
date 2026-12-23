import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mockApi } from './mock/api'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mockApi],
})
