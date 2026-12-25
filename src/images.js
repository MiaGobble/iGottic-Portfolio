import meta from "./assets/clients/meta.png";
import makeship from "./assets/clients/makeship.png";
import crocs from "./assets/clients/crocs.png";
import operaGx from "./assets/clients/opera-gx.png";
import roblox from "./assets/clients/roblox.png";

const toolFiles = import.meta.glob("./assets/tools/*.png", { eager: true, import: "default" });
const galleryFiles = import.meta.glob("./assets/gallery/*", { eager: true, import: "default" });

const tool = (name, file, width) => {
	const image = toolFiles[`./assets/tools/${file}.png`];
	// Icons are exported at twice the size they are shown at.
	return { name, image, width: width ?? Math.floor(image.width / 2) };
};

const artwork = (name, file) => ({ name, image: galleryFiles[`./assets/gallery/${file}`] });

export const clients = [
	{ name: "Meta", image: meta },
	{ name: "Makeship", image: makeship },
	{ name: "Crocs", image: crocs },
	{ name: "Opera GX", image: operaGx },
	{ name: "Roblox", image: roblox },
];

export const tools = [
	tool("Confluence", "confluence"),
	tool("Jira", "jira"),
	tool("Powerpoint", "powerpoint"),
	tool("Excel", "excel"),
	tool("Word", "word"),
	tool("Trello", "trello"),
	tool("Notion", "notion"),
	tool("Roblox Studio", "roblox-studio"),
	tool("Figma", "figma"),
	tool("Rojo", "rojo"),
	tool("Wally", "wally"),
	tool("Visual Studio Code", "visual-studio-code"),
	tool("FL Studio", "fl-studio"),
	tool("Blender", "blender"),
	tool("GIMP", "gimp"),
	tool("Affinity", "affinity"),
	tool("Git + GitHub", "git-github"),
	tool("Davinci Resolve", "davinci-resolve"),
	tool("Pesde", "pesde", 110),
	tool("Discord", "discord"),
];

export const gallery = [
	artwork("G monogram logo in four colors", "g-logo.png"),
	artwork("Adrenaline logo", "adrenaline.jpg"),
	artwork("Manifest logo and palette", "manifest.jpg"),
	artwork("Color picker component in UI Labs", "color-picker.gif"),
	artwork("Slap Battles VIP club shop", "slap-battles-vip.jpg"),
	artwork("Swift Hightail logo", "swift-hightail.png"),
	artwork("Disaster Masters logo variants and palette", "disaster-masters.jpg"),
	artwork("Bombline logo", "bombline.jpg"),
	artwork("AU monogram logo", "au-monogram.jpg"),
	artwork("Line monogram logo in white and green", "pl-monogram.jpg"),
	artwork("Zintenka logo variants", "zintenka.png"),
	artwork("Event HUD with shop, powerups, and notification", "event-hud.jpg"),
	artwork("Caliber logo and key art", "caliber.jpg"),
	artwork("Drop Dead logo", "drop-dead.jpg"),
	artwork("Island game HUD", "island-hud.jpg"),
	artwork("Deep Depths logo", "deep-depths.jpg"),
];
