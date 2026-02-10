export class Movie {
    constructor(
        private readonly movieId: string,
        private title: string,  
        private genre: string,  
        private readonly duration: number,  
        ) {
        if (!movieId) {
            throw new Error("Movie ID cannot be empty");
        }
        if (!title) {
            throw new Error("Title cannot be empty");
        }
        if (!genre) {
            throw new Error("Genre cannot be empty");
        }
        if (duration <= 0) {
            throw new Error("Duration must be a positive number");
        }
         
    }

    getId(): string {
        return this.movieId;
    }

    getTitle(): string {
        return this.title;
    }

    getGenre(): string {
        return this.genre;
    }

    getDuration(): number {
        return this.duration;
    }
}