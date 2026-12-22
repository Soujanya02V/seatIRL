const Seat = ({ seat, isSelected, onSelect }) => {
  const isBooked = seat.status === "booked";
  const isLockedByOther = seat.status === "locked" && !isSelected;
  const isPremium = seat.price >= 300;
  const isDisabled = isBooked || isLockedByOther;

  let seatClass = isPremium ? "seat-premium" : "seat-available";
  if (isSelected) seatClass = "seat-selected";
  else if (isBooked) seatClass = "seat-booked";
  else if (isLockedByOther) seatClass = "seat-locked";

  const statusLabel = isSelected
    ? "Selected (click to deselect)"
    : isBooked
    ? "Booked"
    : isLockedByOther
    ? "On hold"
    : isPremium
    ? "Premium available"
    : "Available";

  return (
    <button
      type="button"
      className={`seat-btn ${seatClass}`}
      disabled={isDisabled}
      onClick={() => onSelect(seat.seatId)}
      title={`${seat.seatId} — ₹${seat.price} (${statusLabel})`}
      aria-label={`Seat ${seat.seatId}, ₹${seat.price}, ${statusLabel}`}
    >
      {seat.number}
    </button>
  );
};

export default Seat;
