export type VideoStream = {
	type: string;
	height: number;
	width: number;
	src: string;
};

export type VideoStreams = VideoStream[];

export type Episode = {
	id: string;
	name: string;
};

export type Anime = {
	id: string;
	name: string;
	status?: string;
	latestEpisode?: string;
	latestUploadDate?: string;
	releaseDate?: string;
	imageUrl?: string;
	link?: string;
	description?: string[];
	episodes?: Episode[];
};

export type AnimeList = Anime[];

export type BaseResponse = {
	status: boolean;
	message: string;
};

export interface getPDStreamResponse extends BaseResponse {
	data: {
		url: string;
	};
}
