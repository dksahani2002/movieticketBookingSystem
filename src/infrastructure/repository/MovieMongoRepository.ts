import { MovieRepository } from "../../ports/MovieRepository";
import { Movie } from "../../domain/Movie";
import { MovieModel } from "../dbmodel/MovieModel";
export class MovieMongoRepository implements MovieRepository {
    async findById(movieId: string): Promise<Movie | null> {
        const movieDoc = await MovieModel.findById(movieId);
        if (!movieDoc) {
            return null;
        }
        return new Movie(
            String(movieDoc._id),
            movieDoc.title,
            movieDoc.genre,
            movieDoc.duration,
        );  
    }
     
}