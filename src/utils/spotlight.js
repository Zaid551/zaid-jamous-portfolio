// Moves the soft crimson light (.spotlight in index.css) to the cursor position.
export const spotlightMove = (e) => {
	const rect = e.currentTarget.getBoundingClientRect();
	e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
	e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
};
