// Clicking outside a dialog's content closes it. Escape already does.
for (const dialog of document.querySelectorAll("dialog")) {
	dialog.addEventListener("click", (event) => {
		if (event.target === dialog) dialog.close();
	});
}
