import { createContext, useEffect, useState } from "react";

export const BookingContext = createContext();

const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URI}/api/bookings`
        );
        const data = await res.json();
        setBookings(data);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      }
    };

    fetchBookings();
  }, []);

  return (
    <BookingContext.Provider value={{ bookings }}>
      {children}
    </BookingContext.Provider>
  );
};

export default BookingProvider;
