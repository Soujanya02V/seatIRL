import { useEffect, useRef } from "react";

const COLORS = [
  "var(--primary-red)",
  "var(--accent-gold)",
  "var(--success)",
  "var(--warning)",
  "var(--seat-premium)",
  "var(--text-primary)",
];

const PIECES = Array.from({ length: 42 }, (_, index) => {
  const angle = ((index * 137.5) % 360) * (Math.PI / 180);
  const spread = 140 + ((index * 37) % 240);
  const dx = Math.cos(angle) * spread;
  const dy = Math.sin(angle) * spread - 120;
  const rot = (index % 2 === 0 ? 1 : -1) * (240 + ((index * 53) % 420));
  const delay = (index % 10) * 0.04;
  const duration = 1.6 + (index % 5) * 0.25;
  const isPopcorn = index % 4 === 0;
  const isTicket = index === 3 || index === 19 || index === 31;

  return {
    id: index,
    dx: `${Math.round(dx)}px`,
    dy: `${Math.round(dy)}px`,
    rot: `${rot}deg`,
    delay: `${delay.toFixed(2)}s`,
    duration: `${duration.toFixed(2)}s`,
    color: COLORS[index % COLORS.length],
    symbol: isTicket ? "🎟️" : isPopcorn ? "🍿" : null,
    size: isPopcorn || isTicket ? "1.35rem" : `${7 + (index % 6)}px`,
  };
});

const CelebrationOverlay = ({
  selectedSeats,
  total,
  onViewBookings,
  onBookMore,
}) => {
  const onViewBookingsRef = useRef(onViewBookings);

  useEffect(() => {
    onViewBookingsRef.current = onViewBookings;
  }, [onViewBookings]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onViewBookingsRef.current();
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="celebration-overlay" role="dialog" aria-modal="true">
      <div className="burst-stage" aria-hidden="true">
        {PIECES.map((piece) =>
          piece.symbol ? (
            <span
              key={piece.id}
              className="burst-piece burst-emoji"
              style={{
                "--dx": piece.dx,
                "--dy": piece.dy,
                "--rot": piece.rot,
                "--delay": piece.delay,
                "--duration": piece.duration,
                fontSize: piece.size,
              }}
            >
              {piece.symbol}
            </span>
          ) : (
            <span
              key={piece.id}
              className="burst-piece burst-confetti"
              style={{
                "--dx": piece.dx,
                "--dy": piece.dy,
                "--rot": piece.rot,
                "--delay": piece.delay,
                "--duration": piece.duration,
                backgroundColor: piece.color,
                width: piece.size,
                height: `calc(${piece.size} * 1.6)`,
              }}
            />
          )
        )}
      </div>

      <div className="card celebration-card">
        <div className="popcorn-hero" aria-hidden="true">
          🍿
        </div>
        <div className="celebration-badge">Booking Confirmed</div>
        <h2 style={{ marginBottom: "8px" }}>Enjoy the Show!</h2>
        <p className="muted" style={{ marginBottom: "14px" }}>
          Your seats are locked in and ready.
        </p>

        <div className="celebration-details">
          <div>
            <span className="subtle">Seats</span>
            <div style={{ fontWeight: 700 }}>{selectedSeats.join(", ")}</div>
          </div>
          <div>
            <span className="subtle">Paid (Demo)</span>
            <div style={{ fontWeight: 700, color: "var(--accent-gold)" }}>
              ₹{total}
            </div>
          </div>
        </div>

        <div className="celebration-progress" aria-hidden="true">
          <div className="celebration-progress-bar" />
        </div>

        <div className="btn-row" style={{ marginTop: "16px" }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            onClick={onViewBookings}
          >
            View My Bookings
          </button>
          <button
            type="button"
            className="btn"
            style={{ flex: 1 }}
            onClick={onBookMore}
          >
            Book More
          </button>
        </div>
      </div>
    </div>
  );
};

export default CelebrationOverlay;
