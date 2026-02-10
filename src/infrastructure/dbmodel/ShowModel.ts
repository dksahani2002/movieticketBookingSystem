import mongoose from "mongoose";

const ShowSchema = new mongoose.Schema({
  _id: { type: String, required: true  }, 
  movieId: { type: String, required: true },
  screenId: { type: String, required: true },
  showDate: { type: Date, required: true },  
  showTime: { type: String, required: true }  
});


ShowSchema.index({ showDate: 1 });
ShowSchema.index({ movieId: 1, showDate: 1 });

export const ShowModel = mongoose.model("Show", ShowSchema);
