<media-fullscreen-button class="media-button">
	<media-icon type="fullscreen" class="fs-enter-icon"></media-icon>
	<media-icon type="fullscreen-exit" class="fs-exit-icon"></media-icon>
</media-fullscreen-button>

<style>
	:global(
		.media-button[data-active] .fs-enter-icon,
		.media-button:not([data-active]) .fs-exit-icon
	) {
		display: none;
	}

	.media-button:not([data-supported]) {
		display: none;
	}
</style>
