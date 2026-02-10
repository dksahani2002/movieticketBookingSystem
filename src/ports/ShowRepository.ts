import { Show } from "../domain/Show";

export interface ShowRepository { 
    findByDate(date: Date): Promise<Show[]>;  
    findByMovieAndDate(
        movieId: string,
        date: Date
    ):Promise<Show[]>;
    findById(showId: string): Promise<Show | null>;
    
}