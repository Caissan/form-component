import { resolve } from "path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [
    vue()
  ],
  resolve: {
    alias: {
      "~": resolve(__dirname, "./src")
    }
  },
  server: {
    port: 4000,
    host: "localhost"
  },
  build: {
    target: "esnext",
    minify: "esbuild",
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: [
            "vue",
            "vue-router",
            "pinia",
            "element-plus"
          ]
        }
      }
    }
  }
});
