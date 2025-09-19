import { useState, useEffect } from "react";
import axiosInstance from "../api/axios";



export const useLeaves = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLeaves = async () => {
            try {
                const res = await axiosInstance.get("/leaves");
                setLeaves(res.data);
            } catch (err) {
                setError(err.message || "Failed to fetch leaves");
            } finally {
                setLoading(false);
            }
        };
        fetchLeaves();
    }, []);

    return { leaves, loading, error };
};
