import { ShowRepository } from "../ports/ShowRepository";

type ShowDTO = {
    showId: string;
    screenId: string;
    showDate: Date;
    showTime: string;
};

export class GetShowsForMovie {
    constructor(private readonly showRepository: ShowRepository) {} 

    async execute(movieId: string, date: Date): Promise<ShowDTO[]> {    
        if(!movieId){   
            throw new Error("Movie ID cannot be empty");
        }
        if(!date || isNaN(date.getTime())) {    
            throw new Error("Invalid date");
        }
        const shows = await this.showRepository.findByMovieAndDate(movieId, date);
        return shows.map(show => ({
            showId: show.getShowId(),
            screenId: show.getScreenId(),
            showDate: show.getShowDate(),
            showTime: show.getShowTime()
        }));
    }
}