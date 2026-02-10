import { Request,Response,NextFunction } from "express";

import { CreateBooking } from "../usecases/CreateBooking";
import { GetSeatLayoutForShow } from "../usecases/GetSeatLayoutForShow";

export class BookingController {
    constructor(
        private readonly createBookingUsecase: CreateBooking,
        private readonly getSeatLayoutForShowUsecase: GetSeatLayoutForShow
    ) {}

    createBooking = async (req: Request<{userId: string, showId: string, seatIds: string[] }>, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId, showId, seatIds } = req.body;
            if(!userId || !showId || !seatIds || !Array.isArray(seatIds) || seatIds.length === 0){
                res.status(400).json({message:"User ID, Show ID and at least one Seat ID are required"});
                return;
            }
            
            await this.createBookingUsecase.execute({userId, showId, seatIds});
            res.status(201).json({ message: "Booking created successfully" });
        } catch (error) {
            next(error);
        }
    }

    getSeatLayoutForShow = async (req: Request<{showId: string}>, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { showId } = req.params;
            if(!showId){
                res.status(400).json({message:"Show ID is required"});
                return;
            }
            const seatLayout = await this.getSeatLayoutForShowUsecase.execute(showId);
            res.status(200).json(seatLayout);
        } catch (error) {
            next(error);
        }
    }
}