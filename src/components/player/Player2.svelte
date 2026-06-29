<script lang="ts">
	import 'vidstack/player/styles/default/theme.css';
	import 'vidstack/player';
	import 'vidstack/player/ui';
	import 'vidstack/icons';
	import { type MediaPlayerElement } from 'vidstack/elements';
	import type { VideoStream, VideoStreams } from '$/lib/api/anime/types';
	import { untrack } from 'svelte';

	type Props = {
		src: VideoStreams;
	};
	const log = (msg: string) => {
		console.log('[player] ' + msg);
	};

	let { src = [] }: Props = $props();

	let player: MediaPlayerElement | null = $state(null);

	let srcSorted = $derived.by(() => {
		const srcCopy = [...src];
		srcCopy.sort((a, b) => b.height - a.height);

		return srcCopy;
	});

	let selectedSrc: VideoStream = $derived(srcSorted[0]);
	let streamableSrc: VideoStream | null = $state(null);

	async function getStreamableSrc() {
		log('getting video src...');
		// const newSrc = await getVideoSrc(selectedSrc.src);
		// if (!newSrc) return;
		untrack(() => {
			streamableSrc = {
				src: selectedSrc.src,
				type: selectedSrc.type,
				height: selectedSrc.height,
				width: selectedSrc.width
			};
			log(`init ${streamableSrc?.height}p quality\n  source: ${streamableSrc?.src}`);
		});
	}

	async function handleQualityChange(qualityHeight: number) {
		if (!player) return;

		const qualityFound = srcSorted.find((value) => value.height === qualityHeight);
		if (!qualityFound) return;

		selectedSrc = qualityFound;
		log(`selected ${selectedSrc.height}p quality\n  source: ` + selectedSrc.src);
	}

	function reconnectPlayer() {
		if (!streamableSrc) return;
		log('reconnecting...');
		const src = streamableSrc.src;
		streamableSrc.src = '';

		setTimeout(() => {
			if (!streamableSrc) return;
			streamableSrc.src = src;
		}, 4000);
	}

	$effect(() => {
		if (!player) return;
		const lastTime = player.currentTime;
		const wasPlaying = player.paused === false;
		const onCanPlay = () => {
			if (!player) return;
			player.currentTime = lastTime;

			if (wasPlaying) {
				player.play().catch(() => log('auto play failed'));
			}
		};
		player.addEventListener('can-play', onCanPlay);

		return () => {
			if (!player) return;
			player.removeEventListener('can-play', onCanPlay);
		};
	});

	$effect(() => {
		if (selectedSrc) {
			getStreamableSrc();
		}
	});
</script>

<media-player
	// src="https://videoproxy.kureichi.workers.dev/stream?url=https://cdn34.pixeldrain.eu.cc/api/file/G3hK6hqR"
	src={streamableSrc ? streamableSrc.src : ''}
	onerror={reconnectPlayer}
	bind:this={player}
	autoplay
>
	<media-provider></media-provider>

	<media-gesture class="vds-gesture" event="pointerup" action="toggle:paused"></media-gesture>
	<media-gesture class="vds-gesture" event="pointerup" action="toggle:controls"></media-gesture>
	<media-gesture class="vds-gesture" event="dblpointerup" action="seek:-10"></media-gesture>
	<media-gesture class="vds-gesture" event="dblpointerup" action="seek:10"></media-gesture>
	<media-gesture class="vds-gesture" event="dblpointerup" action="toggle:fullscreen"
	></media-gesture>

	<media-controls class="vds-controls controls">
		<!-- BUFFERING SPINNER -->
		<div class="vds-buffering-indicator">
			<media-spinner class="vds-buffering-spinner"></media-spinner>
		</div>
		<div class="vds-controls-spacer"></div>
		<media-controls-group class="vds-controls-group">
			<media-controls-group class="vds-controls-group controls-group">
				<media-time-slider class="vds-time-slider vds-slider">
					<div class="vds-slider-track"></div>
					<div class="vds-slider-track-fill vds-slider-track"></div>
					<div class="vds-slider-progress vds-slider-track"></div>
					<div class="vds-slider-thumb"></div>
				</media-time-slider>
			</media-controls-group>

			<media-controls-group class="vds-controls-group controls-group">
				<media-play-button class="vds-button">
					<media-icon type="play" class="play-icon vds-icon"></media-icon>
					<media-icon type="pause" class="pause-icon vds-icon"></media-icon>
				</media-play-button>

				<media-mute-button class="vds-button">
					<media-icon type="mute" class="mute-icon vds-icon"></media-icon>
					<media-icon type="volume-low" class="volume-low-icon vds-icon"></media-icon>
					<media-icon type="volume-high" class="volume-high-icon vds-icon"></media-icon>
				</media-mute-button>
				<media-volume-slider class="vds-slider">
					<div class="vds-slider-track"></div>
					<div class="vds-slider-track-fill vds-slider-track"></div>
					<media-slider-preview class="vds-slider-preview" noClamp>
						<media-slider-value class="vds-slider-value"></media-slider-value>
					</media-slider-preview>
					<div class="vds-slider-thumb"></div>
				</media-volume-slider>
				<div class="vds-controls-spacer"></div>

				<!-- SETTINGS -->
				<media-menu class="vds-menu">
					<media-menu-button class="vds-menu-button vds-button" aria-label="Settings">
						<media-icon type="settings" class="vds-rotate-icon vds-icon"></media-icon>
					</media-menu-button>
					<media-menu-items class="vds-menu-items" placement="top">
						<!-- CUSTOM QUALITY SETUP -->
						{#if selectedSrc}
							<media-menu class="vds-menu">
								<media-menu-button class="vds-menu-item">
									<media-icon type="chevron-left" class="vds-menu-close-icon"></media-icon>
									<media-icon type="settings-menu" class="vds-icon"></media-icon>
									<span class="vds-menu-item-label">Quality</span>
									<span class="vds-menu-item-hint">{selectedSrc?.height}p</span>
									<media-icon type="chevron-right" class="vds-menu-open-icon"></media-icon>
								</media-menu-button>
								<media-menu-items class="vds-menu-items" placement="top">
									<media-radio-group class="vds-radio-group" value={`${selectedSrc?.height}`}>
										{#each srcSorted as src (src)}
											<button
												onclick={() => {
													handleQualityChange(src.height);
												}}
											>
												<media-radio class="vds-radio" value={`${src.height}`}>
													<media-icon class="vds-icon" type="check"></media-icon>
													<span class="vds-radio-label">{src.height}p</span>
												</media-radio>
											</button>
										{/each}
									</media-radio-group>
								</media-menu-items>
							</media-menu>
						{/if}

						<media-menu>
							<media-menu-button class="vds-menu-item">
								<media-icon type="chevron-left" class="vds-menu-close-icon"></media-icon>
								<media-icon type="settings-menu" class="vds-icon"></media-icon>
								<span class="vds-menu-item-label">Quality</span>
								<span class="vds-menu-item-hint" data-part="hint"></span>
								<media-icon type="chevron-right" class="vds-menu-open-icon"></media-icon>
							</media-menu-button>
							<media-menu-items class="vds-menu-items">
								<media-quality-radio-group class="vds-radio-group">
									<template>
										<media-radio class="vds-radio">
											<media-icon class="vds-icon" type="check"></media-icon>
											<span class="vds-radio-label" data-part="label"></span>
											<span class="vds-radio-hint" data-part="bitrate"></span>
										</media-radio>
									</template>
								</media-quality-radio-group>
							</media-menu-items>
						</media-menu>

						<media-menu>
							<media-menu-button class="vds-menu-item">
								<media-icon type="chevron-left" class="vds-menu-close-icon"></media-icon>
								<media-icon type="odometer" class="vds-icon"></media-icon>
								<span class="vds-menu-item-label">Speed</span>
								<span class="vds-menu-item-hint" data-part="hint"></span>
								<media-icon type="chevron-right" class="vds-menu-open-icon"></media-icon>
							</media-menu-button>
							<media-menu-items class="vds-menu-items">
								<media-speed-radio-group class="vds-radio-group">
									<template>
										<media-radio class="vds-radio">
											<media-icon class="vds-icon" type="check"></media-icon>
											<span class="vds-radio-label" data-part="label"></span>
										</media-radio>
									</template>
								</media-speed-radio-group>
							</media-menu-items>
						</media-menu>
					</media-menu-items>
				</media-menu>

				<media-fullscreen-button class="vds-button">
					<media-icon type="fullscreen" class="fs-enter-icon vds-icon"></media-icon>
					<media-icon type="fullscreen-exit" class="fs-exit-icon vds-icon"></media-icon>
				</media-fullscreen-button>
			</media-controls-group>
		</media-controls-group>
	</media-controls>
</media-player>

<style>
	:global(media-player) {
		width: 100%;
		aspect-ratio: 16 / 9;
	}
	:global(.controls) {
		display: flex;
		flex-direction: column;
		position: absolute;
		left: 0;
		bottom: 0;
		width: 100%;
		aspect-ratio: 16 / 9;
	}

	:global(.vds-slider) {
		--media-slider-track-fill-bg: white;
		--media-slider-thumb-size: 15px;

		--media-slider-thumb-border: none;
	}

	:global(.vds-button[data-paused] .pause-icon, .vds-button:not([data-paused]) .play-icon) {
		display: none;
	}

	:global(
		.vds-button:not([data-muted]) .mute-icon,
		.vds-button:not([data-state='low']) .volume-low-icon,
		.vds-button:not([data-state='high']) .volume-high-icon
	) {
		display: none;
	}

	:global(.vds-button[data-active] .fs-enter-icon, .vds-button:not([data-active]) .fs-exit-icon) {
		display: none;
	}

	.controls-group {
		display: flex;
		align-items: center;
		width: 100%;
	}

	.controls-group {
		padding-inline: 8px;
	}

	.controls-group:last-child {
		margin-top: -4px;
		padding-bottom: 8px;
	}

	.controls :global(media-time-slider) {
		--media-slider-height: 40px;
	}

	.controls :global(media-time-slider media-slider-value) {
		background-color: unset;
	}

	.controls :global(media-volume-slider) {
		--media-slider-height: 40px;
		--media-slider-preview-offset: 32px;
		margin-left: 1.5px;
		max-width: 80px;
	}
</style>
