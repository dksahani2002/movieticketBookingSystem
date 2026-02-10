import { Movie } from "../domain/Movie";
export interface MovieRepository {
    findById(movieId: string): Promise<Movie | null>;
}