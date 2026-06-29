<script lang="ts">
	import { SearchInput } from 'kampsy-ui';
	import ContainerBody from '../container/ContainerBody.svelte';
	import Logo from '../logo/Logo.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let searchQuery = $state('');
	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		goto(resolve(`/anime/search/${searchQuery}`));
	}
</script>

<ContainerBody class="sticky top-0 z-10 flex-row items-center justify-between bg-black py-4">
	<a href={resolve('/')}>
		<Logo />
	</a>
	<form onsubmit={handleSubmit}>
		<SearchInput placeholder="Search Anime" bind:value={searchQuery} />
	</form>
</ContainerBody>
