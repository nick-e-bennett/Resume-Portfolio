import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Supports both:
  // - User site: https://<username>.github.io/  (base '/')
  // - Project site: https://<username>.github.io/<repo>/ (base '/<repo>/')
  // Set VITE_BASE in GitHub Actions (or locally) for project-site deployments.
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
})
