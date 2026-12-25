import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://igottic.com",
	// Keep quotes and dots as typed, so markdown entries match the text in the components.
	markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
});
