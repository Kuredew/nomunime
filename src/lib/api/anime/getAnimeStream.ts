import axios from 'axios';
import type { VideoStreams } from './types';
import * as cheerio from 'cheerio';
import { getFinalUrlAfterRedirect } from '../utils';
import { sourceBaseUrl } from '$/lib/config';

const get = async (episodeId: string) => {
	const videoStreams: VideoStreams = [];

	const res = await axios.get(`${sourceBaseUrl}/episode/${episodeId}`);

	const $ = cheerio.load(res.data);

	const funcs: (() => Promise<void>)[] = [];
	$('.download ul').each((_, el) => {
		$(el)
			.find('li')
			.each((_, el) => {
				const streamInfo = $(el).find('strong').text();

				if (streamInfo.toLowerCase().includes('mp4')) {
					const regResult = streamInfo.match(/\s(\d+)p/);
					if (!regResult) return;

					const videoQuality = regResult[1];
					$(el)
						.find('a')
						.each((_, el) => {
							const streamProvider = $(el).text().toLowerCase();
							const shortProviderPageLink = $(el).attr('href') ?? '';

							if (!(streamProvider === 'pdrain')) return;

							funcs.push(async () => {
								const providerPageLink = await getFinalUrlAfterRedirect(shortProviderPageLink);
								// const videoSrc = (await getVideoSrc(providerPageLink)) ?? '';
								const videoSrcSplit = providerPageLink.split('/');
								const videoId = videoSrcSplit ? videoSrcSplit[videoSrcSplit.length - 1] : '';

								videoStreams.push({
									type: 'video/mp4',
									src: `/api/stream?url=https://pixeldrain.com/api/file/${videoId}`,
									height: parseInt(videoQuality),
									width: parseInt(videoQuality) * (16 / 9)
								});
							});
						});
				}
			});
	});

	await Promise.all(funcs.map((func) => func()));
	return videoStreams;
};

export const getAnimeStream = async (episodeId: string) => {
	return await get(episodeId);
};
