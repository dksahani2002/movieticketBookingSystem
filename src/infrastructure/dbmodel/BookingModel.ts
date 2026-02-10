import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
    {
        _id: { type: String, required: true },
        userId: { type: String, required: true },
        showId: { type: String, required: true },
        seatIds: { type: [String], required: true },
        totalPrice: { type: Number, required: true },
        bookingDate: { type: Date, default: Date.now }
    },
);

export const BookingModel = mongoose.model("Booking", BookingSchema);