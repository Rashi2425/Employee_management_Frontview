import React from 'react'
import{useState} from'react';
import{useNavigate} from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';
//import EmployeeService from "../Services/EmployeeService";
//import React, { useState } from 'react';
//import { useNavigate } from 'react-router-dom';
//import EmployeeService from '../Service/EmployeeService';

const AddEmployee = () => {

  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    phone: "",
    email: ""
  });

  const handleChange = (e) => {
    const value = e.target.value;

    setEmployee({
      ...employee,
      [e.target.name]: value
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    EmployeeService.saveEmployee(employee)
      .then((response) => {
        console.log("Saved Data:", response.data);

        alert("Employee Saved Successfully!");

        navigate("/");
      })
      .catch((error) => {
        console.log("Save Error:", error.response?.data || error.message);
        alert("Employee Save Failed! Check Backend.");
      });
  };

  const reset = (e) => {
    e.preventDefault();

    setEmployee({
      id: "",
      name: "",
      phone: "",
      email: ""
    });
  };

  return (
    <div className="max-w-xl mx-40 bg-slate-800 my-20 rounded shadow py-4 px-8">

      <div className="text-4xl tracking-wider font-bold text-center py-4 text-white">
        <p>Add 👤 New Employee</p>
      </div>

      <form onSubmit={saveEmployee}>

        <div className="mx-10 my-2">

          {/* Name Input */}
          <label className="block text-white font-semibold mb-1">
            Name
          </label>

          <input
            type="text"
            name="name"
            value={employee.name}
            onChange={handleChange}
            placeholder="Enter Name"
            required
            className="w-full py-2 px-3 my-2 text-slate-800 bg-white rounded"
          />

          {/* Phone Input */}
          <label className="block text-white font-semibold mb-1">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={employee.phone}
            onChange={handleChange}
            placeholder="Enter Phone Number"
            required
            className="w-full py-2 px-3 my-2 text-slate-800 bg-white rounded"
          />

          {/* Email Input */}
          <label className="block text-white font-semibold mb-1">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            placeholder="Enter Email"
            required
            className="w-full py-2 px-3 my-2 text-slate-800 bg-white rounded"
          />

        </div>

        {/* Buttons */}
        <div className="flex my-4 space-x-4 px-10 justify-center">

          <button
            type="submit"
            className="bg-green-500 hover:bg-green-700 text-white py-2 px-6 rounded"
          >
            Save
          </button>

          <button
            type="button"
            onClick={reset}
            className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-6 rounded"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-red-500 hover:bg-red-700 text-white py-2 px-6 rounded"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
};

export default AddEmployee;
