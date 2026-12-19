/*import React from 'react'
import {useNavigate} from 'react-router-dom'

const EmployeeList = () => {
  const navigate = useNavigate();
  return (
    <div  className="container mx-auto my-8">
<div>
    <button 
    onClick={()=> navigate('/addEmployee')}
    className="bg-slate-600 hover:bg-blue-700 my-12 font-semibold px-20 py-2 rounded">Add Employee</button>
  
</div>
    <div>
      <table className="shadow">
        <thead className="bg-slate-600">
          <th className="px-6 py-3 uppercase tracking-wide">Name</th>
          <th className="px-6 py-3 uppercase tracking-wide">phone</th>
          <th className="px-6 py-3 uppercase tracking-wide">Email</th>
          <th className="px-6 py-3 uppercase tracking-wide">Action</th>
        </thead>
        <tbody>
          <tr className="hover:bg-white hover:text-black">
          <td className="text-left px-6 py-4 whitespace-nowrap">Rashi yadav</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049895881</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">rashi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
            </td>
        </tr>
         <tr className="hover:bg-white hover:text-black">
           <td className="text-left px-6 py-4 whitespace-nowrap"> prachi patel</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049854551</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">prachi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
          </td>
          </tr>
          <tr className="hover:bg-white hover:text-black">
          <td className="text-left px-6 py-4 whitespace-nowrap">shakshi kushwaha</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7044771881</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">sakshi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
          </td>
           </tr>
           <tr className="hover:bg-white hover:text-black ">
           <td className="text-left px-6 py-4 whitespace-nowrap">piyu pawar</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049488867</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">pihuyi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>

          </td>
          </tr>
        
      </tbody>
        </table> 
          </div>
    </div>      
    );
};

export default EmployeeList;*/


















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
