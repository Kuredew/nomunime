<script lang="ts">
	import Player2 from '$/components/player/Player2.svelte';

	let { data } = $props();
</script>

<!-- <div class="aspect-video h-100 w-full bg-amber-50"></div> -->
{#if data.videoStreams?.length === 0}
	<div class="flex aspect-video w-full items-center justify-center">
		Video not avalaible, this is because otakudesu not provide pixeldrain url in this episode
	</div>
{:else}
	<Player2 src={data.videoStreams ? data.videoStreams : []} />
{/if}
