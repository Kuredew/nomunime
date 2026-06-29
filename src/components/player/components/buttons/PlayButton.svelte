<!-- PLAY BUTTON -->
<media-play-button class="media-button">
	<media-icon type="play" class="play-icon"></media-icon>
	<media-icon type="pause" class="pause-icon"></media-icon>
</media-play-button>

<style>
	:global(.media-button[data-paused] .pause-icon, .media-button:not([data-paused]) .play-icon) {
		display: none;
	}

	:global(.media-button[data-paused]) {
		background-color: white;
	}
	:global(.media-button[data-paused] .play-icon) {
		color: black;
	}
</style>
