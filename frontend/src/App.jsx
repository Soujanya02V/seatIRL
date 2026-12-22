import { BrowserRouter, Routes, Route } from "react-router-dom";
import Seats from "./pages/Seats";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";
import SeatProvider from "./context/SeatContext";
import BookingProvider from "./context/BookingContext";
import ThemeProvider from "./context/ThemeContext";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <ThemeProvider>
      <SeatProvider>
        <BookingProvider>
          <BrowserRouter>
            <Routes>
              {/* PUBLIC ROUTE */}
              <Route path="/login" element={<Login />} />

              {/* PROTECTED ROUTES */}
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Seats />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/payment"
                element={
                  <ProtectedRoute>
                    <Payment />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/bookings"
                element={
                  <ProtectedRoute>
                    <MyBookings />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </BrowserRouter>
        </BookingProvider>
      </SeatProvider>
    </ThemeProvider>
  );
}

export default App;
