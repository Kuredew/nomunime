import { error } from '@sveltejs/kit';

/** @type {import('./$types').RequestHandler} */
export async function GET({ url, request }) {
	const fileUrl = url.searchParams.get('url');
	if (!fileUrl) return error(500, 'Please include url');

	try {
		const response = await fetch(fileUrl, {
			headers: request.headers
		});

		if (!response.ok) {
			return error(response.status, 'Status not OK');
		}

		const responseHeaders = new Headers();

		if (response.headers.get('content-type')) {
			responseHeaders.set('content-type', 'video/mp4');
		}
		if (response.headers.get('content-length')) {
			responseHeaders.set('content-length', response.headers.get('content-length') ?? '');
		}
		if (response.headers.get('content-range')) {
			responseHeaders.set('content-range', response.headers.get('content-range') ?? '');
		}

		responseHeaders.set('accept-ranges', 'bytes');

		return new Response(response.body, {
			status: response.status,
			headers: responseHeaders
		});
	} catch (err) {
		console.error('Stream Error:', err);
		return error(500, 'Internal Server Error');
	}
}
