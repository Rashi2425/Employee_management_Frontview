/*import React from 'react'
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

          {/* Name Input *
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

          {/* Phone Input *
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

          {/* Email Input *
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

        {/* Buttons *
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






import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const AddEmployee = () => {
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    id: '',
    name: '',
    phone: '',
    email: ''
  });

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    EmployeeService.saveEmployee(employee)
      .then(() => {
        alert('Employee Added Successfully!');
        navigate('/');
      })
      .catch((error) => {
        console.error(error);
        alert('Employee Save Failed! Check Backend.');
      });
  };

  const clearForm = () => {
    setEmployee({
      id: '',
      name: '',
      phone: '',
      email: ''
    });
  };

  return (
    <div className="w-full max-w-xl mx-auto my-6 sm:my-12 px-4 sm:px-8 py-6 bg-white rounded-lg shadow-xl text-black">

      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-6">
        Add Employee
      </h1>

      <form onSubmit={saveEmployee}>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Employee Name"
            value={employee.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={employee.phone}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email Address"
            value={employee.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
          >
            Save
          </button>

          <button
            type="button"
            onClick={clearForm}
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

export default AddEmployee;
*/



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const AddEmployee = () => {

  const [employee, setEmployee] = useState({
    id: '',
    name: '',
    phone: '',
    email: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const saveEmployee = (e) => {
    e.preventDefault();

    EmployeeService.saveEmployee(employee)
      .then(() => {
        alert("Employee Saved Successfully!");
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
        alert("Employee Save Failed! Check Backend.");
      });
  };

  const clearForm = () => {
    setEmployee({
      id: '',
      name: '',
      phone: '',
      email: ''
    });
  };

  return (
    <div className="form-container">

      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Add Employee
      </h2>

      <form onSubmit={saveEmployee}>

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={employee.phone}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <div className="flex flex-wrap justify-center gap-3 mt-4">

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded"
          >
            Save
          </button>

          <button
            type="button"
            onClick={clearForm}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
};

export default AddEmployee;


