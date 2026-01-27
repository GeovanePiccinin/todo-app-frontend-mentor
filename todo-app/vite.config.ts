/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // Import the plugin

// https://vitejs.dev
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Add the plugin here
  ],
  test: {
    // Enables global imports like describe, it, expect
    globals: true,
    // Simulates a browser environment
    environment: "jsdom",
    // Path to setup file (for extending expect, etc.)
    setupFiles: ["./src/tests/setup.ts"],
  },
});
