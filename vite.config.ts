import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The docs app lives in /docs and imports the system straight from /src.
export default defineConfig({
  root: "docs",
  plugins: [react(), tailwindcss()],
  build: { outDir: "../docs-dist", emptyOutDir: true },
});
