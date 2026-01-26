const Seat = ({ seat, onSelect }) => {
  const isBooked = seat.status === "booked";

  return (
    <button
      disabled={isBooked}
      onClick={() => onSelect(seat.id)}
      style={{
        width: "40px",
        height: "40px",
        margin: "6px",
        backgroundColor: isBooked ? "#e74c3c" : "#2ecc71",
        border: "none",
        borderRadius: "6px",
        cursor: isBooked ? "not-allowed" : "pointer",
        color: "#fff",
      }}
    >
      {seat.id}
    </button>
  );
};

export default Seat;
