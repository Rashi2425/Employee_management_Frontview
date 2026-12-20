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
          style={{
            backgroundColor: "white",
            color: "black",
            width: "100%",
            height: "45px",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px"
          }}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={employee.phone}
          onChange={handleChange}
          style={{
            backgroundColor: "white",
            color: "black",
            width: "100%",
            height: "45px",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px"
          }}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={employee.email}
          onChange={handleChange}
          style={{
            backgroundColor: "white",
            color: "black",
            width: "100%",
            height: "45px",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "15px"
          }}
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

