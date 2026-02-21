import { useContext, useState, useEffect } from "react";
import { SeatContext } from "../context/SeatContext";
import SeatGrid from "../components/SeatGrid";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { onAuthStateChanged } from "firebase/auth";
const Seats = () => {
  const { seats, lockSeat} = useContext(SeatContext);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();
const [user, setUser] = useState(null);

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });

  return () => unsubscribe();
}, []);
const handleSelect = async (seatId) => {
  if (selectedSeats.includes(seatId)) return;

  const lockedSeat = await lockSeat(seatId);

  
  if (lockedSeat) {
    setSelectedSeats((prev) => [...prev, seatId]);
  }
};

  const selectedSeatPrices = seats
    .filter((seat) => selectedSeats.includes(seat.seatId))
    .map((seat) => seat.price);

  const total = selectedSeatPrices.reduce((sum, price) => sum + price, 0);

  const priceBreakdown =
    selectedSeatPrices.length > 0
      ? selectedSeatPrices.join(" + ")
      : "0";

  return (
    <div style={{ padding: "20px" }}>
       

      <h2>SeatIRL 🎟️</h2>
      {user && (
  <button
    onClick={async () => {
      await signOut(auth);
      navigate("/login");
    }}
    style={{
      marginBottom: "20px",
      padding: "6px 12px",
      cursor: "pointer",
    }}
  >
    Logout
  </button>
)}
      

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
            state: { selectedSeats },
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
      <button
  onClick={() => navigate("/bookings")}
  style={{
    marginBottom: "20px",
    padding: "8px 14px",
    cursor: "pointer",
  }}
>
  📘 My Bookings
</button>

{/* <button
  onClick={async () => {
    await fetch(
      `${import.meta.env.VITE_BACKEND_URI}/api/seats/reset`,
      { method: "PATCH" }
    );
    await fetch(
      `${import.meta.env.VITE_BACKEND_URI}/api/bookings/reset`,
      { method: "DELETE" }
    );
    window.location.reload();
  }}
  style={{
    marginLeft: "10px",
    padding: "8px 14px",
    backgroundColor: "#eee",
    cursor: "pointer",
  }}
>
  🔄 Reset All (Dev)
</button> */}


    </div>
  );
};

export default Seats;
