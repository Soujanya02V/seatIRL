import { BrowserRouter, Routes, Route } from "react-router-dom";
import Seats from "./pages/Seats";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";
import  SeatProvider  from "./context/SeatContext";
import  BookingProvider  from "./context/BookingContext";
import Login from "./pages/Login";
function App() {
  return (
    <SeatProvider>
      <BookingProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Seats />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </BookingProvider>
    </SeatProvider>
  );
}

export default App;
