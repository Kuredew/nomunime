import axios from 'axios';
import * as cheerio from 'cheerio';
import type { AnimeList } from './types';
import { isDevelopment, sourceBaseUrl } from '$/lib/config';
import { mock } from './mock/animeList';
import { getAnimeDetail } from './getAnimeDetail';

export const get = async () => {
	const response = await axios(sourceBaseUrl);

	const $ = cheerio.load(response.data);

	const funcs: (() => Promise<void>)[] = [];

	const animeList: AnimeList = [];
	$('.venz ul li').each((_, element) => {
		const link = $(element).find('.thumb a').attr('href');

		const linkSplit = link?.split('/');
		const id = linkSplit ? linkSplit[linkSplit?.length - 2] : '';

		funcs.push(async () => {
			const animeDetail = await getAnimeDetail(id);

			if (!animeDetail) return;

			animeList.push({
				id,
				name: $(element).find('.jdlflm').text(),
				description: animeDetail.description,
				latestEpisode: $(element).find('.epz').text().trim(),
				latestUploadDate: $(element).find('.newnime').text(),
				imageUrl: $(element).find('.thumbz img').attr('src'),
				link
			});
		});
	});

	await Promise.all(funcs.map((func) => func()));

	return animeList;
};

export const getAnimeList = async () => {
	if (isDevelopment) {
		return mock;
	} else {
		return get();
	}
};
