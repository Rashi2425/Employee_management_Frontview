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
