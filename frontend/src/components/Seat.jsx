const Seat = ({ seat, isSelected, onSelect }) => {
  const isBooked = seat.status === "booked";

  let bgColor = "#2ecc71"; 

  if (isBooked) bgColor = "#e74c3c"; 
  else if (isSelected) bgColor = "#f1c40f"; 

  return (
    <button
      disabled={isBooked}
      onClick={() => onSelect(seat.id)}
      style={{
        width: "40px",
        height: "40px",
        margin: "6px",
        backgroundColor: bgColor,
        border: "none",
        borderRadius: "6px",
        cursor: isBooked ? "not-allowed" : "pointer",
        color: "#000",
        fontWeight: "bold",
      }}
    >
      {seat.id}
    </button>
  );
};

export default Seat;
