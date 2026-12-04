import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import siteSeo from "./config/siteSeo.js";

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), "SITE_URL");

  return {
    plugins: [react(), tailwindcss(), siteSeo(SITE_URL)],
  };
});
