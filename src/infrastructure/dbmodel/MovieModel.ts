import  mongoose  from "mongoose";

const MovieSchema = new mongoose.Schema(
    {
        _id:{type: String, required: true},
        title: { type: String, required: true },
        genre: { type: String, required: true },
        duration: { type: Number, required: true }, 
    },
);

export const MovieModel = mongoose.model("Movie", MovieSchema);