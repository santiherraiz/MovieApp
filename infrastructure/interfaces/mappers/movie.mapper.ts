import { Movie } from "../movie.interface";
import { Result } from "../moviedb-response";

export class MovieMapper{
    static fromMuvieDBToMovie = (movie: Result):Movie => {
        return {
            id: movie.id,
            title: movie.title,
            description: movie.overview,
            releaseDate: new Date(movie.release_date),
            raiting: movie.vote_count,
            poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        }
    }
}