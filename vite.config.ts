import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Routes statiques sans paramètre, en plus des pages de services lues dans
 * `src/data/services.ts`. Chaque route reçoit une copie de `index.html` pour
 * que GitHub Pages réponde 200 sur les liens profonds (le rendu reste assuré
 * par React côté navigateur). `404.html` sert de repli pour les URL inconnues.
 */
const STATIC_ROUTES = [
  "contact",
  "mentions-legales",
  "confidentialite",
  "cgps",
  "conditions-de-prestation",
  "ressources",
  "ressources/outils",
  "ressources/outils/essentiels-en-ligne",
  "ressources/outils/fondations-libres",
  "ressources/outils/boite-a-outils",
  "ressources/guides-liens",
  "ressources/guides",
  "ressources/liens",
  "ressources/guides/anydesk",
  "ressources/anydesk",
  "ressources/liens/securite-informatique",
];

function readServiceSlugs(): string[] {
  const source = fs.readFileSync(
    path.resolve(__dirname, "src/data/services.ts"),
    "utf8"
  );
  return [...source.matchAll(/\bslug:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function spaRoutes(): Plugin {
  let outDir = path.resolve(__dirname, "dist");

  return {
    name: "singularity-spa-routes",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const html = fs.readFileSync(indexPath);
      const serviceRoutes = readServiceSlugs().map((slug) => `services/${slug}`);
      const routes = [...new Set([...serviceRoutes, ...STATIC_ROUTES])];

      for (const route of routes) {
        const routeDir = path.join(outDir, route);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, "index.html"), html);
      }

      fs.copyFileSync(indexPath, path.join(outDir, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), spaRoutes()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
