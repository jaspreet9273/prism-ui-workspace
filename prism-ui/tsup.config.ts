import { defineConfig } from "tsup";

export default defineConfig([
  // Main library bundle
  {
    entry: { index: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    splitting: false,
    external: ["react", "react-dom"],
    outDir: "dist",
    esbuildOptions(options) {
      options.jsx = "automatic";
    },
    onSuccess: "echo '✅ Build complete'",
  },
]);
