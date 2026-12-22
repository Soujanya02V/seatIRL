import mongoose from "mongoose";
import dotenv from "dotenv";
import Seat from "./models/Seat.js";
import { generateTheatreSeats } from "./utils/seatLayout.js";

dotenv.config();

const seedSeats = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Seat.deleteMany();
    const seats = generateTheatreSeats();
    await Seat.insertMany(seats);

    console.log(`Seeded ${seats.length} theatre seats`);
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

seedSeats();
