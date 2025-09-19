import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <div className="w-64 h-screen bg-gray-800 text-white fixed p-6">
            <h1 className="text-2xl font-bold mb-6">Tracker</h1>
            <nav className="flex flex-col gap-3">
                <Link to="/" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
                <Link to="/employees" className="hover:bg-gray-700 p-2 rounded">Employees</Link>
                <Link to="/attendance" className="hover:bg-gray-700 p-2 rounded">Attendance</Link>
                <Link to="/shifts" className="hover:bg-gray-700 p-2 rounded">Shifts</Link>
                <Link to="/meetings" className="hover:bg-gray-700 p-2 rounded">Meetings</Link>
                <Link to="/leaves" className="hover:bg-gray-700 p-2 rounded">Leaves</Link>
                <Link to="/calendar" className="hover:bg-gray-700 p-2 rounded">Calendar</Link>
            </nav>
        </div>
    )
}
