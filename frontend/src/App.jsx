import { BrowserRouter, Routes, Route } from "react-router-dom";
import Seats from "./pages/Seats";
import Payment from "./pages/Payment";
import MyBookings from "./pages/MyBookings";
import SeatProvider from "./context/SeatContext";
import BookingProvider from "./context/BookingContext";
import ThemeProvider from "./context/ThemeContext";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";

function App() {
  return (
    <ThemeProvider>
      <SeatProvider>
        <BookingProvider>
          <BrowserRouter>
            <div className="app-shell">
              <main className="app-main">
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
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </BookingProvider>
      </SeatProvider>
    </ThemeProvider>
  );
}

export default App;
