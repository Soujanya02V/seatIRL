import { createContext, useState } from "react";
import seatsData from "../data/seats";

export const SeatContext = createContext();

export const SeatProvider = ({ children }) => {
  const [seats, setSeats] = useState(seatsData);

  return (
    <SeatContext.Provider value={{ seats, setSeats }}>
      {children}
    </SeatContext.Provider>
  );
};
