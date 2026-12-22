import { useContext, useState } from "react";
import { BookingContext } from "../context/BookingContext";
import { SeatContext } from "../context/SeatContext";
import ThemeToggle from "../components/ThemeToggle";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const { bookings, loading, refreshBookings } = useContext(BookingContext);
  const { fetchSeats } = useContext(SeatContext);
  const [refundingId, setRefundingId] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRefund = async (bookingId) => {
    setError("");
    setRefundingId(bookingId);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URI}/api/bookings/${bookingId}/refund`,
        { method: "PATCH" }
      );
      if (!res.ok) {
        const err = await res.json();
        setError(err.message || "Refund failed.");
        return;
      }
      await Promise.all([refreshBookings(), fetchSeats(false)]);
    } catch (err) {
      console.error("Refund error:", err);
      setError("Could not process refund. Please try again.");
    } finally {
      setRefundingId(null);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <h1 className="brand">My Bookings</h1>
        <div className="topbar-actions">
          <ThemeToggle />
          <button className="btn" onClick={() => navigate("/")}>
            ← Back to Seats
          </button>
        </div>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="card" style={{ textAlign: "center" }}>
          <p className="muted" style={{ margin: 0 }}>
            Loading bookings...
          </p>
        </div>
      ) : bookings.length === 0 ? (
        <div
          className="card"
          style={{ textAlign: "center", padding: "40px 24px" }}
        >
          <h2>No bookings yet</h2>
          <p className="muted">Select seats to make your first booking.</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Browse Seats
          </button>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <div key={booking._id} className="card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginBottom: "10px",
                }}
              >
                <span className="subtle">ID: {booking._id}</span>
                <span
                  className={`status-badge ${
                    booking.status === "CONFIRMED"
                      ? "status-confirmed"
                      : "status-cancelled"
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <p style={{ marginBottom: "6px" }}>
                <strong>Seats:</strong>{" "}
                {booking.seats.map((s) => s.seatId).join(", ")}
              </p>
              <p style={{ marginBottom: "6px" }}>
                <strong>Total:</strong> ₹{booking.total}
              </p>
              <p className="muted" style={{ marginBottom: 0 }}>
                Booked at: {new Date(booking.createdAt).toLocaleString()}
              </p>

              {booking.status === "CONFIRMED" && (
                <button
                  className="btn btn-danger"
                  disabled={refundingId === booking._id}
                  onClick={() => handleRefund(booking._id)}
                  style={{ marginTop: "14px" }}
                >
                  {refundingId === booking._id
                    ? "Refunding..."
                    : "Cancel & Refund"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
