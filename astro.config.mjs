import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://igottic.com",
	redirects: {
		"/resume": "https://resume.igottic.com",
		"/roblox": "https://www.roblox.com/users/66342641/profile",
		"/github": "https://github.com/MiaGobble",
	},
	// Keep quotes and dots as typed, so markdown entries match the text in the components.
	markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
});
