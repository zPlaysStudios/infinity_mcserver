const clickSound = new Audio("music/minecraft_click.mp3");

function playClick(event, link) {
	event.preventDefault();

	clickSound.currentTime = 0;
	clickSound.play();

	setTimeout(() => {
		window.location.href = link;
	}, 150);
	return false;
}