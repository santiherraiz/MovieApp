import { movieAPI } from "@/core/api/movie-api";
import { MovieMapper } from "@/infrastructure/interfaces/mappers/movie.mapper";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMovieResponse } from "@/infrastructure/interfaces/moviedb-movie.response";

export const getMovieByIdAction = async (id: number | string): Promise<CompleteMovie> => {
    try {
        const { data } = await movieAPI.get<MovieDBMovieResponse>(`/${id}`);

        console.log(data)

        return MovieMapper.fromMovieDBToCompleteMovie(data);
    } catch (error) {
        console.log(error)
        throw 'Cannot load movie'
    }
}