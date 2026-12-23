import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  // No fallback to index.html: a wrong URL gives 404, as on GitHub Pages.
  appType: "mpa",
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "about.html",
        "tech-stack.html",
        "work-experience.html",
        "side-projects.html",
        "socials.html",
      ],
    },
  },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
});
