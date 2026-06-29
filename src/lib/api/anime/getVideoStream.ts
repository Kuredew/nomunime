import axios from 'axios';
import type { getPDStreamResponse } from './types';
import { proxyBaseUrl } from '$/lib/config';

const get = async (url: string) => {
	const getPDStreamRes = await axios.get<getPDStreamResponse>(
		`${proxyBaseUrl}/getPDStream?url=${encodeURIComponent(url)}`
	);

	if (!(getPDStreamRes.status == 200)) return;

	return `${proxyBaseUrl}/stream?url=${getPDStreamRes.data.data.url}`;
	// return getPDStreamRes.data.data.url;
};

export const getVideoStream = async (pixelDrainUrl: string) => {
	return await get(pixelDrainUrl);
};
