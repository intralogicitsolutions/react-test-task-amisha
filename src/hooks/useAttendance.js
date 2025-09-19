import { useEffect, useState } from "react";
import api from "../api/axios";

export default function useAttendance() {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAttendance = async () => {
            try {
                const res = await api.get("/attendance");

                setAttendance(res?.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAttendance();
    }, []);

    return { attendance, loading, error };
}
