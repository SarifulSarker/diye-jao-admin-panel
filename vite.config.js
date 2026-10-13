import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: "/admin/",
    resolve: {
      alias: {
        "@": "/src",
      },
    },
    plugins: [react()],
    envDir: "./configs",
  };
});
