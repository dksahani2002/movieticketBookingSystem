import { MovieRepository } from "../ports/MovieRepository";
import { ShowRepository } from "../ports/ShowRepository";

type MovieDTO = {
    id: string;
    title: string;
    genre: string;
    duration: number;
};
export class GetMoviesByDate {
    constructor(
        private readonly movieRepository: MovieRepository,
        private readonly showRepository: ShowRepository
    ) {}

    async execute(date: Date): Promise<MovieDTO[]> {
        if(!date || isNaN(date.getTime())) {    
            throw new Error("Invalid date");
        }
        const shows = await this.showRepository.findByDate(date);
        if(shows.length === 0){
            return [];
        }
        const movieIds = [...new Set(shows.map(show => show.getMovieId()))];
        
        const movies: MovieDTO[] = [];
        for (const movieId of movieIds) {
            const movie = await this.movieRepository.findById(movieId);
            if (movie) {
                movies.push({
                    id: movie.getId(),
                    title: movie.getTitle(),
                    genre: movie.getGenre(),
                    duration: movie.getDuration()
                });
            }
        }
        return movies;
    }
}