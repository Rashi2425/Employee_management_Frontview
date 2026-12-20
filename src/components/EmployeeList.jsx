import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../Service/EmployeeService";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    const getAllEmployees = () => {
        EmployeeService.getAllEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.error("Error fetching employees:", error);
            });
    };

    const editEmployee = (id) => {
        navigate(`/editEmployee/${id}`);
    };

    const deleteEmployee = (id) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            EmployeeService.deleteEmployee(id)
                .then(() => {
                    alert("Employee Deleted Successfully!");
                    getAllEmployees();
                })
                .catch((error) => {
                    console.error(error);
                    alert("Employee Delete Failed!");
                });
        }
    };

    return (
        <div className="container mx-auto px-6 py-8">

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">
                    Employee Management System
                </h1>

                <button
                    onClick={() => navigate("/addEmployee")}
                    className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                    Add Employee
                </button>
            </div>

            <table className="w-full shadow bg-white text-black">

                <thead className="bg-slate-600 text-white">
                    <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Phone</th>
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.length > 0 ? (
                        employees.map((employee) => (
                            <tr key={employee.id} className="text-center border-b">

                                <td className="px-6 py-3">
                                    {employee.id}
                                </td>

                                <td className="px-6 py-3">
                                    {employee.name}
                                </td>

                                <td className="px-6 py-3">
                                    {employee.phone}
                                </td>

                                <td className="px-6 py-3">
                                    {employee.email}
                                </td>

                                <td className="px-6 py-3">
                                    <button
                                        onClick={() => editEmployee(employee.id)}
                                        className="bg-green-600 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit 📑
                                    </button>

                                    <button
                                        onClick={() => deleteEmployee(employee.id)}
                                        className="bg-red-600 text-white px-3 py-1 rounded"
                                    >
                                        Delete 🗑️
                                    </button>
                                </td>

                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center py-6">
                                No Employees Found
                            </td>
                        </tr>
                    )}
                </tbody>

            </table>

        </div>
    );
}

export default EmployeeList;