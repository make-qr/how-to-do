// Builds the 3D part of the knot guides into assets/knots/knot-3d.js: npm install && npm run build
import { defineConfig } from "vite";
export default defineConfig({
  publicDir: false,
  worker: { format: "iife" },
  build: {
    target: "es2022", outDir: "../../assets/knots", emptyOutDir: false, modulePreload: false,
    rollupOptions: {
      input: "src/knot-3d.ts", preserveEntrySignatures: "strict",
      output: { format: "es", entryFileNames: "knot-3d.js", codeSplitting: false }
    }
  }
});
