import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useShifts } from "../hooks/useShifts";
import dayjs from "dayjs";



export default function Shifts() {
    const { shifts, loading, error } = useShifts();

    return (
        <div> <Sidebar Leaves />
            <Navbar />
            <div className="ml-64 p-4">
                <h2 className="text-xl font-bold mb-4">Shift Tracking</h2>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="text-center py-10">Loading shifts...</div>
                    ) : error ? (
                        <div className="text-red-500 text-center py-10">
                            Error fetching shifts
                        </div>
                    ) : (
                        <table className="min-w-full bg-white border rounded-lg">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="py-2 px-4 border">Employee</th>
                                    <th className="py-2 px-4 border">Shift</th>
                                    <th className="py-2 px-4 border">Start</th>
                                    <th className="py-2 px-4 border">End</th>
                                </tr>
                            </thead>
                            <tbody>
                                {shifts.map((item) => (
                                    <tr key={item.id}>
                                        <td className="py-2 px-4 border">{item.employee?.name}</td>
                                        <td className="py-2 px-4 border">{item.shiftDate}</td>
                                        <td className="py-2 px-4 border"> {dayjs(`${item.shiftDate}T${item.shiftStart}`).format("hh:mm A")}</td>
                                        <td className="py-2 px-4 border">{dayjs(`${item.shiftDate}T${item.shiftEnd}`).format("hh:mm A")}</td>


                                    </tr>
                                ))}
                            </tbody>
                        </table>)}
                </div>
            </div>
        </div>
    );
}
