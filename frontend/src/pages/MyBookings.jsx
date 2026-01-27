import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import { SeatContext } from "../context/SeatContext";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const { bookings, setBookings } = useContext(BookingContext);
  const { seats, setSeats } = useContext(SeatContext);
  const navigate = useNavigate();

  const handleRefund = (bookingId) => {
    // 1️⃣ Find the booking
    const bookingToRefund = bookings.find(
      (b) => b.id === bookingId
    );

    if (!bookingToRefund) return;

    // 2️⃣ Unlock seats
    const updatedSeats = seats.map((seat) =>
      bookingToRefund.seats.some((s) => s.id === seat.id)
        ? { ...seat, status: "available" }
        : seat
    );

    setSeats(updatedSeats);

    // 3️⃣ Update booking status
    const updatedBookings = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: "REFUNDED" } : b
    );

    setBookings(updatedBookings);
  };

  if (bookings.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No bookings yet</h2>
        <button onClick={() => navigate("/")}>Back to Seats</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Bookings 📘</h2>

      <button
        onClick={() => navigate("/")}
        style={{ marginBottom: "20px" }}
      >
        ← Back to Seats
      </button>

      {bookings.map((booking) => (
        <div
          key={booking.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <p><strong>Booking ID:</strong> {booking.id}</p>
          <p>
            <strong>Seats:</strong>{" "}
            {booking.seats.map((s) => s.id).join(", ")}
          </p>
          <p><strong>Total:</strong> ₹{booking.total}</p>
          <p><strong>Status:</strong> {booking.status}</p>
          <p><strong>Booked At:</strong> {booking.createdAt}</p>

          {booking.status === "CONFIRMED" && (
            <button
              onClick={() => handleRefund(booking.id)}
              style={{
                marginTop: "10px",
                padding: "6px 14px",
                backgroundColor: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Refund
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyBookings;
