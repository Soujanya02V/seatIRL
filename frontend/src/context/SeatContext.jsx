import { createContext, useEffect, useState } from "react";

export const SeatContext = createContext();

const SeatProvider = ({ children }) => {
  const [seats, setSeats] = useState([]);

useEffect(() => {
  const fetchSeats = async () => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URI}/api/seats`
      );
      const data = await res.json();
      setSeats(data);
    } catch (err) {
      console.error("Failed to fetch seats", err);
    }
  };

  fetchSeats();

  const interval = setInterval(() => {
    fetchSeats();
  }, 10000); // refresh every 5 seconds

  return () => clearInterval(interval);
}, []);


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


  return (
    <SeatContext.Provider value={{ seats, setSeats, lockSeat }}>
      {children}
    </SeatContext.Provider>
  );
};

export default SeatProvider;
