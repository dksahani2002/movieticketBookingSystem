import { Request, Response, NextFunction } from "express";

import { GetMoviesByDate } from "../usecases/GetMoviesByDate";
import { GetShowsForMovie } from "../usecases/GetShowsForMovie";
import { AppError } from "../middleware/errorHandler";

export class MovieController {
  constructor(
    private readonly getMoviesByDateUsecase: GetMoviesByDate,
    private readonly getShowsForMovieUsecase: GetShowsForMovie
  ) {}

  getMoviesByDate = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const date = req.query.date;
      if (typeof date !== "string") {
        throw new AppError("date query parameter is required", 400);
      }
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) {
        throw new AppError("Invalid date format", 400);
      }
      const movies = await this.getMoviesByDateUsecase.execute(parsedDate);
      res.status(200).json(movies);
    } catch (error) {
      next(error);
    }
  };

  getShowsForMovie = async (
    req: Request<{ movieId: string; date: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { movieId } = req.params;
      const { date } = req.body;
      const parsedDate = new Date(date);
      if (isNaN(parsedDate.getTime())) {
        throw new AppError("Invalid date format", 400);
      }
      if (!movieId) {
        throw new AppError("Movie ID is required", 400);
      }
      const shows = await this.getShowsForMovieUsecase.execute(
        movieId,
        parsedDate
      );
      res.status(200).json(shows);
    } catch (error) {
      next(error);
    }
  };
}