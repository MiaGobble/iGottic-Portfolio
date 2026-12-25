const holdTime = 150;
const loadTimeout = 2000;
// How long the black fades before the page's own entrance animations start, so they can be seen.
const pageDelay = 250;
const move = { duration: 650, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" };

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

const loadImages = (intro) =>
	Promise.allSettled(
		[...intro.querySelectorAll(".settled image")].map((element) => {
			const image = new Image();
			image.src = element.href.baseVal;
			return image.decode();
		}),
	);

// Shrinks the intro's logo onto the one in the header, while the black fades out.
const shrinkIntoHeader = async (intro, drawing, logo) => {
	const rough = drawing.querySelector(".rough");
	const settled = drawing.querySelector(".settled");

	// The other one keeps moving. Redrawing both would make the animation stutter.
	rough.pauseAnimations();

	const from = drawing.getBoundingClientRect();
	const to = logo.getBoundingClientRect();
	const transform = `translate(${to.x - from.x}px, ${to.y - from.y}px) scale(${to.width / from.width})`;

	await Promise.allSettled([
		drawing.animate({ transform }, move).finished,
		// The header's version fades in over the rough one first, so it never looks see-through.
		settled.animate({ opacity: [0, 1, 1] }, move).finished,
		rough.animate({ opacity: [1, 1, 0] }, move).finished,
		intro.animate({ backgroundColor: "transparent" }, move).finished,
	]);

	logo.style.visibility = "";
	intro.remove();
};

// Resolves once the page behind the intro starts to show.
export const playIntro = async () => {
	const intro = document.querySelector(".intro");
	const drawing = intro.querySelector(".logo");
	const logo = document.querySelector("header .logo");

	// Links to a section skip the intro. The browser's own jump is unreliable while the intro is still there.
	const section = document.getElementById(location.hash.slice(1));

	if (section) {
		intro.remove();
		section.scrollIntoView({ behavior: "instant" });
		return;
	}

	// Hidden by its styles, or the browser restored an earlier scroll position.
	if (getComputedStyle(intro).display === "none" || window.scrollY > 0) {
		intro.remove();
		return;
	}

	await Promise.race([loadImages(intro), wait(loadTimeout)]);
	intro.classList.add("playing");
	// Settled rather than all, so an interrupted animation can't leave the page hidden.
	await Promise.allSettled(intro.getAnimations({ subtree: true }).map((animation) => animation.finished));
	await wait(holdTime);

	// The intro's logo stands in for the header's until it lands on it.
	logo.removeAttribute("data-reveal");
	// Zooming in would move the spot it lands on.
	logo.closest("header").removeAttribute("data-reveal");
	logo.style.visibility = "hidden";
	shrinkIntoHeader(intro, drawing, logo);
	await wait(pageDelay);
};
