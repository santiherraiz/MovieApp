import { movieAPI } from '@/core/api/movie-api';
import { MovieMapper } from '@/infrastructure/interfaces/mappers/movie.mapper';
import { MovieDBMoviesResponse } from '@/infrastructure/interfaces/moviedb-response';

interface Options {
    page?: number;
    limit?: number;
}

export const topRatedMoviesAction = async({ page = 1, limit = 10 }: Options = {}) => {
    try {
        const { data } = await movieAPI.get<MovieDBMoviesResponse>('/top_rated', {
            params: { page }
        });

        const movies = data.results.map((movie) => MovieMapper.fromMuvieDBToMovie(movie));

        return movies;
    } catch (error) {
        console.log(error);
        throw 'Cannot load top rated movies';
    }
}