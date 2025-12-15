import { movieAPI } from '@/core/api/movie-api';
import { MovieMapper } from '@/infrastructure/interfaces/mappers/movie.mapper';
import { MovieDBMoviesResponse } from '@/infrastructure/interfaces/moviedb-response';

export const nowPlayingAction = async() => {
    try{
        const {data} = await movieAPI.get<MovieDBMoviesResponse>('/now_playing');
        
        const movies = data.results.map((movie) => MovieMapper.fromMuvieDBToMovie(movie))
        
        console.log(JSON.stringify(data, null, 2));

        return movies
    }catch(error){
        console.log(error)
        throw 'Cannot load now playing movies'
    }
}