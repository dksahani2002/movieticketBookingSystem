import { Seat } from "../domain/Seat";
import { BookingRepository } from "../ports/BookingRepository";
import { SeatRepository } from "../ports/SeatRepository";
import { ShowRepository } from "../ports/ShowRepository";

type BookingHistoryDTO = {
    bookingId: string;
    showId: string;
    screenId?: string;
    seats: string[];
    status: string;
    bookingDate: Date;
};

export class GetBookingHistory {
    constructor(private readonly bookingRepository: BookingRepository,private readonly seatRepository:SeatRepository,private readonly showRepository:ShowRepository) {}

    async execute(userId: string): Promise<BookingHistoryDTO[]> {   
        if(!userId){
            throw new Error("User ID cannot be empty");
        }
        const bookings = await this.bookingRepository.findByUserId(userId);
        console.log("Bookings found for user:", bookings.length);
        const results: BookingHistoryDTO[] = [];
            for (const booking of bookings) {
                const show = await this.showRepository.findById(booking.getShowId());
                console.log("Show found for booking:", show);
                if(!show)continue;
                const seats= await this.seatRepository.findByIds(booking.getSeatIds());
                console.log("Seats found for booking:", seats.length);
                results.push({
                    bookingId: booking.getBookingId(),
                    showId: booking.getShowId(),
                    screenId: show.getScreenId(),
                    seats: seats.map((seat: Seat) => seat.getLabel()),
                    status: booking.getStatus(),
                    bookingDate: booking.getBookingDate(),
                });
            }
        return results; 
    }
}