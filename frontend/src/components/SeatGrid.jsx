import Seat from "./Seat";

const TIERS = [
  {
    name: "Classic",
    price: 150,
    isPremium: false,
    match: (seat) => seat.price < 200,
  },
  {
    name: "Executive",
    price: 200,
    isPremium: false,
    match: (seat) => seat.price >= 200 && seat.price < 300,
  },
  {
    name: "Premium Recliner",
    price: 300,
    isPremium: true,
    match: (seat) => seat.price >= 300,
  },
];

const renderWing = (wingSeats, selectedSeats, onSelect) => (
  <div className="seat-wing">
    {wingSeats.map((seat) => (
      <Seat
        key={seat.seatId}
        seat={seat}
        isSelected={selectedSeats.includes(seat.seatId)}
        onSelect={onSelect}
      />
    ))}
  </div>
);

const SeatGrid = ({ seats, selectedSeats, onSelect }) => {
  const groupedByRow = seats.reduce((acc, seat) => {
    acc[seat.row] = acc[seat.row] || [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  const rows = Object.keys(groupedByRow).sort();

  const sections = TIERS.map((tier) => {
    const tierRows = rows
      .filter((row) => groupedByRow[row][0] && tier.match(groupedByRow[row][0]))
      .map((row) => ({
        row,
        seats: [...groupedByRow[row]].sort((a, b) => a.number - b.number),
      }));

    return { ...tier, rows: tierRows };
  }).filter((section) => section.rows.length > 0);

  return (
    <div className="theatre-wrapper">
      <div className="screen-wrap">
        <div className="screen-arc" />
        <div className="screen-label">ALL EYES THIS WAY — SCREEN</div>
      </div>

      <div className="theatre-scroll">
        <div className="theatre-hall">
          {sections.map((section) => (
            <div key={section.name} className="tier-section">
              <div
                className={`tier-header ${
                  section.isPremium ? "tier-header-premium" : ""
                }`}
              >
                <span className="tier-name">{section.name}</span>
                <span className="tier-price">₹{section.price}</span>
              </div>

              <div className="seat-rows">
                {section.rows.map(({ row, seats: rowSeats }) => {
                  const hasAisles = rowSeats.length >= 10;
                  const leftWing = hasAisles ? rowSeats.slice(0, 3) : rowSeats;
                  const centerWing = hasAisles ? rowSeats.slice(3, -3) : [];
                  const rightWing = hasAisles ? rowSeats.slice(-3) : [];

                  return (
                    <div key={row} className="seat-row">
                      <span
                        className={`row-letter ${
                          section.isPremium ? "row-tier-premium" : ""
                        }`}
                      >
                        {row}
                      </span>

                      <div className="row-layout">
                        {renderWing(leftWing, selectedSeats, onSelect)}
                        {hasAisles && <div className="aisle-gap" />}
                        {hasAisles &&
                          renderWing(centerWing, selectedSeats, onSelect)}
                        {hasAisles && <div className="aisle-gap" />}
                        {hasAisles &&
                          renderWing(rightWing, selectedSeats, onSelect)}
                      </div>

                      <span
                        className={`row-letter ${
                          section.isPremium ? "row-tier-premium" : ""
                        }`}
                      >
                        {row}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="hall-footer">
            <span className="exit-marker">← EXIT</span>
            <span className="subtle">BACK OF AUDITORIUM</span>
            <span className="exit-marker">EXIT →</span>
          </div>
        </div>
      </div>

      <div className="legend">
        <span className="legend-item">
          <span
            className="legend-dot"
            style={{ background: "var(--seat-available)" }}
          />
          Available
        </span>
        <span className="legend-item">
          <span
            className="legend-dot"
            style={{ background: "var(--seat-premium)" }}
          />
          Premium Recliner
        </span>
        <span className="legend-item">
          <span
            className="legend-dot"
            style={{ background: "var(--seat-selected)" }}
          />
          Selected
        </span>
        <span className="legend-item">
          <span
            className="legend-dot"
            style={{ background: "var(--warning)" }}
          />
          On Hold
        </span>
        <span className="legend-item">
          <span
            className="legend-dot"
            style={{ background: "var(--seat-booked)" }}
          />
          Booked
        </span>
      </div>
    </div>
  );
};

export default SeatGrid;
