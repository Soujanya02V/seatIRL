import mongoose from "mongoose";

const seatSchema = new mongoose.Schema(
  {
    seatId: {
      type: String, 
      required: true,
      unique: true,
    },
    row: {
      type: String, 
      required: true,
    },
    number: {
      type: Number, 
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "booked", "locked"],
      default: "available",
    },
    lockExpiresAt: {
  type: Date,
  default: null,
}
  },
  { timestamps: true }
);

const Seat = mongoose.model("Seat", seatSchema);
export default Seat;
