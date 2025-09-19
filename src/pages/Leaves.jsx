import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useLeaves } from "../hooks/useLeaves";

// const leaveData = [
//     { id: 1, name: "Alice", type: "PTO", from: "2025-09-15", to: "2025-09-16" },
//     { id: 2, name: "Bob", type: "Sick", from: "2025-09-17", to: "2025-09-17" },
//     { id: 3, name: "Charlie", type: "PTO", from: "2025-09-18", to: "2025-09-19" },
// ];

export default function Leaves() {

    const { leaves, loading, error } = useLeaves();

    return (
        <div> <Sidebar Leaves />
            <Navbar />
            <div className="ml-64 p-4">
                <h2 className="text-xl font-bold mb-4">Leaves</h2>
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="text-center py-10">Loading leaves...</div>
                    ) : error ? (
                        <div className="text-red-500 text-center py-10">
                            Error fetching leaves
                        </div>
                    ) : (
                        <table className="min-w-full bg-white border rounded-lg">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="py-2 px-4 border">Employee</th>
                                    <th className="py-2 px-4 border">Type</th>
                                    <th className="py-2 px-4 border">From</th>
                                    <th className="py-2 px-4 border">To</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leaves.map((item) => (
                                    <tr key={item.id} className={item.leaveType === "PTO" ? "bg-green-100" : "bg-red-100"}>
                                        <td className="py-2 px-4 border">{item.employee.name}</td>
                                        <td className="py-2 px-4 border">{item.leaveType}</td>
                                        <td className="py-2 px-4 border">{item.startDate}</td>
                                        <td className="py-2 px-4 border">{item.endDate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>)}
                </div>
            </div>
        </div>
    );
}
