import express from "express";
import Seat from "../models/Seat.js";
import { checkAndAutoResetSeats } from "../utils/autoReset.js";

const router = express.Router();

router.get("/status", async (req, res) => {
  try {
    const status = await checkAndAutoResetSeats();
    res.json(status);
  } catch (err) {
    console.error("Fetch theatre status error:", err);
    res.status(500).json({ message: "Failed to fetch theatre status" });
  }
});

router.get("/", async (req, res) => {
  try {
    await checkAndAutoResetSeats();
    const seats = await Seat.find().sort({ row: 1, number: 1 });
    res.json(seats);
  } catch (err) {
    console.error("Fetch seats error:", err);
    res.status(500).json({ message: "Failed to fetch seats" });
  }
});

// LOCK a seat
router.patch("/lock", async (req, res) => {
  try {
    const { seatId } = req.body;

    if (!seatId) {
      return res.status(400).json({ message: "seatId is required" });
    }

    const seat = await Seat.findOne({ seatId });

    if (!seat) {
      return res.status(404).json({ message: "Seat not found" });
    }

    if (
      seat.status === "locked" &&
      seat.lockExpiresAt &&
      seat.lockExpiresAt < new Date()
    ) {
      seat.status = "available";
      seat.lockExpiresAt = null;
    }

    if (seat.status !== "available") {
      return res.status(400).json({ message: "Seat not available" });
    }

    seat.status = "locked";
    seat.lockExpiresAt = new Date(Date.now() + 2 * 60 * 1000);

    await seat.save();

    res.json(seat);
  } catch (err) {
    console.error("❌ Lock seat error:", err);
    res.status(500).json({ message: "Failed to lock seat" });
  }
});

// UNLOCK a seat (when user deselects before payment)
router.patch("/unlock", async (req, res) => {
  try {
    const { seatId } = req.body;

    if (!seatId) {
      return res.status(400).json({ message: "seatId is required" });
    }

    const seat = await Seat.findOne({ seatId });

    if (!seat) {
      return res.status(404).json({ message: "Seat not found" });
    }

    if (seat.status === "booked") {
      return res.status(400).json({ message: "Seat is already booked" });
    }

    seat.status = "available";
    seat.lockExpiresAt = null;
    await seat.save();

    res.json(seat);
  } catch (err) {
    console.error("❌ Unlock seat error:", err);
    res.status(500).json({ message: "Failed to unlock seat" });
  }
});
// // RESET all seats to available
// router.patch("/reset", async (req, res) => {
//   try {
//     await Seat.updateMany({}, { status: "available" });
//     res.json({ message: "All seats reset to available" });
//   } catch (err) {
//     res.status(500).json({ message: "Seat reset failed" });
//   }
// });


export default router;
