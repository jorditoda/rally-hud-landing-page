import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Keep the spaces between inline elements, as Astro 4 did.
  compressHTML: true,
  // Necesario para que Astro.url resuelva al dominio real en las etiquetas
  // Open Graph / Twitter y para generar el sitemap. Debe coincidir con CNAME.
  // ROADMAP.md -> E0.1
  site: "https://rallyhud.yapplic.com",
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
        },
      },
    },
  },
  // /app es una pagina de redireccion marcada como noindex: fuera del sitemap.
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.endsWith("/app/"),
      // English at the root, Spanish under /es/: adds hreflang to the sitemap.
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } },
    }),
  ],
});
