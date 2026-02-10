import { BookingRepository } from "../../ports/BookingRepository";
import { Booking } from "../../domain/Booking";
import { BookingModel } from "../dbmodel/BookingModel";

export class BookingMongoRepository implements BookingRepository {
    async save(booking: Booking, totalPrice: number): Promise<void> {
        await BookingModel.create({
            _id: booking.getBookingId(),
            userId: booking.getUserId(),
            showId: booking.getShowId(),
            seatIds: booking.getSeatIds(),
            totalPrice: totalPrice,
            bookingDate: booking.getBookingDate()
        });
    }

    async findByUserId(userId: string): Promise<Booking[]> {
        const bookingDocs = await BookingModel.find({ userId });
        return bookingDocs.map(doc => new Booking(
            String(doc._id),
            doc.userId,
            doc.showId,
            doc.seatIds,
            "CONFIRMED",
            doc.bookingDate
        ));
    } 

    async findBookedSeatIdsByShowId(showId: string): Promise<string[]> {
        const docs = await BookingModel.find({ showId }, { seatIds: 1, _id: 0 }).lean();
        return docs.flatMap(d => d.seatIds);
    }
}