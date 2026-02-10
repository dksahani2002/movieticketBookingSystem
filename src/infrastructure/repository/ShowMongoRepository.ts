import { ShowRepository } from "../../ports/ShowRepository";
import { Show } from "../../domain/Show";
import { ShowModel } from "../dbmodel/ShowModel";
export class ShowMongoRepository implements ShowRepository {
    async findByDate(date: Date): Promise<Show[]> {
        console.log("Finding shows for date:", date);
        const start = new Date(Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            0, 0, 0, 0
        ));

        const end = new Date(Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            23, 59, 59, 999
        ));
        const shows = await ShowModel.find({
        showDate: { $gte: start, $lte: end }
        });
        return shows.map(showDoc => new Show(
            String(showDoc._id),
            showDoc.movieId,
            showDoc.screenId,
            showDoc.showDate,
            showDoc.showTime
        ));
    }
    async findByMovieAndDate(
        movieId: string,
        date: Date
    ):Promise<Show[]> {
        
        const start = new Date(Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            0, 0, 0, 0
        ));

        const end = new Date(Date.UTC(
            date.getUTCFullYear(),
            date.getUTCMonth(),
            date.getUTCDate(),
            23, 59, 59, 999
        ));

        const shows = await ShowModel.find({
        movieId,
        showDate: { $gte: start, $lte: end }
        });
        return shows.map(showDoc => new Show(
            String(showDoc._id),
            showDoc.movieId,
            showDoc.screenId,
            showDoc.showDate,
            showDoc.showTime
        ));
    }
    async findById(showId: string): Promise<Show | null> {
        const showDoc = await ShowModel.findById(showId);
        if (!showDoc) {
            return null;
        }
        return new Show(
            String(showDoc._id),
            showDoc.movieId,
            showDoc.screenId,
            showDoc.showDate,
            showDoc.showTime
        );
    }
}