// Shows one row of tools and keeps swapping one of them for a tool that isn't showing.
const swapTime = 250;

const list = document.querySelector(".tools");
let visible = false;
let lastSpot;

const swap = () => {
	const shown = getComputedStyle(list).gridTemplateColumns.split(" ").length;
	let spot;

	do {
		spot = Math.floor(Math.random() * shown);
	} while (spot === lastSpot);

	lastSpot = spot;

	// The tools past the row are hidden. They wait their turn in order, so every tool gets shown.
	const old = list.children[spot];
	const next = list.children[shown];
	// On a slow device it may still be on its way out.
	if (next.classList.contains("leaving")) return;

	old.replaceWith(next);
	list.append(old);

	// The old tool stays in its spot while the new one wipes over it.
	old.style.gridColumn = `${spot + 1} / ${spot + 2}`;
	old.classList.add("leaving");
	old.addEventListener(
		"animationend",
		() => {
			old.classList.remove("leaving");
			old.style.gridColumn = "";
		},
		{ once: true },
	);
};

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
	new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
	}).observe(list);

	setInterval(() => {
		if (visible) swap();
	}, swapTime);
}
