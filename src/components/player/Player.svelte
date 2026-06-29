<script lang="ts">
	import 'vidstack/icons';
	import 'vidstack/bundle';
	import VideoLayout from './components/layouts/VideoLayout.svelte';
	import type { VideoStreams } from '$/lib/api/anime/types';

	type Props = {
		videoStreams: VideoStreams;
	};

	let streamUrl = $state('');
	let { videoStreams }: Props = $props();

	// async function getStream(src: string) {
	// 	streamUrl = (await getVideoStream(src)) ?? '';
	// 	console.log(streamUrl);
	// }

	// $effect(() => {
	// 	if (!src) return;
	// 	getStream(src);
	// });
</script>

<media-player
	title="Sprite Fight"
	src="https://files.vidstack.io/sprite-fight/720p.mp4"
	// src={streamUrl}
	class="video-player"
	playsInline
>
	<media-provider></media-provider>
	<VideoLayout />
</media-player>

<style>
	media-player {
		width: 100% !important;
		aspect-ratio: 16 / 9;
		border-radius: 20px;
	}
</style>
