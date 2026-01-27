import { BrowserRouter, Routes, Route } from "react-router-dom";
import Seats from "./pages/Seats";
import Payment from "./pages/Payment";
import { SeatProvider } from "./context/SeatContext";
function App() {
  return (
     <SeatProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Seats />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </BrowserRouter>
    </SeatProvider>
  );
}

export default App;
