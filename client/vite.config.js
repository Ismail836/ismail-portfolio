import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.resolve(__dirname, '../dist');
const projectsDataPath = path.join(rootDir, 'data', 'projects.json');

/**
 * Keeps data/projects.json available as a static asset and generates GitHub Pages
 * fallback files (404.html for SPA routes and .nojekyll) in the build output.
 */
function ghPagesStaticPlugin() {
  let isBuild = false;
  return {
    name: 'gh-pages-static-support',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use('/projects.json', (_req, res, next) => {
        if (!fs.existsSync(projectsDataPath)) return next();
        res.setHeader('Content-Type', 'application/json');
        fs.createReadStream(projectsDataPath).pipe(res);
      });
    },
    closeBundle() {
      if (!isBuild || !fs.existsSync(outDir)) return;

      if (fs.existsSync(projectsDataPath)) {
        fs.copyFileSync(projectsDataPath, path.join(outDir, 'projects.json'));
      }

      const indexHtml = path.join(outDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, path.join(outDir, '404.html'));
      }

      fs.writeFileSync(path.join(outDir, '.nojekyll'), '');
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), ghPagesStaticPlugin()],
  root: __dirname,
  publicDir: path.join(__dirname, 'public'),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  build: {
    outDir,
    emptyOutDir: true,
  },
});
