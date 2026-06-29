<media-mute-button class="media-button">
	<media-icon type="mute" class="mute-icon"></media-icon>
	<media-icon type="volume-low" class="volume-low-icon"></media-icon>
	<media-icon type="volume-high" class="volume-high-icon"></media-icon>
</media-mute-button>

<style>
	.media-button:not([data-muted]) .mute-icon,
	.media-button:not([data-state='low']) .volume-low-icon,
	.media-button:not([data-state='high']) .volume-high-icon {
		display: none;
	}

	.media-button {
		background-color: black !important;
		color: white !important;
	}
</style>
