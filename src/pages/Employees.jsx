import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import useEmployees from "../hooks/useEmployees";

// const dummyEmployees = [
//     { id: 1, name: "John Doe", email: "john@example.com", role: "Developer" },
//     { id: 2, name: "Jane Smith", email: "jane@example.com", role: "Designer" },
// ];

export default function Employees() {
    const { employees, loading, error } = useEmployees();
    return (
        <div>
            <Sidebar />
            <Navbar />
            <div className="ml-64 p-6">
                <h2 className="text-xl font-bold mb-4">Employees</h2>
                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">Error fetching employees</p>}
                {!loading && !error && (
                    <div className="overflow-x-auto">
                        <table className="min-w-full border rounded-lg">
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="p-2 border">ID</th>
                                    <th className="p-2 border">Name</th>
                                    <th className="p-2 border">Email</th>
                                    <th className="p-2 border">Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.map((emp) => (
                                    <tr key={emp.id}>
                                        <td className="p-2 border">{emp.id}</td>
                                        <td className="p-2 border">{emp.name}</td>
                                        <td className="p-2 border">{emp.email}</td>
                                        <td className="p-2 border">{emp.role}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    )
}
