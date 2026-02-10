import { Request,Response,NextFunction } from "express";

import { CreateUser } from "../usecases/CreateUser";
import { GetBookingHistory } from "../usecases/GetBookingHistory";


export class UserController {
    constructor(
        private readonly createUserUsecase: CreateUser,
        private readonly getBookingHistoryUsecase: GetBookingHistory
    ) {}

   createUser = async(req: Request, res: Response, next: NextFunction): Promise<void> =>{
        try {
            const { name, email } = req.body;
            if(!name || !email || !email.includes("@")){
                res.status(400).json({message:"Name, Email are required"});
                return;
            }
            console.log("Creating user with name:", name, "and email:", email);
            await this.createUserUsecase.execute( name, email );
            res.status(201).json({ message: "User created successfully" });
        } catch (error) {
            next(error);
        }
    }

    getBookingHistory = async(req: Request<{userId: string}>, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId }= req.params;
            if(!userId){
                res.status(400).json({message:"User ID is required"});
                return;
            }
            const bookingHistory = await this.getBookingHistoryUsecase.execute(userId);
            res.status(200).json(bookingHistory);
        } catch (error) {
            next(error);
        }
    }
}

