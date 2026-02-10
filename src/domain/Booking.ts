export type BookingStatus = "CONFIRMED";
export class Booking{
    constructor(
        private readonly bookingId: string,
        private readonly userId: string,
        private readonly showId: string,
        private readonly seatIds: string[],
        private   status: BookingStatus,
        private readonly bookingDate: Date,
    ){
        if(!bookingId){
            throw new Error("Booking ID cannot be empty");
        }
        if (!seatIds || seatIds.length === 0) {
            throw new Error("At least one seat must be booked");
        }
    }
    getBookingId(): string{
        return this.bookingId;
    }
    getUserId(): string{
        return this.userId;
    }
    getShowId(): string{
        return this.showId;
    }   
    getSeatIds(): string[]{
        return this.seatIds;
    }
    getStatus(): string{
        return this.status;
    }
    getBookingDate(): Date{
        return this.bookingDate;
    }
    confirmBooking(): void{ 
        if (this.status === "CONFIRMED") {
            throw new Error("Booking already confirmed");
        }
        this.status = "CONFIRMED";
    }
}