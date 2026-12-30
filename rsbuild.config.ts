import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginTailwindcss } from "@rsbuild/plugin-tailwindcss";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  theme: {
    server: {
      host: true, // or true
    },
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [pluginReact(), pluginTailwindcss()],
  output: {
    assetPrefix: "/alvinseptiano.github.io/",
  },
  html: {
    title: "Alvin Septiano",
    favicon: "./public/favicon.png",
  },
});
