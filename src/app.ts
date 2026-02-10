import express from "express";
import { createRoutes } from "./routes";
import { errorHandler } from "./middleware/errorHandler";

export function createApp(controllers: {
  userController: any;
  movieController: any;
  bookingController: any;
}) {
  const app = express();
  app.use(express.json());

  const routes = createRoutes(
    controllers.userController,
    controllers.movieController,
    controllers.bookingController
  );

  app.use("/api", routes);

  app.use(errorHandler);

  return app;
}