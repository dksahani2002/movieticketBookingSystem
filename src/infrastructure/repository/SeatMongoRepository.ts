import { SeatRepository } from "../../ports/SeatRepository";
import { Seat } from "../../domain/Seat";
import { SeatModel } from "../dbmodel/SeatModel";

export class SeatMongoRepository implements SeatRepository {
    async findByScreenId(screenId: string): Promise<Seat[]> {
        const seatDocs = await SeatModel.find({ screenId });
        console.log(`Found ${seatDocs} seats for screenId ${screenId}`);
        return seatDocs.map(seatDoc => new Seat(
            String(seatDoc.seatId),
            seatDoc.screenId,
            seatDoc.label,
            seatDoc.row,
            seatDoc.column
        ));
    }
    async findByIds(seatIds: string[]): Promise<Seat[]> {
        if (!seatIds || seatIds.length === 0) {
          return [];
        }

        const seatDocs = await SeatModel.find({
            seatId: { $in: seatIds }
        });
        if (seatDocs.length !== seatIds.length) {
            throw new Error("One or more seatIds are invalid or stale");
        }
        const seatMap = new Map(
            seatDocs.map(doc => [doc.seatId, doc])
        );
        return seatIds.map(seatId => {
            const doc = seatMap.get(seatId);
            if (!doc) {
            throw new Error(`Seat not found: ${seatId}`);
        }

        return new Seat(
            doc.seatId,
            doc.screenId,
            doc.label,
            doc.row,
            doc.column
        );
    });
         
    }

}   