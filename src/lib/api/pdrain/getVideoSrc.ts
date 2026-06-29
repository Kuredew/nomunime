import axios from 'axios';
import type { getPDStreamResponse } from '../anime/types';

const get = async (url: string) => {
	const getPDStreamRes = await axios.get<getPDStreamResponse>(
		'https://videoproxy.kureichi.workers.dev/getPDStream?url=' + encodeURIComponent(url)
	);

	if (!(getPDStreamRes.status == 200)) return;

	return `https://videoproxy.kureichi.workers.dev/stream?url=${getPDStreamRes.data.data.url}`;
	// return getPDStreamRes.data.data.url;
};

export const getVideoSrc = async (pixelDrainUrl: string) => {
	return await get(pixelDrainUrl);
};
