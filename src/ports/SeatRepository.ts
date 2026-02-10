import { Seat } from "../domain/Seat";
export interface SeatRepository {
    findByScreenId(screenId: string): Promise<Seat[]>;
    findByIds(seatIds: string[]): Promise<Seat[]>;
}

 