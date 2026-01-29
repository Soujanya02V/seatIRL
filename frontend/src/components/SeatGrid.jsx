import Seat from "./Seat";

const SeatGrid = ({ seats, selectedSeats, onSelect }) => {
  const groupedSeats = seats.reduce((acc, seat) => {
    acc[seat.row] = acc[seat.row] || [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  return (
    <div>
      {Object.keys(groupedSeats).map((row) => (
        <div key={row} style={{ marginBottom: "10px" }}>
          <strong>{row}</strong>
          <div>
            {groupedSeats[row].map((seat) => (
              <Seat
                key={seat.seatId}
                seat={seat}
                isSelected={selectedSeats.includes(seat.seatId)}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeatGrid;
