export class Show{
    constructor(
        private readonly showId: string,    
        private readonly movieId: string,
        private readonly screenId: string,
        private readonly showDate: Date,
        private readonly showTime: string,
    ){
        if(!showId){  
            throw new Error("Show ID cannot be empty");  
        }
    }    
    getShowId(): string{
        return this.showId;
    }
    getMovieId(): string{
        return this.movieId;
    }
    getScreenId(): string{
        return this.screenId;
    }
    getShowDate(): Date{
        return this.showDate;
    }
    getShowTime(): string{
        return this.showTime;
    }
}