import { createContext, useCallback, useEffect, useState } from "react";

export const SeatContext = createContext();

const SeatProvider = ({ children }) => {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [theatreStatus, setTheatreStatus] = useState({
    housefull: false,
    resetAt: null,
  });

  const fetchSeats = useCallback(async (showLoader = false) => {
    if (showLoader) setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_BACKEND_URI}/api/seats`);
      if (!res.ok) {
        throw new Error("Could not load seats from the server.");
      }
      const data = await res.json();
      const seatList = Array.isArray(data) ? data : [];
      setSeats(seatList);
      setError("");

      const allBooked =
        seatList.length > 0 && seatList.every((seat) => seat.status === "booked");

      if (allBooked) {
        try {
          const statusRes = await fetch(
            `${import.meta.env.VITE_BACKEND_URI}/api/seats/status`
          );
          if (statusRes.ok) {
            const statusData = await statusRes.json();
            if (statusData.didReset) {
              const freshRes = await fetch(
                `${import.meta.env.VITE_BACKEND_URI}/api/seats`
              );
              if (freshRes.ok) {
                const freshSeats = await freshRes.json();
                setSeats(Array.isArray(freshSeats) ? freshSeats : []);
              }
              setTheatreStatus({ housefull: false, resetAt: null });
            } else {
              setTheatreStatus({
                housefull: Boolean(statusData.housefull),
                resetAt: statusData.resetAt || null,
              });
            }
          }
        } catch (statusErr) {
          console.error("Failed to fetch theatre status", statusErr);
        }
      } else {
        setTheatreStatus({ housefull: false, resetAt: null });
      }
    } catch (err) {
      console.error("Failed to fetch seats", err);
      setError("Failed to load seats. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSeats(true);

    const interval = setInterval(() => {
      fetchSeats(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [fetchSeats]);

  const lockSeat = async (seatId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URI}/api/seats/lock`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ seatId }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        console.warn("Seat lock failed:", err.message);
        return null;
      }

      const updatedSeat = await res.json();

      setSeats((prev) =>
        prev.map((seat) =>
          seat.seatId === updatedSeat.seatId ? updatedSeat : seat
        )
      );

      return updatedSeat;
    } catch (err) {
      console.error("Failed to lock seat", err);
      return null;
    }
  };

  const unlockSeat = async (seatId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URI}/api/seats/unlock`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ seatId }),
        }
      );

      if (!res.ok) {
        const err = await res.json();
        console.warn("Seat unlock failed:", err.message);
        return null;
      }

      const updatedSeat = await res.json();

      setSeats((prev) =>
        prev.map((seat) =>
          seat.seatId === updatedSeat.seatId ? updatedSeat : seat
        )
      );

      return updatedSeat;
    } catch (err) {
      console.error("Failed to unlock seat", err);
      return null;
    }
  };

  return (
    <SeatContext.Provider
      value={{
        seats,
        setSeats,
        loading,
        error,
        theatreStatus,
        fetchSeats,
        lockSeat,
        unlockSeat,
      }}
    >
      {children}
    </SeatContext.Provider>
  );
};

export default SeatProvider;
