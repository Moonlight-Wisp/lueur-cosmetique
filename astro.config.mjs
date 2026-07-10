import { defineConfig } from "astro/config";

// Site statique — aucune base de données, hébergement gratuit.
// Remplacer `site` par le domaine réel au déploiement (utile pour le sitemap et l'OG).
export default defineConfig({
  site: "https://lueur-cosmetique.vercel.app",
});
