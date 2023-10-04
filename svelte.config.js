import adapter from "@sveltejs/adapter-static"
import { vitePreprocess } from "@sveltejs/kit/vite"
import { mdsvex } from "mdsvex"
import path from "path"

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: [".svelte", ".md", ".svx"],
  preprocess: [
    mdsvex({
      extensions: [".md", ".svx"],
    }),
    vitePreprocess(),
  ],
  kit: {
    paths: { base: '/ResearchNextDoor' },
    adapter: adapter({
      fallback: "index.html",
      pages: "docs",
      assets: "docs",
    }),
    // fallback: "index.html",
    // precompress: true,
    // strict: true,
    alias: {
      "$content": path.resolve("./src/content"),
    },
    paths: {
      base: process.env.NODE_ENV === 'production' ? '/ResearchNextDoor' : '',
    }
  },
}

export default config
