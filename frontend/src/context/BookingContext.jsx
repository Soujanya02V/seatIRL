import { createContext, useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export const BookingContext = createContext();

const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshBookings = useCallback(async (uid) => {
    const targetUid = uid || auth.currentUser?.uid;
    if (!targetUid) {
      setBookings([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URI}/api/bookings/${targetUid}`
      );
      if (!res.ok) {
        throw new Error("Failed to fetch bookings");
      }
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setBookings([]);
        setLoading(false);
        return;
      }

      refreshBookings(user.uid);
    });

    return () => unsubscribe();
  }, [refreshBookings]);

  return (
    <BookingContext.Provider
      value={{ bookings, setBookings, loading, refreshBookings }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export default BookingProvider;
