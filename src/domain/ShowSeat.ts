export type SeatStatus = "AVAILABLE" | "BOOKED";
export class ShowSeat{
    constructor(    
        private readonly showSeatId: string,
        private readonly showId: string,
        private readonly seatId: string,
        private status:SeatStatus
    ){
        if(!showSeatId){   
            throw new Error("ShowSeat ID cannot be empty"); 
        }
    }
    getShowSeatId(): string{
        return this.showSeatId;
    }
    getShowId(): string{
        return this.showId;
    }
    getSeatId(): string{
        return this.seatId;
    }
    getStatus(): SeatStatus{
        return this.status;
    }
    bookSeat(): void{  
        if(this.status === "BOOKED"){
            throw new Error("Seat is already booked");
        }
        this.status = "BOOKED";
    }
}