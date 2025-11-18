import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PublicFlightBoard from "@/pages/PublicFlightBoard";
import AdminDashboard from "@/pages/AdminDashboard";
import FlightManagement from "@/pages/FlightManagement";
import AirlineManagement from "@/pages/AirlineManagement";
import GateManagement from "@/pages/GateManagement";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicFlightBoard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/flights" element={<FlightManagement />} />
          <Route path="/admin/airlines" element={<AirlineManagement />} />
          <Route path="/admin/gates" element={<GateManagement />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;