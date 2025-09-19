import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import useAttendance from "../hooks/useAttendance";

// const attendanceData = [
//     { id: 1, name: "Alice", login: "09:00", logout: "15:30", workingHours: 6, halfDay: true },
//     { id: 2, name: "Bob", login: "09:30", logout: "17:30", workingHours: 8, halfDay: false },
//     { id: 3, name: "Charlie", login: "10:00", logout: "16:00", workingHours: 6, halfDay: true },
// ];


export default function Attendance() {

    const { attendance, loading, error } = useAttendance();



    return (
        <div> <Sidebar />
            <Navbar />
            <div className="ml-64 p-6">
                <h2 className="text-xl font-bold mb-4">Daily Attendance</h2>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="text-center py-10">Loading attendance...</div>
                    ) : error ? (
                        <div className="text-red-500 text-center py-10">
                            Error fetching attendance
                        </div>
                    ) : (
                        <table className="min-w-full bg-white border rounded-lg">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="py-2 px-4 border">Employee</th>
                                    <th className="py-2 px-4 border">Login</th>
                                    <th className="py-2 px-4 border">Logout</th>
                                    <th className="py-2 px-4 border">Working Hours</th>
                                </tr>
                            </thead>
                            <tbody>
                                {attendance.map((item) => (
                                    <tr key={item.id} className={item.halfDay ? "bg-yellow-100" : ""}>
                                        <td className="py-2 px-4 border">{item.employee.name}</td>
                                        <td className="py-2 px-4 border">{new Date(item.loginTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                                        <td className="py-2 px-4 border">{item.logoutTime
                                            ? new Date(item.logoutTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                            : "-"}</td>
                                        <td className="py-2 px-4 border">{item.workingHours} hrs</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>)}
                </div>
            </div>
        </div>
    );
}
