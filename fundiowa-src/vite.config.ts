import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the static bundle works under GitHub Pages at /ryan.engstler/fundiowa/
export default defineConfig({
  plugins: [react()],
  base: './',
})
