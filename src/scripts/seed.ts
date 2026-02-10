import "dotenv/config";
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

import { MovieModel } from "../infrastructure/dbmodel/MovieModel";
import { ShowModel } from "../infrastructure/dbmodel/ShowModel";
import { SeatModel } from "../infrastructure/dbmodel/SeatModel";

async function seed() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI!);

    //clean old data 
    await MovieModel.deleteMany({});
    await ShowModel.deleteMany({});
    await SeatModel.deleteMany({});

    console.log("🧹 Old data cleared");

    //movies
    const movie1Id = uuidv4();
    const movie2Id = uuidv4();

    await MovieModel.insertMany([
      {
        _id: movie1Id,
        title: "Inception",
        genre: "Sci-Fi",
        duration: 148
      },
      {
        _id: movie2Id,
        title: "Interstellar",
        genre: "Sci-Fi",
        duration: 169
      }
    ]);

    console.log("🎬 Movies inserted");

    //SCREENS 
    const SCREEN_1 = uuidv4();
    const SCREEN_2 = uuidv4();
   //SHOWS
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const show1Id = uuidv4();
    const show2Id = uuidv4();
    const show3Id = uuidv4();

    await ShowModel.insertMany([
      {
        _id: show1Id,
        movieId: movie1Id,
        screenId: SCREEN_1,
        showDate: today,
        showTime: "18:30"
      },
      {
        _id: show2Id,
        movieId: movie1Id,
        screenId: SCREEN_1,
        showDate: today,
        showTime: "21:30"
      },
      {
        _id: show3Id,
        movieId: movie2Id,
        screenId: SCREEN_2,
        showDate: today,
        showTime: "19:00"
      }
    ]);

    console.log("🎭 Shows inserted");

    //SEATS
    const seats: any[] = [];

    function generateSeats(
      screenId: string,
      rows: number,
      columns: number
    ) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
          seats.push({
            seatId: uuidv4(),            
            screenId,                    
            row: r,
            column: c,
            label: `${String.fromCharCode(65 + r)}${c + 1}` 
          });
        }
      }
    }

    generateSeats(SCREEN_1, 5, 8);    
    generateSeats(SCREEN_2, 6, 10);   

    await SeatModel.insertMany(seats);
    console.log("💺 Seats inserted");

    console.log(" Database seeded successfully");

    console.log("IDs for testing:");
    console.log({
      movie1Id,
      movie2Id,
      show1Id,
      show2Id,
      show3Id,
      SCREEN_1,
      SCREEN_2
    });

    process.exit(0);
  } catch (err) {
    console.error("Seeding failed", err);
    process.exit(1);
  }
}

seed();
