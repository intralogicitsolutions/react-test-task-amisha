import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";



export const useMeetings = () => {
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchMeetings = async () => {
            try {
                const res = await axiosInstance.get("/meetings");
                setMeetings(res.data);
            } catch (err) {
                setError(err.message || "Failed to fetch meetings");
            } finally {
                setLoading(false);
            }
        };
        fetchMeetings();
    }, []);

    return { meetings, loading, error };
};
