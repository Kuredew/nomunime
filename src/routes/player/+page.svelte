<script lang="ts">
	import ContainerBody from '$/components/container/ContainerBody.svelte';
	import Player2 from '$/components/player/Player2.svelte';

	let srcs = [
		{
			src: 'https://files.vidstack.io/sprite-fight/720p.mp4',
			type: 'video/mp4',
			height: 720,
			width: 1280
		},
		{
			src: 'https://files.vidstack.io/sprite-fight/1080p.mp4',
			type: 'video/mp4',
			height: 1080,
			width: 1920
		},
		{
			src: 'https://files.vidstack.io/sprite-fight/480p.mp4',
			type: 'video/mp4',
			height: 480,
			width: 360
		}
	];
</script>

<ContainerBody>
	<Player2 src={srcs} />
	<!-- <Player></Player> -->
</ContainerBody>
