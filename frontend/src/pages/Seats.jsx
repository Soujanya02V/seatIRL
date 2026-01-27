import { useContext, useState } from "react";
import { SeatContext } from "../context/SeatContext";
import SeatGrid from "../components/SeatGrid";
import { useNavigate } from "react-router-dom";

const Seats = () => {
  
  const { seats } = useContext(SeatContext);

  
  const [selectedSeats, setSelectedSeats] = useState([]);

  const navigate = useNavigate();

  const handleSelect = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter((id) => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  
  const selectedSeatPrices = seats
    .filter((seat) => selectedSeats.includes(seat.id))
    .map((seat) => seat.price);

  const total = selectedSeatPrices.reduce((sum, price) => sum + price, 0);

  const priceBreakdown =
    selectedSeatPrices.length > 0
      ? selectedSeatPrices.join(" + ")
      : "0";

  return (
    <div style={{ padding: "20px" }}>
      <h2>SeatIRL 🎟️</h2>

      <SeatGrid
        seats={seats}
        selectedSeats={selectedSeats}
        onSelect={handleSelect}
      />

      <h3>Selected Seats: {selectedSeats.join(", ") || "None"}</h3>

      <h3>
        Price Breakdown: ₹{priceBreakdown}
        {selectedSeatPrices.length > 0 && ` = ₹${total}`}
      </h3>

      <button
        disabled={selectedSeats.length === 0}
        onClick={() =>
          navigate("/payment", {
            state: {
              selectedSeats,
            },
          })
        }
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: selectedSeats.length === 0 ? "not-allowed" : "pointer",
        }}
      >
        Proceed to Payment
      </button>
    </div>
  );
};

export default Seats;
