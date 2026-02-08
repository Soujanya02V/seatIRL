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
          key={booking._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <p><strong>Booking ID:</strong> {booking._id}</p>

          <p>
            <strong>Seats:</strong>{" "}
            {booking.seats.map((s) => s.seatId).join(", ")}
          </p>

          <p><strong>Total:</strong> ₹{booking.total}</p>
          <p><strong>Status:</strong> {booking.status}</p>
          <p>
            <strong>Booked At:</strong>{" "}
            {new Date(booking.createdAt).toLocaleString()}
          </p>

          {booking.status === "CONFIRMED" && (
            <button
              onClick={async () => {
                await fetch(
                  `${import.meta.env.VITE_BACKEND_URI}/api/bookings/${booking._id}/refund`,
                  { method: "PATCH" }
                );
                window.location.reload();
              }}
              style={{
                marginTop: "10px",
                padding: "6px 12px",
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
