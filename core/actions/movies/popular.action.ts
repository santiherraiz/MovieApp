import { movieAPI } from '@/core/api/movie-api';
import { MovieMapper } from '@/infrastructure/interfaces/mappers/movie.mapper';
import { MovieDBMoviesResponse } from '@/infrastructure/interfaces/moviedb-response';

export const popularMoviesAction = async() => {
    try{
        const {data} = await movieAPI.get<MovieDBMoviesResponse>('/popular');
        
        const movies = data.results.map((movie) => MovieMapper.fromMuvieDBToMovie(movie))

        return movies
    }catch(error){
        console.log(error)
        throw 'Cannot load popular movies'
    }
}