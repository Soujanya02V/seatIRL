import { useLocation, useNavigate } from "react-router-dom";

const Payment = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <h2>No booking data found</h2>;
  }

  const { selectedSeats, seats } = state;

  const selectedSeatObjects = seats.filter((seat) =>
    selectedSeats.includes(seat.id)
  );

  const total = selectedSeatObjects.reduce(
    (sum, seat) => sum + seat.price,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment 💳</h2>

      <h3>Seats:</h3>
      <p>
        {selectedSeatObjects
          .map((seat) => `${seat.id} (₹${seat.price})`)
          .join(" + ")}
      </p>

      <h3>Total: ₹{total}</h3>

      <button
        onClick={() => {
          alert("Payment Successful 🎉 (Mock)");
          navigate("/");
        }}
        style={{ marginTop: "20px", padding: "10px 20px" }}
      >
        Pay Now
      </button>
    </div>
  );
};

export default Payment;
