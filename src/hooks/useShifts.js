import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";



export const useShifts = () => {
    const [shifts, setShifts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchShifts = async () => {
            try {
                const res = await axiosInstance.get("/shifts");
                setShifts(res.data);
            } catch (err) {
                setError(err.message || "Failed to fetch shifts");
            } finally {
                setLoading(false);
            }
        };
        fetchShifts();
    }, []);

    return { shifts, loading, error };
};
