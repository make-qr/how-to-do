// Builds the 3D part of /guide/how-to-tie-a-scarf/ into one file: npm install && npm run build
import { defineConfig } from "vite";
export default defineConfig({
  publicDir: false,
  worker: { format: "iife" },
  build: {
    target: "es2022", outDir: "../../guide/how-to-tie-a-scarf", emptyOutDir: false, modulePreload: false,
    rollupOptions: {
      input: "src/scarf-3d.ts", preserveEntrySignatures: "strict",
      output: { format: "es", entryFileNames: "scarf-3d.js", codeSplitting: false }
    }
  }
});
