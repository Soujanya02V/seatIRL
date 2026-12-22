import { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SeatContext } from "../context/SeatContext";
import { BookingContext } from "../context/BookingContext";
import ThemeToggle from "../components/ThemeToggle";
import CelebrationOverlay from "../components/CelebrationOverlay";
import { auth } from "../firebase";

const PAYMENT_METHODS = ["UPI", "Card", "Net Banking"];

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { seats, fetchSeats } = useContext(SeatContext);
  const { refreshBookings } = useContext(BookingContext);

  const [method, setMethod] = useState("UPI");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  if (!state?.selectedSeats?.length) {
    return (
      <div className="page">
        <header className="topbar">
          <h1 className="brand">
            Seat<span className="brand-accent">IRL</span>
          </h1>
          <ThemeToggle />
        </header>
        <div
          className="card"
          style={{ maxWidth: "480px", margin: "40px auto", textAlign: "center" }}
        >
          <h2>No seats selected</h2>
          <p className="muted">
            Please pick your seats before proceeding to payment.
          </p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Back to Seats
          </button>
        </div>
      </div>
    );
  }

  const { selectedSeats } = state;

  const selectedSeatObjects = seats.filter((seat) =>
    selectedSeats.includes(seat.seatId)
  );

  const total = selectedSeatObjects.reduce((sum, seat) => sum + seat.price, 0);

  const handlePayment = async () => {
    setError("");
    alert(
      `Demo Mode: Payment via ${method} (₹${total}) is just a demo. No real money will be charged.`
    );
    setSubmitting(true);

    try {
      const user = auth.currentUser;

      if (!user) {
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
        setError(err.message || "Payment failed. Please try again.");
        setSubmitting(false);
        return;
      }

      await Promise.all([fetchSeats(false), refreshBookings(user.uid)]);
      setConfirmed(true);
    } catch (err) {
      console.error("Payment failed", err);
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      {confirmed && (
        <CelebrationOverlay
          selectedSeats={selectedSeats}
          total={total}
          onViewBookings={() => navigate("/bookings")}
          onBookMore={() => navigate("/")}
        />
      )}

      <header className="topbar">
        <button className="btn" onClick={() => navigate("/")}>
          ← Back to Seats
        </button>
        <ThemeToggle />
      </header>

      <div style={{ maxWidth: "520px", margin: "0 auto" }}>
        <div className="card">
          <h2 style={{ marginBottom: "6px" }}>Payment Summary</h2>
          <p className="muted" style={{ marginBottom: "20px" }}>
            Complete your booking before your 2-minute seat hold expires.
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <div style={{ marginBottom: "20px" }}>
            {selectedSeatObjects.map((seat) => (
              <div key={seat.seatId} className="summary-line">
                <span>Seat {seat.seatId}</span>
                <span>₹{seat.price}</span>
              </div>
            ))}
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>

          <h3 style={{ fontSize: "1rem", marginBottom: "4px" }}>
            Payment Method
          </h3>
          <div className="payment-methods">
            {PAYMENT_METHODS.map((item) => (
              <button
                key={item}
                type="button"
                className={`method-card ${method === item ? "active" : ""}`}
                onClick={() => setMethod(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="demo-note" style={{ marginBottom: "16px" }}>
            Demo checkout — no real money will be charged ({method}).
          </div>

          <button
            className="btn btn-primary btn-full"
            disabled={submitting || selectedSeatObjects.length === 0}
            onClick={handlePayment}
          >
            {submitting ? "Processing..." : `Pay ₹${total} Now`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Payment;
