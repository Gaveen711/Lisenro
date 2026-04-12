import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import handlebars from 'vite-plugin-handlebars';

export default defineConfig({
  // Expose these environment variables to the browser so Vercel's Supabase Integration vars work natively
  envPrefix: ['VITE_', 'SUPABASE_', 'NEXT_PUBLIC_'],
  plugins: [
    handlebars({
      partialDirectory: resolve(__dirname, 'src/partials'),
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin.html')
      }
    }
  }
});
