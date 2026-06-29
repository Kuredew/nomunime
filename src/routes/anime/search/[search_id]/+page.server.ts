import { getSearchAnime } from '$/lib/api/anime/getSearchAnime.js';

export const load = async ({ params }) => {
	const searchId = params.search_id;

	const animeList = await getSearchAnime(searchId);

	return {
		searchId,
		animeList
	};
};
