/*import React, { useEffect, useState } from "react";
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





import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const getAllEmployees = () => {
    EmployeeService.getAllEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error(error);
        alert('Unable to Fetch Employees!');
      });
  };

  useEffect(() => {
    getAllEmployees();
  }, []);

  const editEmployee = (id) => {
    navigate(`/editEmployee/${id}`);
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      EmployeeService.deleteEmployee(id)
        .then(() => {
          alert('Employee Deleted Successfully!');
          getAllEmployees();
        })
        .catch((error) => {
          console.error(error);
          alert('Employee Delete Failed!');
        });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10">

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-4xl font-bold text-white text-center">
          Employee List
        </h1>

        <button
          onClick={() => navigate('/addEmployee')}
          className="w-full sm:w-auto bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
        >
          + Add Employee
        </button>
      </div>

      <div className="w-full overflow-x-auto rounded-lg shadow-lg bg-white">
        <table className="w-full min-w-[650px] text-center text-black">

          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-5">
                  No Employee Found
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee.id} className="border-b hover:bg-gray-100">
                  <td className="p-4">{employee.id}</td>
                  <td className="p-4">{employee.name}</td>
                  <td className="p-4">{employee.phone}</td>
                  <td className="p-4">{employee.email}</td>

                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => editEmployee(employee.id)}
                        className="bg-blue-600 text-white px-3 py-2 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteEmployee(employee.id)}
                        className="bg-red-600 text-white px-3 py-2 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default EmployeeList;
*/



import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const EmployeeList = () => {

  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const getAllEmployees = () => {
    EmployeeService.getAllEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.log(error);
        alert("Employee data load nahi hua!");
      });
  };

  useEffect(() => {
    getAllEmployees();
  }, []);

  const deleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      EmployeeService.deleteEmployee(id)
        .then(() => {
          alert("Employee Deleted Successfully!");
          getAllEmployees();
        })
        .catch((error) => {
          console.log(error);
          alert("Delete Failed!");
        });
    }
  };

  return (
    <div className="page-container">

      <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Employee List
        </h2>

        <button
          onClick={() => navigate('/addEmployee')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Add Employee
        </button>
      </div>

      <div className="table-container">
        <table className="employee-table text-white">

          <thead className="bg-slate-700">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.email}</td>

                  <td>
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => navigate(`/editEmployee/${employee.id}`)}
                        className="bg-green-600 px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteEmployee(employee.id)}
                        className="bg-red-600 px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Employee Found</td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default EmployeeList;
