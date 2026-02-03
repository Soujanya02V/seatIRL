import { useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SeatContext } from "../context/SeatContext";
import { BookingContext } from "../context/BookingContext";
const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { seats, setSeats } = useContext(SeatContext);
  const { setBookings } = useContext(BookingContext);

  if (!state) return <h2>No booking data found</h2>;

  const { selectedSeats } = state;

  const selectedSeatObjects = seats.filter((seat) =>
    selectedSeats.includes(seat.seatId)
  );

  const total = selectedSeatObjects.reduce(
    (sum, seat) => sum + seat.price,
    0
  );

const handlePayment = () => {
  const updatedSeats = seats.map((seat) =>
    selectedSeats.includes(seat.seatId)
      ? { ...seat, status: "booked" }
      : seat
  );

  setSeats(updatedSeats);

  const newBooking = {
    id: Date.now(),
    seats: selectedSeatObjects,
    total,
    status: "CONFIRMED",
    createdAt: new Date().toLocaleString(),
  };

  setBookings((prev) => [...prev, newBooking]);

  alert("Payment Successful 🎉");
  navigate("/bookings");
};


  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment 💳</h2>

      <p>
        {selectedSeatObjects
          .map((seat) => `${seat.seatId} (₹${seat.price})`)
          .join(" + ")}
      </p>

      <h3>Total: ₹{total}</h3>

      <button onClick={handlePayment} style={{ marginTop: "20px" }}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
