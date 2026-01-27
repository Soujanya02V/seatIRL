import { useContext } from "react";
import { BookingContext } from "../context/BookingContext";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const { bookings } = useContext(BookingContext);
  const navigate = useNavigate();

  if (bookings.length === 0) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No bookings yet</h2>
        <button
          onClick={() => navigate("/")}
          style={{ marginTop: "15px", padding: "8px 16px" }}
        >
          Back to Seats
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Bookings 📘</h2>

      <button
        onClick={() => navigate("/")}
        style={{ marginBottom: "20px", padding: "8px 16px" }}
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
        </div>
      ))}
    </div>
  );
};

export default MyBookings;
