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
  }, []);

  return (
    <SeatContext.Provider value={{ seats, setSeats }}>
      {children}
    </SeatContext.Provider>
  );
};

export default SeatProvider;
