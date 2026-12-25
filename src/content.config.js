import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One markdown file per entry. The body is the description, and lower orders are listed first.
const entries = (folder, details) =>
	defineCollection({
		loader: glob({ pattern: "*.md", base: `./src/content/${folder}` }),
		schema: ({ image }) =>
			z
				.object({
					title: z.string(),
					order: z.number(),
					// YouTube video ID. Without one, images are shown, and more than one becomes a slideshow.
					video: z.string().optional(),
					images: z.array(image()).default([]),
					link: z.url().optional(),
					...details,
				})
				.refine((entry) => entry.video || entry.images.length > 0, "Add a video or at least one image"),
	});

export const collections = {
	games: entries("games", {
		creator: z.string(),
		peakCcu: z.string(),
		timeline: z.string(),
		contributions: z.string(),
	}),
	projects: entries("projects", {
		type: z.string(),
		year: z.number(),
	}),
};
