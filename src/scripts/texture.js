// Scrolls the background texture slower than the page, or at the same speed with reduced motion on.
const speed = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.5;
const texture = document.querySelector(".texture");
let tileHeight;

const move = () => {
	texture.style.transform = `translateY(${-(Math.max(window.scrollY, 0) * speed) % tileHeight}px)`;
};

const measure = () => {
	// The same minimum width as in styles.css.
	const minWidth = 75 * parseFloat(getComputedStyle(document.documentElement).fontSize);
	tileHeight = Math.max(texture.clientWidth, minWidth) * texture.dataset.ratio;
	move();
};

window.addEventListener("scroll", move, { passive: true });
window.addEventListener("resize", measure);
measure();
