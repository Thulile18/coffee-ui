import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // If deploying to GitHub Pages at https://<username>.github.io/<repo-name>/,
  // uncomment the line below and replace <repo-name> with your actual repo name.
  // If deploying to a custom domain or the root of <username>.github.io, leave this commented out.
  // base: '/<repo-name>/',
})
