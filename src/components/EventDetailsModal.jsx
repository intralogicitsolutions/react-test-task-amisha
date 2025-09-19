// src/components/Modals/EventDetailsModal.jsx
import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
} from "@mui/material";
import dayjs from "dayjs";

export default function EventDetailsModal({
    open,
    onClose,
    events = [],
    selectedEmployee,
    selectedEvent,
    meetings = [],
    attendance = [],
    leaves
}) {
    if (!open || !selectedEvent) return null;

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>Event Details</DialogTitle>
            <DialogContent dividers>
                {/* Employer view (grouped events) */}
                {selectedEmployee === "all" &&
                    selectedEvent.id?.includes("meetings") && (
                        <div>
                            <h3>{selectedEvent.title}</h3>
                            <ul>
                                {meetings
                                    .filter(
                                        (m) =>
                                            m.meetingDate ===
                                            selectedEvent.start.toISOString().split("T")[0]
                                    )
                                    .map((m) => (
                                        <li key={m.id}>
                                            <strong>{m.title}</strong> ( {dayjs(`${m.meetingDate}T${m.startTime}`).format("hh:mm A")} - {dayjs(`${m.meetingDate}T${m.endTime}`).format("hh:mm A")}) –{" "}
                                            {m.employees.map((emp) => emp.name).join(", ")}
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}

                {selectedEmployee === "all" &&
                    selectedEvent.id?.includes("halfday") && (
                        <div>
                            <h3>{selectedEvent.title}</h3>
                            <ul>
                                {attendance
                                    .filter(
                                        (a) =>
                                            new Date(a.loginTime).toISOString().split("T")[0] ===
                                            selectedEvent.start.toISOString().split("T")[0] &&
                                            a.workingHours < 6.5
                                    )
                                    .map((a) => (
                                        <li key={a.id}>
                                            {a.employee?.name} – {a.workingHours} hrs
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                {selectedEmployee === "all" &&
                    selectedEvent.type == "leave" && (
                        <div>
                            <h3>{selectedEvent.title}</h3>
                            <ul>
                                {leaves
                                    .filter((l) => {
                                        const leaveStart = new Date(l.startDate);
                                        const leaveEnd = new Date(l.endDate);
                                        const eventDay = new Date(selectedEvent.start);

                                        // Check if eventDay is inside leave range
                                        return eventDay >= leaveStart && eventDay <= leaveEnd;
                                    })
                                    .map((a) => (
                                        <li key={a.id}>
                                            {a.employee?.name} – {a.workingHours || 0} hrs
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                {selectedEmployee === "all" &&
                    selectedEvent.type == "attadence" && (
                        <div>
                            <h3>{selectedEvent.title}</h3>
                            <ul>
                                {attendance
                                    .filter((a) => {
                                        const eventDay = selectedEvent.start.toISOString().split("T")[0];
                                        return (
                                            new Date(a.loginTime).toISOString().split("T")[0] === eventDay &&
                                            parseFloat(a.workingHours) >= 6.5
                                        );
                                    })
                                    .map((a) => (
                                        <li key={a.id}>
                                            {a.employee?.name} – {a.workingHours || 0} hrs
                                        </li>
                                    ))}
                            </ul>
                        </div>
                    )}
                {/* Employee view (direct details) */}
                {selectedEmployee !== "all" &&
                    selectedEvent.type === "attendance" && (
                        <div>
                            <p>
                                <strong>{selectedEvent.employee?.name}</strong>
                            </p>
                            <p>Login: {dayjs(selectedEvent.start).format("h:mm A")}</p>
                            <p>Logout: {dayjs(selectedEvent.end).format("h:mm A")}</p>
                            <p>Working Hours: {selectedEvent.workingHours}</p>
                        </div>
                    )}

                {selectedEmployee !== "all" &&
                    selectedEvent.type === "leave" && (
                        <div>
                            <p>
                                {selectedEvent.employee?.name} is on{" "}
                                {selectedEvent.leaveType}
                            </p>
                            <p>Reason: {selectedEvent.reason}</p>
                            <p>
                                From {dayjs(selectedEvent.start).format("MMM D")} to{" "}
                                {dayjs(selectedEvent.end).format("MMM D")}
                            </p>
                        </div>
                    )}

                {selectedEmployee !== "all" &&
                    selectedEvent.type === "meeting" && (
                        <div>
                            <p>Meeting: {selectedEvent.title}</p>
                            <p>
                                Time: {dayjs(selectedEvent.start).format("h:mm A")} -{" "}
                                {dayjs(selectedEvent.end).format("h:mm A")}
                            </p>
                        </div>
                    )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} variant="contained" color="primary">
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
}
