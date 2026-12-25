import express from "express";
import Seat from "../models/Seat.js";
import Booking from "../models/Booking.js";
import { checkAndAutoResetSeats } from "../utils/autoReset.js";

const router = express.Router();



router.post("/", async (req, res) => {
  try {
    const { selectedSeats, userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User not authenticated" });
    }

    if (!selectedSeats || selectedSeats.length === 0) {
      return res.status(400).json({ message: "No seats selected" });
    }

    // Fetch seats
    const seats = await Seat.find({ seatId: { $in: selectedSeats } });

    if (seats.length !== selectedSeats.length) {
      return res.status(404).json({ message: "One or more seats not found" });
    }

    // Ensure all seats are locked and not expired
    const now = new Date();
    const invalidSeat = seats.find(
      (seat) =>
        seat.status !== "locked" ||
        (seat.lockExpiresAt && seat.lockExpiresAt < now)
    );

    if (invalidSeat) {
      return res
        .status(400)
        .json({ message: "One or more seats are no longer locked. Please reselect them." });
    }

    // Calculate total
    const total = seats.reduce((sum, seat) => sum + seat.price, 0);

    // Mark seats as booked
   await Seat.updateMany(
{ seatId: { $in: selectedSeats } },
{
  status: "booked",
  lockExpiresAt: null
}
);
    // Create booking
    const booking = await Booking.create({
      userId,
      seats: seats.map((s) => ({
        seatId: s.seatId,
        price: s.price,
      })),
      total,
    });

    // Start Housefull auto-reset cooldown immediately if this filled the last seat
    await checkAndAutoResetSeats();

    res.json(booking);
  } catch (err) {
    console.error("❌ Booking error:", err);
    res.status(500).json({ message: "Booking failed" });
  }
});



router.get("/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({
      userId: req.params.userId,
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});


router.patch("/:id/refund", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "CANCELLED") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const seatIds = booking.seats.map((s) => s.seatId);

    // Unlock seats
    await Seat.updateMany(
      { seatId: { $in: seatIds } },
      { status: "available", lockExpiresAt: null }
    );

    // Update booking status
    booking.status = "CANCELLED";
    await booking.save();

    // Clear any pending Housefull reset since seats opened back up
    await checkAndAutoResetSeats();

    res.json({ message: "Refund successful" });
  } catch (err) {
    console.error("❌ Refund error:", err);
    res.status(500).json({ message: "Refund failed" });
  }
});

export default router;