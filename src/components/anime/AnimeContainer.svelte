<script lang="ts">
	import type { Anime } from '$/lib/api/anime/types';
	import { Text } from 'kampsy-ui';
	import Description from '../text/Description.svelte';
	import { resolve } from '$app/paths';

	interface Props {
		anime: Anime;
	}

	let { anime }: Props = $props();
</script>

<a href={resolve(`/anime/${anime.id}`)}
	><div class="group flex w-full cursor-pointer flex-col gap-3 overflow-hidden">
		<div class="overflow-hidden rounded-xl">
			<img
				src={anime.imageUrl}
				alt={anime.name}
				class="aspect-video w-full rounded-xl object-cover transition-all group-hover:scale-105"
			/>
		</div>

		<div class="flex flex-col gap-1">
			<Text class="font-medium">{anime.name}</Text>
			<Description class="line-clamp-2">{anime.description ? anime.description[0] : ''}</Description
			>

			{#if anime.latestEpisode && (anime.latestUploadDate || anime.releaseDate)}
				<div class="flex items-center gap-2">
					<Text class="text-xs font-medium">{anime.latestEpisode}</Text>
					<div>•</div>
					<Description class="text-xs"
						>{anime.latestUploadDate ? anime.latestUploadDate : anime.releaseDate}</Description
					>
				</div>
			{/if}
		</div>
	</div>
</a>
