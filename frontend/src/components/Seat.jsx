const Seat = ({ seat, isSelected, onSelect }) => {
  const isUnavailable = seat.status !== "available";

  let bgColor = "#2ecc71"; // available (green)

  if (seat.status === "booked") bgColor = "#e74c3c"; // booked (red)
  else if (seat.status === "locked") bgColor = "#f39c12"; // locked (orange)
  else if (isSelected) bgColor = "#f1c40f"; // selected (yellow)

  return (
    <button
      disabled={isUnavailable}
      onClick={() => onSelect(seat.seatId)}
      style={{
        width: "40px",
        height: "40px",
        margin: "6px",
        backgroundColor: bgColor,
        border: "none",
        borderRadius: "6px",
        cursor: isUnavailable ? "not-allowed" : "pointer",
        color: "#000",
        fontWeight: "bold",
      }}
    >
      {seat.seatId}
    </button>
  );
};

export default Seat;
