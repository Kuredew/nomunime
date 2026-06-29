<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$/components/navbar/Navbar.svelte';
	import NProgress from 'nprogress';
	import 'nprogress/nprogress.css';
	import { afterNavigate, beforeNavigate } from '$app/navigation';
	import Footer from '$/components/footer/Footer.svelte';

	NProgress.configure({ showSpinner: false });

	beforeNavigate(() => {
		NProgress.start();
	});

	afterNavigate(() => {
		NProgress.done();
	});
	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="flex min-h-dvh shrink-0 flex-col">
	<Navbar />
	{@render children()}
</div>

<Footer />

<style>
	/* :global(body) {
		overflow: hidden !important;
	} */

	:global(#nprogress .bar) {
		background: white !important;
		height: 4px !important;
	}
</style>
