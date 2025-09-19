import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Shifts from "./pages/Shifts";
import Meetings from "./pages/Meetings";
import Leaves from "./pages/Leaves";
import CalendarPage from "./pages/Calendar";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/shifts" element={<Shifts />} />
        <Route path="/meetings" element={<Meetings />} />
        <Route path="/leaves" element={<Leaves />} />
        <Route path="/calendar" element={<CalendarPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
