import { getAnimeList } from '$/lib/api/anime/getAnimeList.js';

export const load = async () => {
	const animeList = await getAnimeList();

	return {
		animeList
	};
};
