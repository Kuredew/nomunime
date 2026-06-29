<script lang="ts">
	import ContainerBody from '$/components/container/ContainerBody.svelte';
	import { resolve } from '$app/paths';
	import { Button, Menu, ShowMore, Text } from 'kampsy-ui';

	let { data, children } = $props();
	let episodeString = $derived(
		data.episodeId ? data.animeDetail.episodes?.filter((m) => m.id === data.episodeId)[0].name : ''
	);

	let showMoreDescription = $state(false);
</script>

<ContainerBody class="flex-1 items-center">
	<div
		class="flex w-full flex-1 flex-col items-start justify-start gap-4 md:flex-row md:justify-center md:gap-8"
	>
		<div class="flex w-full max-w-[calc(80dvh*(16/9))] flex-col gap-2">
			<!-- VIDEO -->
			<div class="max-h-[80dvh] w-full">
				{@render children()}
			</div>
			<div class="mt-4 flex max-w-200 flex-col items-start justify-start gap-4">
				<div class="flex flex-col items-start md:flex-row md:items-center md:gap-2">
					<Text variant="heading-24">{data.animeDetail.name}</Text>
					<div class="hidden md:block">•</div>
					<Text class="text-sm font-medium opacity-70">
						{episodeString || data.animeDetail.releaseDate}
					</Text>
				</div>
				<Text variant="heading-20">Description</Text>
				<div
					class="flex {showMoreDescription
						? ''
						: 'max-h-[20dvh]'} flex-col items-start justify-start gap-4 overflow-hidden transition-all"
				>
					{#each data.animeDetail.description as description (description)}
						<Text class="opacity-70">{description}</Text>
					{/each}
				</div>
				<ShowMore bind:isActive={showMoreDescription} />
			</div>
		</div>

		<div class="flex w-full flex-col justify-start gap-4 md:w-70">
			<div
				class="relative hidden aspect-video items-center justify-center overflow-hidden rounded-xl md:flex"
			>
				<Text variant="heading-16" class="text-center">
					{data.animeDetail.name}
				</Text>
				<img
					src={data.animeDetail.imageUrl}
					alt={data.animeDetail.name}
					class="absolute top-0 -z-10 h-full w-full object-cover opacity-20"
				/>
			</div>
			<Menu.Root>
				<Menu.Button
					aria-controls="menu"
					aria-expanded="false"
					aria-haspopup="true"
					class="min-w-full">{episodeString || 'Select Episode'}</Menu.Button
				>
				<Menu.Content id="menu" aria-hidden="true" class="max-h-[50dvh] w-full overflow-y-auto">
					{#each data.animeDetail.episodes as episode (episode.id)}
						<Menu.Link
							type={data.episodeId === episode.id ? 'warning' : 'tertiary'}
							href={resolve(`/anime/${data.animeId}/episode/${episode.id}`)}
						>
							{episode.name}
						</Menu.Link>
					{/each}
				</Menu.Content>
			</Menu.Root>

			<Button variant="secondary">Comment</Button>

			<div class="flex h-full flex-1 flex-col gap-6 py-2 text-sm">
				<div class="flex flex-1 items-center justify-between gap-5">
					<Text class="text-nowrap opacity-70">Anime name</Text>
					<Text truncate>{data.animeDetail.name}</Text>
				</div>
				<div class="flex flex-1 items-center justify-between gap-5">
					<Text class="opacity-70">Release Date</Text>
					<Text>{data.animeDetail.releaseDate}</Text>
				</div>
				<div class="flex flex-1 items-center justify-between gap-5">
					<Text class="opacity-70">Status</Text>
					<Text>{data.animeDetail.status}</Text>
				</div>
				<div class="flex flex-1 items-center justify-between gap-5">
					<Text class="opacity-70">Total Episode</Text>
					<Text>{data.animeDetail.episodes?.length} Episode(s)</Text>
				</div>
				<div class="flex flex-1 items-center justify-between gap-5">
					<Text class="opacity-70">Uploaded by</Text>
					<Text>Otakudesu</Text>
				</div>
			</div>
			<div class="flex gap-2">
				<Button class="w-full" variant="secondary">Share</Button>
				<Button class="w-full" variant="secondary">Report</Button>
			</div>
		</div>
	</div>
</ContainerBody>

<style>
	:global(button) {
		width: 100%;
	}
</style>
