import { Router } from "express";

import { UserController } from "../controllers/UserController";
import { MovieController } from "../controllers/MovieController";
import { BookingController } from "../controllers/BookingController";
import { createRateLimiter } from "../infrastructure/redis/RedisRateLimiter";

export function createRoutes(
    userController: UserController,
    movieController: MovieController,
    bookingController: BookingController
) {
    const router = Router();
    const bookingRateLimiter = createRateLimiter({
        windowSeconds: 60,
        maxRequests: 5,
        keyPrefix: "rl:bookings",
    });


    router.post("/users", userController.createUser);
    router.post("/users/:userId/bookings", userController.getBookingHistory);

    router.get("/movies", movieController.getMoviesByDate);
    router.get("/movies/:movieId", movieController.getShowsForMovie);

    router.post("/bookings",bookingRateLimiter, bookingController.createBooking);
    router.get("/bookings/seat-layout/:showId", bookingController.getSeatLayoutForShow);

    return router;
}