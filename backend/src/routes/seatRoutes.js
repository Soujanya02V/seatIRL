import express from "express";
import Seat from "../models/Seat.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const seats = await Seat.find().sort({ seatId: 1 });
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

    const seat = await Seat.findOne({ seatId });

    if (!seat) {
      return res.status(404).json({ message: "Seat not found" });
    }

    if (seat.status !== "available") {
      return res.status(400).json({ message: "Seat not available" });
    }

   if (seat.status === "locked" && seat.lockExpiresAt < new Date()) {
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
