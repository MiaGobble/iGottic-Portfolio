const loadTimeout = 20000;

const music = document.querySelector(".music");
const find = (selector) => music.querySelector(selector);
const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

const cover = find(".cover");
const seek = find(".seek");
const playButton = find(".play");
const volume = find(".volume");
const elapsed = find(".elapsed");
const rough = find(".rough");

let widget;
let songs = [];
let current = 0;

const formatTime = (milliseconds) => {
	const seconds = Math.floor(milliseconds / 1000);
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
};

const artwork = (song, size) => (song.artwork_url ?? song.user.avatar_url).replace("-large", `-t${size}x${size}`);

const setSlider = (slider, value) => {
	slider.value = value;
	slider.style.setProperty("--value", value);
};

const showProgress = (fraction) => {
	setSlider(seek, fraction);
	elapsed.textContent = formatTime(fraction * songs[current].duration);
	seek.setAttribute("aria-valuetext", elapsed.textContent);
};

const showPlaying = (playing) => {
	music.classList.toggle("playing", playing);
	playButton.setAttribute("aria-label", playing ? "Pause" : "Play");

	if (playing && !matchMedia("(prefers-reduced-motion: reduce)").matches) rough.unpauseAnimations();
	else rough.pauseAnimations();
};

const showSong = (index) => {
	current = index;
	const song = songs[index];

	cover.src = artwork(song, 500);
	find(".title").textContent = song.title;
	find(".genre").textContent = song.genre;
	find(".source").href = song.permalink_url;
	find(".length").textContent = formatTime(song.duration);
	music.querySelectorAll(".songs button").forEach((button, position) => {
		button.setAttribute("aria-current", position === index);
	});

	showProgress(0);
};

const setVolume = (value) => {
	setSlider(volume, value);
	widget.setVolume(value * 100);
};

const playSong = (index) => {
	const wrapped = (index + songs.length) % songs.length;
	showSong(wrapped);
	widget.skip(wrapped);
	// SoundCloud would otherwise resume a song where it was left.
	widget.seekTo(0);
	widget.play();
};

const loadWidget = async () => {
	await new Promise((resolve, reject) => {
		const script = document.createElement("script");
		script.src = "https://w.soundcloud.com/player/api.js";
		script.onload = resolve;
		script.onerror = reject;
		document.head.append(script);
	});

	widget = window.SC.Widget(find("iframe"));
	await new Promise((resolve) => widget.bind(window.SC.Widget.Events.READY, resolve));
};

// SoundCloud sends the first few songs right away and fills in the rest shortly after.
const loadSongs = async () => {
	while (true) {
		const sounds = await new Promise((resolve) => widget.getSounds(resolve));
		if (sounds.length > 0 && sounds.every((sound) => sound.title)) return sounds;
		await wait(250);
	}
};

const listSongs = () => {
	const template = find("template");

	songs.forEach((song, index) => {
		const item = template.content.cloneNode(true);
		item.querySelector("img").src = artwork(song, 300);
		item.querySelector(".name").textContent = song.title;
		item.querySelector(".duration").textContent = formatTime(song.duration);
		item.querySelector("button").addEventListener("click", () => playSong(index));
		find(".songs").append(item);
	});
};

const connectControls = () => {
	const { PLAY, PAUSE, FINISH, PLAY_PROGRESS } = window.SC.Widget.Events;

	playButton.addEventListener("click", () => widget.toggle());
	find(".previous").addEventListener("click", () => playSong(current - 1));
	find(".next").addEventListener("click", () => playSong(current + 1));
	volume.addEventListener("input", () => setVolume(Number(volume.value)));
	setVolume(Number(volume.value));
	showPlaying(false);

	seek.addEventListener("input", () => {
		const fraction = Number(seek.value);
		showProgress(fraction);
		widget.seekTo(fraction * songs[current].duration);
	});

	widget.bind(PLAY, () => {
		showPlaying(true);
		// SoundCloud moves on to the next song by itself.
		widget.getCurrentSoundIndex((index) => {
			if (index !== current) showSong(index);
		});
	});

	for (const event of [PAUSE, FINISH]) widget.bind(event, () => showPlaying(false));

	widget.bind(PLAY_PROGRESS, ({ soundId, relativePosition }) => {
		// Late updates from the previous song would make the position jump.
		if (soundId === songs[current].id) showProgress(relativePosition);
	});
};

// The songs push the sections below them down. Someone who followed a link to one of those should stay on it.
const keepSection = (change) => {
	const section = document.getElementById(location.hash.slice(1));
	const top = section?.getBoundingClientRect().top;
	change();

	if (top >= 0 && top < window.innerHeight / 2) section.scrollIntoView({ behavior: "instant" });
};

const load = async () => {
	await loadWidget();
	songs = await loadSongs();
	keepSection(() => {
		listSongs();
		find(".player").hidden = false;
		find(".status").hidden = true;
	});
	showSong(0);
	connectControls();
};

const fail = () => {
	if (songs.length > 0) return;
	find(".status").firstChild.textContent = "The songs couldn't load here. Listen to them on ";
	find(".status").lastChild.textContent = ".";
};

load().catch(fail);
setTimeout(fail, loadTimeout);
