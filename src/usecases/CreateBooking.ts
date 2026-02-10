import {v4 as uuidv4} from 'uuid';
import { Booking } from '../domain/Booking';
import { BookingRepository } from '../ports/BookingRepository';
import { ShowRepository } from '../ports/ShowRepository';
import { SeatLockService } from '../ports/SeatLockService';
import { PaymentService } from '../ports/PaymentService';
import { SeatRepository } from '../ports/SeatRepository';

type CreateBookingInput={
    userId: string;
    showId: string;
    seatIds: string[];
}

type CreateBookingOutput={
    bookingId: string;
}
export class CreateBooking{
    private static SEAT_LOCK_TTL_SECONDS=300;  
    private static SEAT_PRICE=200; 
    constructor(
        private readonly bookingRepository: BookingRepository,
        private readonly showRepository: ShowRepository,
        private readonly seatRepository: SeatRepository,
        private readonly seatLockService: SeatLockService,
        private readonly paymentService: PaymentService
    ){}
    async execute(input: CreateBookingInput):Promise<CreateBookingOutput>{
        const {userId, showId, seatIds}=input;
        if (!seatIds || seatIds.length === 0) {
            throw new Error("At least one seat must be selected");
        }
        const show = await this.showRepository.findById(showId);
        if(!show){
            throw new Error("Show not found");
        }
        const seats = await this.seatRepository.findByIds(seatIds);
        if (seats.length !== seatIds.length) {
            throw new Error("One or more selected seats are invalid");
        }
        const bookedSeatIds = await this.bookingRepository.findBookedSeatIdsByShowId(showId);
        const bookedSeatSet=new Set(bookedSeatIds);
        const hasAlreadyBookedSeat=seatIds.some(seatId=>bookedSeatSet.has(seatId));
        if(hasAlreadyBookedSeat){
            throw new Error("Some seats are already booked");
        }
        const lockAcquired = await this.seatLockService.lockSeats(showId, seatIds, CreateBooking.SEAT_LOCK_TTL_SECONDS);
        if(!lockAcquired){
            throw new Error("Failed to acquire seat lock");
        }
        try{
            const amount=seatIds.length * CreateBooking.SEAT_PRICE;
            const paymentResult=await this.paymentService.charge(userId, amount, "CREDIT_CARD");
            if(paymentResult !== "SUCCESS"){
                throw new Error("Payment failed");
            }
            const bookingId=uuidv4();
            const bookingDate=new Date();
            const booking=new Booking(bookingId, userId, showId, seatIds,"CONFIRMED", bookingDate);
            await this.bookingRepository.save(booking, amount);
            return {bookingId};
        }catch(err){
            throw err;
        }finally{
            await this.seatLockService.releaseSeats(showId, seatIds);
        }
    }
}