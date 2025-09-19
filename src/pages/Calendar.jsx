import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import dayjs from "dayjs";
import "react-big-calendar/lib/css/react-big-calendar.css";
import moment from 'moment';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import useAttendance from "../hooks/useAttendance";
import { useLeaves } from "../hooks/useLeaves";
import { useMeetings } from "../hooks/useMeetings";
import { useState } from "react";
import EventDetailsModal from "../components/EventDetailsModal";
import useEmployees from "../hooks/useEmployees";

dayjs.extend(isSameOrBefore);

const localizer = momentLocalizer(moment);

// const events = [
//     { title: "Team Meeting", start: new Date(), end: new Date(), allDay: false },
//     { title: "John Login", start: new Date(), end: new Date(), allDay: false },
// ];

export default function CalendarPage() {
    const { attendance } = useAttendance();
    const { leaves } = useLeaves();
    const { meetings } = useMeetings();
    const { employees } = useEmployees();
    const [selectedEmployee, setSelectedEmployee] = useState("all");
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [currentView, setCurrentView] = useState(Views.MONTH);
    // const employees = [
    //     { value: "all", label: "All Employees" },
    //     { value: 2, label: "John Doe" },
    //     { value: 3, label: "Priya Singh" },
    // ];

    function buildAdminEvents({ attendance, leaves, meetings }) {
        const grouped = {};

        // Attendance
        attendance.forEach((a) => {
            console.log(a, "LOOOO")
            const day = new Date(a.loginTime).toISOString().split("T")[0];
            if (!grouped[day])
                grouped[day] = { present: 0, halfday: 0, sick: 0, pto: 0, meetings: 0 };

            if (a.workingHours >= 6.5) grouped[day].present++;
            else grouped[day].halfday++;
        });

        // Leaves
        leaves.forEach((l) => {
            let current = new Date(l.startDate);
            const end = new Date(l.endDate);

            while (current <= end) {
                const day = current.toISOString().split("T")[0];
                if (!grouped[day])
                    grouped[day] = {
                        present: 0,
                        halfday: 0,
                        sick: 0,
                        pto: 0,
                        meetings: 0,
                    };

                if (l.leaveType === "Sick") grouped[day].sick++;
                if (l.leaveType === "PTO") grouped[day].pto++;
                current.setDate(current.getDate() + 1);
            }
        });

        // Meetings
        meetings.forEach((m) => {
            const day = m.meetingDate;
            if (!grouped[day])
                grouped[day] = { present: 0, halfday: 0, sick: 0, pto: 0, meetings: 0 };
            grouped[day].meetings++;
        });

        // Convert into events[]
        const adminEvents = [];
        Object.entries(grouped).forEach(([day, stats]) => {
            const baseDate = new Date(day);

            if (stats.present > 0)
                adminEvents.push({
                    id: `${day}-present`,
                    title: `✅ ${stats.present} Present`,
                    start: baseDate,
                    end: baseDate,
                    allDay: true,
                    type: "attadence"
                });

            if (stats.halfday > 0)
                adminEvents.push({
                    id: `${day}-halfday`,
                    title: `❌ ${stats.halfday} Half-day`,
                    start: baseDate,
                    end: baseDate,
                    allDay: true,
                });

            if (stats.sick > 0)
                adminEvents.push({
                    id: `${day}-sick`,
                    title: `💤 ${stats.sick} Sick Leave`,
                    start: baseDate,
                    end: baseDate,
                    allDay: true,
                    type: "leave"
                });

            if (stats.pto > 0)
                adminEvents.push({
                    id: `${day}-pto`,
                    title: `🌴 ${stats.pto} PTO`,
                    start: baseDate,
                    end: baseDate,
                    allDay: true,
                    type: "leave"
                });

            if (stats.meetings > 0)
                adminEvents.push({
                    id: `${day}-meetings`,
                    title: `📅 ${stats.meetings} Meetings`,
                    start: baseDate,
                    end: baseDate,
                    allDay: true,
                });
        });

        return adminEvents;
    }
    function buildEmployeeEvents({ attendance, leaves, meetings }, employeeId) {
        const events = [];
        // Attendance
        attendance
            .filter((a) => a.employee.id == employeeId)
            .forEach((a) => {
                const login = new Date(a.loginTime);
                const logout = new Date(a.logoutTime);

                events.push({
                    id: `attendance-${a.id}`,
                    title:
                        a.workingHours >= 6.5
                            ? `✅ Present (${a.workingHours} hrs)`
                            : `❌ Half-day (${a.workingHours} hrs)`,
                    start: login,
                    end: logout,
                    allDay: false,
                    type: "attendance",
                    employee: a.employee,
                    workingHours: a.workingHours,
                });
            });

        // Leaves
        leaves
            .filter((l) => l.employee.id == employeeId)
            .forEach((l) => {
                events.push({
                    id: `leave-${l.id}`,
                    title: l.leaveType === "Sick" ? "💤 Sick Leave" : "🌴 PTO",
                    start: new Date(l.startDate),
                    end: new Date(l.endDate),
                    allDay: true,
                    type: "leave",
                    employee: l.employee,
                    leaveType: l.leaveType,
                    reason: l.reason,
                });
            });

        // Meetings
        meetings
            .filter((m) => m.employees.some((emp) => emp.id == employeeId))
            .forEach((m) => {
                const start = new Date(`${m.meetingDate}T${m.startTime}`);
                const end = new Date(`${m.meetingDate}T${m.endTime}`);

                events.push({
                    id: `meeting-${m.id}`,
                    title: `📅 ${m.title}`,
                    start,
                    end,
                    allDay: false,
                    type: "meeting",
                    employees: m.employees, // pass full array for modal
                });
            });

        return events;
    }

    const handleEventClick = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const handleDrillDown = (date) => {
        setCurrentView("week")
    };
    const handleNavigate = (newDate, view) => {
        if (view === "month") {
            setCurrentDate(newDate);
            // onNevigate(null, newDate)
        }
    };
    const handleViewChange = (newView) => {
        setCurrentView(newView);
    };

    let events = [];
    if (selectedEmployee === "all") {
        events = buildAdminEvents({ attendance, leaves, meetings });
    } else {
        events = buildEmployeeEvents({ attendance, leaves, meetings }, selectedEmployee);
    }

    return (
        <div>
            <Sidebar />
            <Navbar />
            <div className="ml-64 p-6">


                <h2 className="text-xl font-bold mb-4">Calendar</h2>

                <div className="mb-4 flex items-center gap-4">
                    <label htmlFor="employee-select" className="font-semibold">Select Employee:</label>
                    <select
                        id="employee-select"
                        value={selectedEmployee}
                        onChange={(e) => setSelectedEmployee(e.target.value)}
                        className="border rounded px-2 py-1"
                    >
                        <option value="all" selected>All Employees</option>
                        {employees.map((emp) => (
                            <option key={emp.value} value={emp.id}>
                                {emp.name}
                            </option>
                        ))}
                    </select>
                </div>
                <Calendar
                    localizer={localizer}
                    events={events}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 500 }}
                    onSelectEvent={handleEventClick}
                    onDrillDown={handleDrillDown}
                    views={{ month: true, week: true, day: true }}
                    view={currentView}
                    onView={handleViewChange}
                    defaultView={Views.MONTH}
                    date={currentDate}
                    // date={new Date(date)}         // ✅ controlled date state
                    onNavigate={handleNavigate} // ✅ handles next/prev/today
                    eventPropGetter={(event) => {
                        let backgroundColor = "gray";
                        if (event.title.includes("Present")) backgroundColor = "green";
                        if (event.title.includes("Half-day")) backgroundColor = "orange";
                        if (event.title.includes("Sick")) backgroundColor = "purple";
                        if (event.title.includes("PTO")) backgroundColor = "blue";
                        if (event.title.includes("Meeting")) backgroundColor = "teal";

                        return {
                            style: {
                                backgroundColor,
                                color: "white",
                                borderRadius: "6px",
                                padding: "2px 6px",
                                fontSize: "0.85rem",
                            },
                        };
                    }}
                />
            </div>
            <EventDetailsModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                events={events}
                selectedEmployee={selectedEmployee}
                selectedEvent={selectedEvent}
                meetings={meetings}
                attendance={attendance}
                leaves={leaves}

            />
        </div>
    );
}
