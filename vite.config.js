import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Deux pages statiques : l'accueil (index.html) et la politique de confidentialité (privacy.html),
// pour que …/privacy.html reste une adresse stable à donner à Google Play et à l'App Store.
export default defineConfig({
  plugins: [react()],
  // chemins relatifs : le site fonctionne aussi bien sur un domaine que dans un sous-dossier (utilisateur.github.io/depot/)
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
      },
    },
  },
});
