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

export default router;
