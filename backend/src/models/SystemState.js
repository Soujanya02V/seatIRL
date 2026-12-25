import mongoose from "mongoose";

const systemStateSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
    },
    resetAt: {
      type: Date,
      default: null,
    },
    lastResetAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const SystemState = mongoose.model("SystemState", systemStateSchema);
export default SystemState;
