<script>
	import FullscreenButton from '../buttons/FullscreenButton.svelte';
	import MuteButton from '../buttons/MuteButton.svelte';
	import PlayButton from '../buttons/PlayButton.svelte';
	import MediaTime from '../displays/MediaTime.svelte';
	import SettingsMenu from '../menus/SettingsMenu.svelte';
	import TimeSlider from '../sliders/TimeSlider.svelte';

	import '../buttons/Button.css';
	import '../sliders/Slider.css';
</script>

<media-controls class="control-overlays p-2! md:p-5!">
	<media-controls-group>
		<TimeSlider />
	</media-controls-group>
	<media-controls-group>
		<div class="media-controls-buttons-container">
			<PlayButton />
			<MuteButton />
			<MediaTime />
		</div>
		<div class="media-controls-buttons-container">
			<SettingsMenu />
			<FullscreenButton />
		</div>
	</media-controls-group>
</media-controls>

<style>
	:global(media-player[data-hover] media-controls, media-player[data-paused] media-controls) {
		opacity: 1;
	}

	media-controls {
		position: absolute;
		width: 100%;
		bottom: 0;
		opacity: 0;
		transition: opacity 0.2s ease-out;
	}

	media-controls-group {
		width: 100%;
		display: flex;
		justify-content: space-between;
	}

	.media-controls-buttons-container {
		border-radius: 10px;
		background-color: black;
		display: flex;
	}

	:global(media-icon) {
		width: 20px;
	}
</style>
