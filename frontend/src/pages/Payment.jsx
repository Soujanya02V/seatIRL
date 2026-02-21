import { useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SeatContext } from "../context/SeatContext";
import { BookingContext } from "../context/BookingContext";
import { auth } from "../firebase";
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


const handlePayment = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      alert("User not logged in");
      navigate("/login");
      return;
    }

    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URI}/api/bookings`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedSeats,
          userId: user.uid,
        }),
      }
    );

    if (!res.ok) {
      const err = await res.json();
      alert(err.message);
      return;
    }

    alert("Payment Successful 🎉");

    navigate("/bookings");
  } catch (err) {
    console.error("Payment failed", err);
  }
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
