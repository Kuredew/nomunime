import axios from 'axios';
import type { AnimeList } from './types';
import * as cheerio from 'cheerio';
import { getAnimeDetail } from './getAnimeDetail';
import { sourceBaseUrl } from '$/lib/config';

export const get = async (searchQuery: string) => {
	const animeList: AnimeList = [];

	const res = await axios.get(
		`${sourceBaseUrl}/?s=${encodeURIComponent(searchQuery)}&post_type=anime`
	);

	const $ = cheerio.load(res.data);

	const funcs: (() => Promise<void>)[] = [];

	$('.chivsrc li').each((_, element) => {
		const aElement = $(element).find('h2 a');
		const idSplit = $(aElement).attr('href')?.split('/');
		const id = idSplit ? idSplit[idSplit.length - 2] : '';

		funcs.push(async () => {
			const animeDetail = await getAnimeDetail(id);
			if (!animeDetail) return;

			animeList.push(animeDetail);
		});
	});

	await Promise.all(funcs.map((func) => func()));
	return animeList;
};

export const getSearchAnime = async (searchQuery: string) => {
	return await get(searchQuery);
};
