import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Card from "../components/Card";
import { useShifts } from "../hooks/useShifts";
import { useLeaves } from "../hooks/useLeaves";
import { useMeetings } from "../hooks/useMeetings";
import useAttendance from "../hooks/useAttendance";

export default function Dashboard() {
    const { attendance, loading: attendanceLoading } = useAttendance();
    const { shifts, loading: shiftsLoading } = useShifts();
    const { leaves, loading: leavesLoading } = useLeaves();
    const { meetings, loading: meetingsLoading } = useMeetings();

    // Compute KPI values
    const todaysDate = new Date().toISOString().split("T")[0];

    const todaysAttendance = attendance.filter(
        (a) => new Date(a.loginTime).toISOString().split("T")[0] === todaysDate
    ).length;

    const ongoingShifts = shifts.filter((s) => {
        const now = new Date();
        const start = new Date(`${s.shiftDate}T${s.shiftStart}`);
        const end = new Date(`${s.shiftDate}T${s.shiftEnd}`);
        return now >= start && now <= end;
    }).length;

    const halfDays = attendance.filter(
        (a) =>
            new Date(a.loginTime).toISOString().split("T")[0] === todaysDate &&
            a.workingHours < 6.5
    ).length;

    const todaysMeetings = meetings.filter(
        (m) => m.meetingDate === todaysDate
    ).length;

    const ptoLeaves = leaves.filter(
        (l) =>
            l.leaveType === "PTO" &&
            new Date(l.startDate) <= new Date(todaysDate) &&
            new Date(l.endDate) >= new Date(todaysDate)
    ).length;

    const sickLeaves = leaves.filter(
        (l) =>
            l.leaveType === "Sick" &&
            new Date(l.startDate) <= new Date(todaysDate) &&
            new Date(l.endDate) >= new Date(todaysDate)
    ).length;

    // Show loading state if any API is still loading
    const isLoading =
        attendanceLoading || shiftsLoading || leavesLoading || meetingsLoading;

    return (
        <div>
            <Sidebar />
            <Navbar />
            <div className="ml-64 p-6 grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                {isLoading ? (
                    <p className="col-span-3 text-center py-10">Loading KPIs...</p>
                ) : (
                    <>
                        <Card title="Today's Attendance" value={todaysAttendance} />
                        <Card title="Ongoing Shifts" value={ongoingShifts} />
                        <Card title="Half Days" value={halfDays} />
                        <Card title="Team Meetings" value={todaysMeetings} />
                        <Card title="PTO Leaves" value={ptoLeaves} />
                        <Card title="Sick Leaves" value={sickLeaves} />
                    </>
                )}
            </div>
        </div>
    );
}
