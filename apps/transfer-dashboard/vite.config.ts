import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@app-factory/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@app-factory/utils": path.resolve(__dirname, "../../packages/utils/src")
    }
  }
});
