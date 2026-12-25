import { playIntro } from "./intro.js";

// Plays the animation named in data-reveal (see reveal.css) the first time an element scrolls into view.
const observer = new IntersectionObserver((entries) => {
	for (const { isIntersecting, target } of entries) {
		if (!isIntersecting) continue;

		target.classList.add("revealed");
		observer.unobserve(target);
	}
});

await playIntro();

for (const element of document.querySelectorAll("[data-reveal]")) observer.observe(element);
