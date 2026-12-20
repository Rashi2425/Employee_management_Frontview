import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const UpdateEmployee = () => {

  const [employee, setEmployee] = useState({
    id: '',
    name: '',
    phone: '',
    email: ''
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((response) => {
        setEmployee(response.data);
      })
      .catch((error) => {
        console.log(error);
        alert("Employee data not found!");
      });
  }, [id]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    EmployeeService.updateEmployee(employee, id)
      .then(() => {
        alert("Employee Updated Successfully!");
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
        alert("Update Failed!");
      });
  };

  return (
    <div className="form-container">

      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Update Employee
      </h2>

      <form onSubmit={updateEmployee}>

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
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
};

export default UpdateEmployee;

