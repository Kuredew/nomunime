import axios from 'axios';
import { mock } from './mock/animeDetail';
import * as cheerio from 'cheerio';
import type { Anime } from './types';
import { isDevelopment, sourceBaseUrl } from '$/lib/config';

export const get = async (id: string) => {
	const res = await axios.get(`${sourceBaseUrl}/anime/${id}`);

	const $ = cheerio.load(res.data);

	const anime: Anime = {
		id: id,
		name: '',
		episodes: [],
		description: ["This Anime doesn't have a description."]
	};

	$('.infozingle p').each((_, element) => {
		const info = $(element).find('b').text();
		const text = $(element)
			.find('span')
			.text()
			.replaceAll('"', '')
			.replaceAll(':', '')
			.replaceAll(info, '')
			.trim();

		if (info == 'Judul') anime.name = text;
		else if (info == 'Tanggal Rilis') anime.releaseDate = text;
		else if (info == 'Status') anime.status = text;
	});

	$('.episodelist ul li').each((_, element) => {
		let name = $(element).find('a').text();

		const finalEpisodeName = name.match(/\sEpisode\s(\d+)\s/);
		if (finalEpisodeName) name = finalEpisodeName[0];

		const aSplit = $(element).find('a').attr('href')?.split('/');
		const id = aSplit ? aSplit[aSplit.length - 2] : '';

		anime.episodes?.push({
			id: id,
			name: name
		});
	});

	const description: string[] = [];

	$('.sinopc p').each((_, element) => {
		const line = $(element).text().trim().replaceAll('"', '') + ' ';
		description.push(line);
	});

	anime.imageUrl = $('.fotoanime img').attr('src');
	anime.latestEpisode = `${anime.episodes?.length} Episodes`;
	if (description.length > 0) anime.description = description;

	if (!anime.name) return null;
	return anime;
};

export const getAnimeDetail = async (id: string) => {
	if (isDevelopment) {
		return mock;
	} else {
		return await get(id);
	}
};
