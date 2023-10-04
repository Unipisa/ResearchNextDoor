import adapter from "@sveltejs/adapter-static"
import { vitePreprocess } from "@sveltejs/kit/vite"
import { mdsvex } from "mdsvex"
import path from "path"

const config = {
  extensions: [".svelte", ".md", ".svx"],
  preprocess: [
    mdsvex({
      extensions: [".md", ".svx"],
    }),
    vitePreprocess(),
  ],
  kit: {
    paths: {base: '/ResearchNextDoor'},
    adapter: adapter({
      pages: "docs",
      assets: "docs",
      fallback: "index.html",
      precompress: true,
      strict: true,
    }),
    alias: {
      "$content": path.resolve("./src/content"),
    },
  },
}

export default config
