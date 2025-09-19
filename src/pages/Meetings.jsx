import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useMeetings } from "../hooks/useMeetings";
import dayjs from "dayjs";


export default function Meetings() {
    const { meetings, loading, error } = useMeetings();

    return (
        <div> <Sidebar Leaves />
            <Navbar />
            <div className="ml-64 p-4">
                <h2 className="text-xl font-bold mb-4">Team Meetings</h2>
                {loading ? (
                    <div className="text-center py-10">Loading meetings...</div>
                ) : error ? (
                    <div className="text-red-500 text-center py-10">
                        Error fetching meetings
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {meetings.map((item) => (
                            <div key={item.id} className="p-4 border rounded-lg shadow-sm bg-white">
                                <h3 className="font-semibold">{item.title}</h3>
                                <p className="text-gray-600 font-medium">
                                    {dayjs(item.meetingDate).format("MMM DD, YYYY")}
                                </p>
                                <p className="text-gray-600">
                                    {dayjs(`${item.meetingDate}T${item.startTime}`).format("hh:mm A")} -{" "}
                                    {dayjs(`${item.meetingDate}T${item.endTime}`).format("hh:mm A")}
                                </p>
                                {item.employees && item.employees.length > 0 && (
                                    <div className="mt-2">
                                        <p className="font-medium text-gray-700">Employees:</p>
                                        <ul className="list-disc list-inside text-gray-600">
                                            {item.employees.map((emp) => (
                                                <li key={emp.id}>{emp.name}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>)}
            </div>
        </div>
    );
}
