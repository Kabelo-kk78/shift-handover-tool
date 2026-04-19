import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ShiftForm from "./components/ShiftForm";
import HistoryView from "./components/HistoryView";
import Dashboard from "./components/Dashboard";
import PrintView from "./components/PrintView";
import EquipmentTimeline from "./components/EquipmentTimeline";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/form" element={<ShiftForm />} />
        <Route path="/history" element={<HistoryView />} />
        <Route path="/print" element={<PrintView />} />
        <Route path="/timeline" element={<EquipmentTimeline />} />
      </Routes>
    </Router>
  );
}

export default App;
