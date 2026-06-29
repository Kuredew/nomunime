import { getAnimeDetail } from '$/lib/api/anime/getAnimeDetail.js';
import { getAnimeStream } from '$/lib/api/anime/getAnimeStream.js';
import type { VideoStreams } from '$/lib/api/anime/types.js';
import { redirect } from '@sveltejs/kit';

export const load = async ({ params }) => {
	const animeId = params.anime_id;
	const episodeId = params.episode_id;

	const animeDetail = await getAnimeDetail(animeId);

	if (!animeDetail) return redirect(307, '/');

	let videoStreams: VideoStreams | undefined;
	if (episodeId) {
		videoStreams = await getAnimeStream(episodeId);
	}

	return {
		animeId,
		episodeId,
		animeDetail,
		videoStreams
	};
};
