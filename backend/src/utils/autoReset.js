import Seat from "../models/Seat.js";
import SystemState from "../models/SystemState.js";

const STATE_KEY = "theatre";

// Wait 5 minutes after the theatre becomes Housefull before resetting seats
const parsedMinutes = Number(process.env.HOUSEFULL_COOLDOWN_MINUTES);
const COOLDOWN_MINUTES =
  Number.isFinite(parsedMinutes) && parsedMinutes > 0 ? parsedMinutes : 5;
export const HOUSEFULL_COOLDOWN_MS = COOLDOWN_MINUTES * 60 * 1000;

export const checkAndAutoResetSeats = async () => {
  const now = new Date();

  // Also release any expired seat locks lazily (important on Render Free Tier)
  await Seat.updateMany(
    {
      status: "locked",
      lockExpiresAt: { $lt: now },
    },
    {
      status: "available",
      lockExpiresAt: null,
    }
  );

  const [total, booked, locked] = await Promise.all([
    Seat.countDocuments(),
    Seat.countDocuments({ status: "booked" }),
    Seat.countDocuments({ status: "locked" }),
  ]);

  const available = total - booked - locked;
  const allBooked = total > 0 && booked === total;

  const state = await SystemState.findOneAndUpdate(
    { key: STATE_KEY },
    { $setOnInsert: { key: STATE_KEY, resetAt: null, lastResetAt: null } },
    { upsert: true, new: true }
  );

  // Not Housefull anymore (e.g., someone refunded a ticket) — clear pending reset
  if (!allBooked) {
    if (state.resetAt) {
      state.resetAt = null;
      await state.save();
    }

    return {
      housefull: false,
      didReset: false,
      resetAt: null,
      lastResetAt: state.lastResetAt,
      cooldownMinutes: COOLDOWN_MINUTES,
      total,
      available,
      locked,
      booked,
    };
  }

  // First time detecting Housefull — atomically start the cooldown timer
  if (!state.resetAt) {
    const scheduled = await SystemState.findOneAndUpdate(
      { key: STATE_KEY, resetAt: null },
      { $set: { resetAt: new Date(now.getTime() + HOUSEFULL_COOLDOWN_MS) } },
      { new: true }
    );
    const activeState = scheduled || (await SystemState.findOne({ key: STATE_KEY }));
    if (scheduled) {
      console.log(
        `Theatre is Housefull! Auto-reset scheduled for ${scheduled.resetAt.toISOString()}`
      );
    }

    return {
      housefull: true,
      didReset: false,
      resetAt: activeState?.resetAt ?? null,
      lastResetAt: activeState?.lastResetAt ?? null,
      cooldownMinutes: COOLDOWN_MINUTES,
      total,
      available,
      locked,
      booked,
    };
  }

  // Cooldown finished — reset all seats while keeping booking history intact
  if (now >= state.resetAt) {
    await Seat.updateMany(
      {},
      {
        status: "available",
        lockExpiresAt: null,
      }
    );

    state.resetAt = null;
    state.lastResetAt = now;
    await state.save();

    console.log("Housefull cooldown complete — all seats reset for the next show");

    return {
      housefull: false,
      didReset: true,
      resetAt: null,
      lastResetAt: state.lastResetAt,
      cooldownMinutes: COOLDOWN_MINUTES,
      total,
      available: total,
      locked: 0,
      booked: 0,
    };
  }

  // Still inside cooldown window
  return {
    housefull: true,
    didReset: false,
    resetAt: state.resetAt,
    lastResetAt: state.lastResetAt,
    cooldownMinutes: COOLDOWN_MINUTES,
    total,
    available,
    locked,
    booked,
  };
};
