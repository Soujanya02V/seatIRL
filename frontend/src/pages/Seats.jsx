import { useContext, useState, useEffect } from "react";
import { SeatContext } from "../context/SeatContext";
import SeatGrid from "../components/SeatGrid";
import ThemeToggle from "../components/ThemeToggle";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";

const formatCountdown = (ms) => {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

const Seats = () => {
  const {
    seats,
    loading,
    error,
    theatreStatus,
    fetchSeats,
    lockSeat,
    unlockSeat,
  } = useContext(SeatContext);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [actionError, setActionError] = useState("");
  const [user, setUser] = useState(null);
  const [countdownMs, setCountdownMs] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSeats(false);
  }, [fetchSeats]);

  useEffect(() => {
    if (!theatreStatus.housefull || !theatreStatus.resetAt) {
      setCountdownMs(null);
      return;
    }

    const targetTime = new Date(theatreStatus.resetAt).getTime();
    let triggeredRefresh = false;

    const updateTimer = () => {
      const remaining = targetTime - Date.now();
      setCountdownMs(Math.max(0, remaining));
      if (remaining <= 0 && !triggeredRefresh) {
        triggeredRefresh = true;
        fetchSeats(false);
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [theatreStatus, fetchSeats]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSelect = async (seatId) => {
    setActionError("");

    if (selectedSeats.includes(seatId)) {
      const unlocked = await unlockSeat(seatId);
      if (unlocked) {
        setSelectedSeats((prev) => prev.filter((id) => id !== seatId));
      } else {
        setActionError(`Could not release seat ${seatId}.`);
      }
      return;
    }

    const lockedSeat = await lockSeat(seatId);
    if (lockedSeat) {
      setSelectedSeats((prev) => [...prev, seatId]);
    } else {
      setActionError(`Seat ${seatId} is no longer available.`);
      fetchSeats(false);
    }
  };

  const selectedSeatObjects = seats.filter((seat) =>
    selectedSeats.includes(seat.seatId)
  );
  const selectedSeatPrices = selectedSeatObjects.map((seat) => seat.price);
  const total = selectedSeatPrices.reduce((sum, price) => sum + price, 0);
  const priceBreakdown =
    selectedSeatPrices.length > 0 ? selectedSeatPrices.join(" + ") : "0";

  const availableCount = seats.filter((s) => s.status === "available").length;
  const lockedCount = seats.filter((s) => s.status === "locked").length;
  const bookedCount = seats.filter((s) => s.status === "booked").length;
  const isHousefull = seats.length > 0 && bookedCount === seats.length;
  const startingPrice =
    seats.length > 0 ? Math.min(...seats.map((s) => s.price)) : 0;

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1 className="brand">
            Seat<span className="brand-accent">IRL</span>
          </h1>
          {user?.email && <div className="muted">{user.email}</div>}
        </div>
        <div className="topbar-actions">
          <ThemeToggle />
          <button className="btn" onClick={() => navigate("/bookings")}>
            My Bookings
          </button>
          {user && (
            <button
              className="btn"
              onClick={async () => {
                await signOut(auth);
                navigate("/login");
              }}
            >
              Logout
            </button>
          )}
        </div>
      </header>

      <section className="hero-banner">
        <div>
          <div className="hero-badge">
            <span className="pulse-dot" />
            Live Booking Open
          </div>
          <h2 className="hero-title">
            Grab the Best Seats Before They&apos;re Gone!
          </h2>
          <p className="hero-subtitle">
            Real-time 2-minute seat holds, gold premium rows, and instant
            checkout — pick your spot while it&apos;s still open.
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-pill">
            <div className="stat-value stat-available">{availableCount}</div>
            <div className="stat-label">Available</div>
          </div>
          <div className="stat-pill">
            <div className="stat-value stat-warning">{lockedCount}</div>
            <div className="stat-label">On Hold</div>
          </div>
          <div className="stat-pill">
            <div className="stat-value stat-booked">{bookedCount}</div>
            <div className="stat-label">Booked</div>
          </div>
          <div className="stat-pill">
            <div className="stat-value stat-gold">
              {startingPrice > 0 ? `₹${startingPrice}` : "—"}
            </div>
            <div className="stat-label">From</div>
          </div>
        </div>
      </section>

      {isHousefull && (
        <div className="housefull-banner" role="status">
          <div>
            <div className="housefull-title">HOUSEFULL — Next Show Opening Soon!</div>
            <p className="muted" style={{ margin: 0 }}>
              All {seats.length} seats are currently booked. Past bookings stay
              safe in history, and seats will reopen automatically.
            </p>
          </div>
          <div className="housefull-timer">
            <span className="subtle">Resets in</span>
            <div className="housefull-clock">
              {countdownMs !== null ? formatCountdown(countdownMs) : "--:--"}
            </div>
          </div>
        </div>
      )}

      {(error || actionError) && (
        <div className="alert alert-error">
          {error || actionError}
          {error && (
            <button
              className="btn"
              style={{ marginLeft: "12px", padding: "4px 10px" }}
              onClick={() => fetchSeats(true)}
            >
              Retry
            </button>
          )}
        </div>
      )}

      <div className="card">
        <h2 style={{ marginBottom: "6px" }}>Select Your Seats</h2>
        <p className="muted" style={{ marginBottom: "20px" }}>
          Click an available seat to hold it for 2 minutes. Click a selected
          seat again to release it.
        </p>

        {loading ? (
          <p className="muted" style={{ textAlign: "center", padding: "40px 0" }}>
            Loading seats...
          </p>
        ) : seats.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p className="muted">No seats available in the database yet.</p>
            <button className="btn" onClick={() => fetchSeats(true)}>
              Refresh
            </button>
          </div>
        ) : (
          <SeatGrid
            seats={seats}
            selectedSeats={selectedSeats}
            onSelect={handleSelect}
          />
        )}
      </div>

      <div className="card summary-bar">
        <div>
          <div style={{ fontWeight: 600, marginBottom: "4px" }}>
            Selected Seats:{" "}
            {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
          </div>
          <div className="muted">
            Price Breakdown: ₹{priceBreakdown}
            {selectedSeatPrices.length > 0 && ` = ₹${total}`}
          </div>
          <div className="demo-note">
            Note: Payment is just a demo — no real money will be charged.
          </div>
        </div>

        <button
          className="btn btn-primary"
          disabled={selectedSeats.length === 0}
          onClick={() =>
            navigate("/payment", {
              state: { selectedSeats },
            })
          }
        >
          Proceed to Payment {selectedSeats.length > 0 ? `(₹${total})` : ""}
        </button>
      </div>
    </div>
  );
};

export default Seats;
