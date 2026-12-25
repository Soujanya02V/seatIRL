import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import seatRoutes from "./routes/seatRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import Seat from "./models/Seat.js";
import { generateTheatreSeats } from "./utils/seatLayout.js";
import { checkAndAutoResetSeats } from "./utils/autoReset.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("SeatIRL backend running");
});

app.use("/api/seats", seatRoutes);
app.use("/api/bookings", bookingRoutes);

const PORT = process.env.PORT || 5000;

const ensureDefaultSeats = async () => {
  const existingCount = await Seat.countDocuments();
  if (existingCount > 0) return;

  const seats = generateTheatreSeats();
  await Seat.insertMany(seats);
  console.log(`Default ${seats.length} theatre seats seeded automatically`);
};

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    await ensureDefaultSeats();
    await checkAndAutoResetSeats();

    // Background job to unlock expired seats and auto-reset when Housefull
    setInterval(async () => {
      try {
        await checkAndAutoResetSeats();
      } catch (err) {
        console.error("Seat cleanup / auto-reset job error:", err);
      }
    }, 60000); // every 60 seconds

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });