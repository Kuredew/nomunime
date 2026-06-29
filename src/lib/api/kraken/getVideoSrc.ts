import axios from 'axios';
import * as cheerio from 'cheerio';

async function get(krakenUrl: string) {
	const res = await axios.get(krakenUrl);
	const $ = cheerio.load(res.data);

	return $('#my-video source').attr('src');
}

export async function getVideoSrc(krakenUrl: string) {
	return await get(krakenUrl);
}
