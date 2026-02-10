 import { createApp } from "./app";
 import "dotenv/config";
 import connectDB from "./Config/dbConnection";

 import { 
    UserMongoRepository ,
    MovieMongoRepository,
    ShowMongoRepository,
    SeatMongoRepository,    
    BookingMongoRepository,


 } from "./infrastructure/repository";

 import { RedisSeatLockService } from "./infrastructure/redis/RedisSeatLockService";
 import { MockPaymentService } from "./infrastructure/payment/MockPaymentService";

 import {
    CreateUser,
    GetMoviesByDate,
    GetShowsForMovie,
    GetSeatLayoutForShow,
    CreateBooking,
    GetBookingHistory
 } from "./usecases";

 import {
    UserController,
    MovieController,
    BookingController
 } from "./controllers";
import { User } from "./domain/User";
import { env } from "./Config/env";

 async function bootstrap(){
   await connectDB();

   // Initialize repositories
   const userRepo=new UserMongoRepository();
   const movieRepo=new MovieMongoRepository();
   const showRepo=new ShowMongoRepository();
   const seatRepo=new SeatMongoRepository();
   const bookingRepo=new BookingMongoRepository();

   //services
   const seatLockService=new RedisSeatLockService();
   const paymentService=new MockPaymentService();

    // Initialize use cases
    const createUserUsecase=new CreateUser(userRepo);
    const getBookingHistoryUsecase=new GetBookingHistory(bookingRepo,seatRepo, showRepo);
    const getMoviesByDateUsecase=new GetMoviesByDate(movieRepo, showRepo);
    const getShowsForMovieUsecase=new GetShowsForMovie(showRepo);
    const getSeatLayoutForShowUsecase=new GetSeatLayoutForShow(showRepo,seatRepo, bookingRepo,seatLockService);
    const createBookingUsecase=new CreateBooking(bookingRepo, showRepo,seatRepo, seatLockService,   paymentService);

    // Initialize controllers
    const userController=new UserController(createUserUsecase, getBookingHistoryUsecase);
    const movieController=new MovieController(getMoviesByDateUsecase, getShowsForMovieUsecase);
    const bookingController=new BookingController( createBookingUsecase,getSeatLayoutForShowUsecase);

    // Create Express app
    const app = createApp({
        userController:new UserController(createUserUsecase, getBookingHistoryUsecase),
        movieController: new MovieController(getMoviesByDateUsecase, getShowsForMovieUsecase),
        bookingController:new BookingController( createBookingUsecase,getSeatLayoutForShowUsecase)
    });

    // Start server
    const PORT = env.port || 3000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    }); 

 }
bootstrap();