import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// GitHub Pages has no SPA routing: a direct visit to e.g. /Portfolio/Vines would 404.
// Serving a copy of index.html as 404.html lets React Router handle those URLs.
function githubPagesSpaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Hosted at the root of tplemur.com (see public/CNAME), so asset URLs are absolute.
  base: '/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    githubPagesSpaFallback(),
  ],
})
