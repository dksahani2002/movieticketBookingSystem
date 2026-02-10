import { ShowRepository } from "../ports/ShowRepository";
import { SeatRepository } from "../ports/SeatRepository";
import { BookingRepository } from "../ports/BookingRepository";
import { SeatLockService } from "../ports/SeatLockService";

type SeatDTO = {
        seatId: string;
        row:number;
        column:number;
        status: "AVAILABLE" | "LOCKED" | "BOOKED";
};

type SeatLayoutDTO = {
    rows: number;
    columns: number;
    seats: SeatDTO[];
};

export class GetSeatLayoutForShow {
    constructor(
        private readonly showRepository: ShowRepository,
        private readonly seatRepository: SeatRepository,
        private readonly bookingRepository: BookingRepository,
        private readonly seatLockService: SeatLockService
    ) {}

    async execute(showId: string): Promise<SeatLayoutDTO> {
        if(!showId){
            throw new Error("Invalid show ID");
        }
        const show = await this.showRepository.findById(showId);
        if(!show){
            throw new Error("Show not found");
        }
        const screenId = show.getScreenId();
        const seats = await this.seatRepository.findByScreenId(screenId);
        const bookedSeatIds = await this.bookingRepository.findBookedSeatIdsByShowId(showId);
        const lockedSeatIds=await this.seatLockService.getLockedSeatIds(showId);
        const bookedSeatIdSet = new Set(bookedSeatIds);
        const lockedSeatIdsSet = new Set(lockedSeatIds);

        const seatDTOs: SeatDTO[] = seats.map(seat => ({
            seatId: seat.getSeatId(),
            row: seat.getRow(),
            column: seat.getColumn(),
            status: bookedSeatIdSet.has(seat.getSeatId()) ? "BOOKED" : lockedSeatIdsSet.has(seat.getSeatId())?"LOCKED":"AVAILABLE"
        }));
        const maxRow = Math.max(...seats.map(seat => seat.getRow()));
        const maxColumn = Math.max(...seats.map(seat => seat.getColumn()));

        return {
            rows: maxRow,
            columns: maxColumn,
            seats: seatDTOs
        };
    }
}