export class BookingSeat{
    constructor(
        private readonly bookingSeatId:string,
        private readonly bookingId:string,
        private readonly showSeatId:string
    ) {
        if(!bookingSeatId){ 
            throw new Error("BookingSeat ID cannot be empty");  
        }
    }
    getBookingId():string{  
        return this.bookingId;
    }
    getShowSeatId():string{
        return this.showSeatId;
    }
}