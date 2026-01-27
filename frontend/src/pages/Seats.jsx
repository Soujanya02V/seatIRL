import { useState } from "react";
import seatsData from "../data/seats";
import SeatGrid from "../components/SeatGrid";

const Seats = () => {
  const [seats, setSeats] = useState(seatsData);
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSelect = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const total = seats
    .filter((seat) => selectedSeats.includes(seat.id))
    .reduce((sum, seat) => sum + seat.price, 0);


    const selectedSeatPrices = seats
  .filter((seat) => selectedSeats.includes(seat.id))
  .map((seat) => seat.price);

const priceBreakdown =
  selectedSeatPrices.length > 0
    ? selectedSeatPrices.join(" + ")
    : "0";

  return (
    <div style={{ padding: "20px" }}>
      <h2>SeatIRL </h2>

      <SeatGrid 
      seats={seats} 
      selectedSeats={selectedSeats}
      onSelect={handleSelect} />

      <h3>Selected Seats: {selectedSeats.join(", ") || "None"}</h3>
      <h3>
  Price Breakdown: ₹{priceBreakdown}
  {selectedSeatPrices.length > 0 && ` = ₹${total}`}
</h3>

    </div>
  );
};

export default Seats;
