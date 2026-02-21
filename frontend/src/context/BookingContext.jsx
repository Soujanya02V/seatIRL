import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

export const BookingContext = createContext();

const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setBookings([]);
        return;
      }

      try {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URI}/api/bookings/${user.uid}`
        );

        const data = await res.json();
        setBookings(data);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <BookingContext.Provider value={{ bookings }}>
      {children}
    </BookingContext.Provider>
  );
};

export default BookingProvider;