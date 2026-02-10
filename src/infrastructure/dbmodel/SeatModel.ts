import mongoose from "mongoose";

const SeatSchema=new mongoose.Schema({
    seatId:{type: String, required: true,unique: true},  
    screenId:{type: String, required: true},
    label: {type: String,required: true },
    row:{type: Number, required: true},
    column:{type: Number, required: true},
});

export const SeatModel = mongoose.model("Seat", SeatSchema);   