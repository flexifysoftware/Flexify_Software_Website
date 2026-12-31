import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Lets you write `import Button from '@/components/ui/Button'`
      // instead of long relative paths like '../../components/ui/Button'.
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // Lets a friend open the site through a temporary Cloudflare share link
    // (see README → "Show the site to a friend"). Vite blocks unknown addresses otherwise.
    // Using another tunnel such as ngrok? Add its domain here too, e.g. '.ngrok-free.app'.
    // `npm run preview` uses the same list.
    allowedHosts: ['.trycloudflare.com'],
  },
  build: {
    // three.js is large, but it is split into its own file and only
    // downloads on pages that show a 3D scene.
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [{ name: 'three', test: /node_modules[\\/](three|@react-three)/ }],
        },
      },
    },
  },
})
