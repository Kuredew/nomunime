import axios from 'axios';

export const getFinalUrlAfterRedirect = async (url: string) => {
	const res = await axios.get(url);

	const finalUrl = res.request.res.responseUrl;
	return finalUrl;
};
