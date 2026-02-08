import express from "express";
import Seat from "../models/Seat.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// CREATE BOOKING
router.post("/", async (req, res) => {
  try {
    const { selectedSeats } = req.body;

    if (!selectedSeats || selectedSeats.length === 0) {
      return res.status(400).json({ message: "No seats selected" });
    }

    // fetch seats
    const seats = await Seat.find({ seatId: { $in: selectedSeats } });

    // ensure all seats are locked
    const invalidSeat = seats.find(
      (seat) => seat.status !== "locked"
    );

    if (invalidSeat) {
      return res
        .status(400)
        .json({ message: "One or more seats are not locked" });
    }

    // calculate total
    const total = seats.reduce((sum, seat) => sum + seat.price, 0);

    // mark seats as booked
    await Seat.updateMany(
      { seatId: { $in: selectedSeats } },
      { status: "booked" }
    );

    // create booking
    const booking = await Booking.create({
      seats: seats.map((s) => ({
        seatId: s.seatId,
        price: s.price,
      })),
      total,
    });

    res.json(booking);
  } catch (err) {
    console.error("❌ Booking error:", err);
    res.status(500).json({ message: "Booking failed" });
  }
});
// GET all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});


export default router;
