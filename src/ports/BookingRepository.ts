import { Booking } from "../domain/Booking";
export interface BookingRepository {
    save(booking: Booking, totalPrice: number): Promise<void>;
   findByUserId(userId: string): Promise<Booking[]>;
   findBookedSeatIdsByShowId(showId: string): Promise<string[]>;
}