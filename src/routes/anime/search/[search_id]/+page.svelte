<script>
	import AnimeContainer from '$/components/anime/AnimeContainer.svelte';
	import ContainerBody from '$/components/container/ContainerBody.svelte';
	import Description from '$/components/text/Description.svelte';
	import { Text } from 'kampsy-ui';

	let { data } = $props();
</script>

<div class="relative flex h-[30dvh] bg-cover">
	{#if data.animeList[0]?.imageUrl}
		<img
			src={data.animeList[0].imageUrl}
			alt=""
			class="absolute -z-10 h-[50dvh] w-full object-cover opacity-40"
		/>
	{/if}
	<ContainerBody class="flex-1">
		<div class="flex h-full w-full max-w-100 flex-col justify-center gap-4 md:w-100">
			<div>
				<Text variant="heading-32">Search Result</Text>
				<Description class="line-clamp-2"
					>These are the search results for “{data.searchId}”</Description
				>
			</div>
		</div>
	</ContainerBody>
</div>

<ContainerBody class="gap-4">
	<div class="md:gris-cols-3 grid grid-cols-1 gap-x-4 gap-y-8 lg:grid-cols-4">
		{#each data.animeList as anime (anime)}
			<AnimeContainer {anime} />
		{/each}
	</div>
</ContainerBody>
